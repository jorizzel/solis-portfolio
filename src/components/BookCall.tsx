"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import type { SiteContent } from "@/data/portfolio";
import { Icon } from "./Icons";
import SectionHeading from "./SectionHeading";

type CalendlyGlobal = {
  initInlineWidget: (opts: { url: string; parentElement: HTMLElement }) => void;
};

const LOAD_TIMEOUT = 10000; // ms to wait for Calendly before showing the fallback card

/**
 * Calendly booking calendar, loaded with Calendly's official embed script.
 * Some browsers (e.g. Edge tracking prevention, ad blockers, slow networks) block the
 * Calendly frame and show a grey "cloud" error page. Calendly posts a "calendly.*"
 * message once it has loaded — if none arrives in time, we swap the grey box for a
 * branded card with a direct booking link and a retry button.
 */
export default function BookCall({ c }: { c: SiteContent }) {
  const { profile } = c;
  const box = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  const [attempt, setAttempt] = useState(0);

  const url = (() => {
    if (!profile.bookingUrl) return null;
    const u = new URL(profile.bookingUrl);
    u.searchParams.set("hide_gdpr_banner", "1");
    u.searchParams.set("background_color", "1a1220");
    u.searchParams.set("text_color", "ffffff");
    u.searchParams.set("primary_color", "ff2e7e");
    return u.toString();
  })();

  const init = () => {
    const Calendly = (window as unknown as { Calendly?: CalendlyGlobal }).Calendly;
    if (!Calendly || !box.current || !url || box.current.childElementCount > 0) return;
    Calendly.initInlineWidget({ url, parentElement: box.current });
  };

  // Script may already be loaded (e.g. after navigating back, or on retry).
  useEffect(init);

  // Watch for Calendly's "I loaded" message; fall back if it never comes.
  useEffect(() => {
    let done = false;
    const onMsg = (e: MessageEvent) => {
      if (e.origin !== "https://calendly.com") return;
      const ev = (e.data as { event?: string } | null)?.event;
      if (typeof ev === "string" && ev.startsWith("calendly.")) {
        done = true;
        setStatus("ready");
      }
    };
    window.addEventListener("message", onMsg);
    const timer = setTimeout(() => {
      if (!done) setStatus("failed");
    }, LOAD_TIMEOUT);
    return () => {
      window.removeEventListener("message", onMsg);
      clearTimeout(timer);
    };
  }, [attempt]);

  const retry = () => {
    if (box.current) box.current.innerHTML = "";
    setStatus("loading");
    setAttempt((a) => a + 1);
  };

  if (!url) return null;

  return (
    <section id="book" data-panel className="py-24">
      <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="lazyOnload" onLoad={init} />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          title="Book a Call"
          subtitle="Pick a date and time that works for you. You'll get a confirmation email with a calendar invite right away."
        />
        <div className="relative overflow-hidden rounded-2xl border border-line bg-card">
          <div ref={box} key={attempt} className={`h-[700px] w-full ${status === "failed" ? "invisible" : ""}`} />

          {status === "loading" && (
            <div className="pointer-events-none absolute inset-0 grid place-items-center bg-card">
              <div className="flex flex-col items-center gap-3 text-sm text-muted">
                <span className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-brand" />
                Loading calendar…
              </div>
            </div>
          )}

          {status === "failed" && (
            <div className="absolute inset-0 grid place-items-center bg-card p-6 text-center">
              <div className="max-w-sm">
                <span className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-full bg-brand/15 text-brand ring-8 ring-brand/5">
                  <Icon name="external" className="h-6 w-6" />
                </span>
                <h3 className="text-xl font-semibold">Your browser blocked the calendar</h3>
                <p className="mt-2 text-sm text-muted">
                  This happens with some privacy settings or ad blockers. You can still book a 30-minute call on
                  the booking page — it only takes a minute.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href={profile.bookingUrl!}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-md bg-brand px-5 py-2.5 text-sm font-medium shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:bg-brand/90"
                  >
                    Open booking page
                  </a>
                  <button
                    type="button"
                    onClick={retry}
                    className="rounded-md border border-line px-5 py-2.5 text-sm font-medium text-white/90 transition hover:border-brand hover:text-brand"
                  >
                    Try again
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
        <p className="mx-auto mt-6 flex max-w-xl items-start justify-center gap-2 rounded-lg border border-brand/30 bg-brand/10 px-4 py-3 text-center text-sm text-white/85">
          <Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
          <span>
            After booking, the calendar invite and meeting details are sent straight to{" "}
            <strong className="text-white">your email</strong> — check your inbox (or spam) to add it to your
            calendar.
          </span>
        </p>
        <p className="mt-4 text-center text-sm text-muted">
          Calendar not loading?{" "}
          <a
            href={profile.bookingUrl!}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-brand hover:underline"
          >
            Open the booking page <Icon name="external" className="h-3.5 w-3.5" />
          </a>
        </p>
      </div>
    </section>
  );
}
