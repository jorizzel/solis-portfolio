"use client";

import { useState, type FormEvent } from "react";
import { gmailCompose, type SiteContent } from "@/data/portfolio";
import { Icon } from "./Icons";
import SectionHeading from "./SectionHeading";

/**
 * For now the form opens the visitor's email app with the message pre-filled.
 * Later you can connect it to a service like Formspree, EmailJS, or Resend.
 */
export default function Contact({ c }: { c: SiteContent }) {
  const { profile } = c;
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = `Portfolio inquiry from ${data.get("name")}`;
    const body = `${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`;
    window.open(gmailCompose(profile.email, subject, body), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const field =
    "w-full rounded-md border border-line bg-ink px-4 py-3 text-sm outline-none transition placeholder:text-muted/70 focus:border-brand";

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading title="Let's Work Together" subtitle="Have a project in mind or just want to say hi? My inbox is open." />
        <div data-reveal className="grid gap-10 rounded-2xl border border-line bg-card/60 p-6 sm:p-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-6">
            <p className="text-white/80">
              I&apos;m open to internships and entry-level roles in IT, project management, business analysis, and
              software development. Send me a message and I&apos;ll get back to you soon.
            </p>
            <p className="flex items-center gap-3 text-sm">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-brand/15 text-brand"><Icon name="mail" className="h-4 w-4" /></span>
              <a href={gmailCompose(profile.email)} target="_blank" rel="noreferrer" className="hover:text-brand">{profile.email}</a>
            </p>
            <p className="flex items-center gap-3 text-sm">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-violet/15 text-violet"><Icon name="pin" className="h-4 w-4" /></span>
              {profile.location}
            </p>
          </div>
          <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
            <label className="sr-only" htmlFor="name">Name</label>
            <input id="name" name="name" required placeholder="Your name" className={field} />
            <label className="sr-only" htmlFor="email">Email</label>
            <input id="email" name="email" type="email" required placeholder="Your email" className={field} />
            <label className="sr-only" htmlFor="message">Message</label>
            <textarea id="message" name="message" required rows={5} placeholder="Tell me about your project…" className={`${field} sm:col-span-2`} />
            <div className="flex items-center gap-4 sm:col-span-2">
              <button type="submit" className="rounded-md bg-brand px-6 py-3 text-sm font-medium shadow-lg shadow-brand/30 transition hover:bg-brand/90">
                Send Message
              </button>
              {sent && <p className="text-sm text-muted" role="status">Opening Gmail in a new tab…</p>}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
