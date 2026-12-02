"use client";

import { useEffect, useState } from "react";

const DURATION = 1500; // ms to count 0 → 100
const KEY = "intro-seen";

/**
 * Opening screen: counts 0% → 100% with a pink progress line, then slides away.
 * Shown once per browser tab session (not on every refresh), and skipped quickly
 * for people who prefer reduced motion.
 */
export default function IntroLoader({ name, role }: { name: string; role: string }) {
  const [pct, setPct] = useState(0);
  const [phase, setPhase] = useState<"show" | "leave" | "gone">("show");

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
      sessionStorage.setItem(KEY, "1");
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dur = seen || reduce ? 0 : DURATION;

    document.documentElement.style.overflow = "hidden";
    let raf = 0;
    let timer: ReturnType<typeof setTimeout>;
    const start = performance.now();
    const tick = (t: number) => {
      const p = dur ? Math.min(1, (t - start) / dur) : 1;
      setPct(Math.round(100 * (1 - Math.pow(1 - p, 2))));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
        return;
      }
      timer = setTimeout(() => {
        setPhase("leave");
        document.documentElement.style.overflow = "";
        timer = setTimeout(() => setPhase("gone"), 700);
      }, dur ? 250 : 0);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[150] flex flex-col bg-ink px-6 py-6 transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.7,0,0.3,1)] sm:px-10 ${
        phase === "leave" ? "-translate-y-full opacity-0" : ""
      }`}
    >
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
        <span>
          {name}
        </span>
        <span className="hidden sm:inline">{role} · Portfolio</span>
      </div>

      <div className="flex flex-1 items-center justify-between gap-6">
        <p className="text-7xl font-light tabular-nums tracking-tight sm:text-9xl">
          <span>{pct}</span>
          <span className="text-gradient">%</span>
        </p>
        <p className="hidden font-mono text-[11px] uppercase tracking-[0.3em] text-muted sm:block">Loading portfolio</p>
      </div>

      <div className="h-px w-full bg-line">
        <div className="h-full bg-gradient-to-r from-brand to-brand-2 shadow-[0_0_12px_rgb(255_46_126)]" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
