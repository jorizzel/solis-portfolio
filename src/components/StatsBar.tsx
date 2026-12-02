"use client";

import { useEffect, useRef, useState } from "react";
import type { SiteContent } from "@/data/portfolio";

/**
 * Stats are computed from your data, so they update by themselves:
 * add a project / certificate / leadership role in the admin page and the number changes.
 * "Years in IT" counts up from profile.itStartYear using today's date.
 */
function useStats(year: number | null, { certifications, leadership, profile, projects }: SiteContent) {
  const years = Math.max(1, (year ?? profile.itStartYear + 1) - profile.itStartYear);

  return [
    { value: projects.length, suffix: "+", label: "Projects built" },
    { value: certifications.reduce((n, c) => n + c.proof.length, 0), suffix: "", label: "Certificates earned" },
    { value: leadership.length, suffix: "", label: "Leadership roles" },
    { value: years, suffix: "+", label: "Years in IT" },
  ];
}

/** Counts from 0 to `to` once the bar scrolls into view. */
function CountUp({ to, run }: { to: number; run: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const start = performance.now();
    const dur = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1600;
    const tick = (t: number) => {
      const p = dur ? Math.min(1, (t - start) / dur) : 1;
      setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); // ease-out
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to]);
  return <>{n.toLocaleString()}</>;
}

export default function StatsBar({ c }: { c: SiteContent }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [year, setYear] = useState<number | null>(null);
  const stats = useStats(year, c);
  const [hovered, setHovered] = useState<number | null>(null);
  const [auto, setAuto] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setYear(new Date().getFullYear()); // read the date on the visitor's device
        setVisible(true);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The glow moves across the boxes by itself; hovering a box takes over.
  useEffect(() => {
    if (!visible || hovered !== null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setAuto((a) => (a + 1) % stats.length), 2600);
    return () => clearInterval(id);
  }, [visible, hovered, stats.length]);

  const active = hovered ?? (visible ? auto : -1);

  return (
    <section aria-label="Quick stats" className="px-4 pb-16 sm:px-6">
      <div
        ref={ref}
        className="mx-auto grid max-w-6xl grid-cols-2 overflow-hidden rounded-2xl border border-line bg-card/50 md:grid-cols-4"
      >
        {stats.map((s, i) => (
          <div
            key={s.label}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            className={`relative border-line px-4 py-9 text-center transition-colors duration-500 [&:nth-child(odd)]:border-r md:border-r md:last:border-r-0 [&:nth-child(-n+2)]:border-b md:[&:nth-child(-n+2)]:border-b-0 ${
              active === i ? "bg-brand/[0.07]" : ""
            }`}
          >
            {/* glow */}
            <span
              aria-hidden
              className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${active === i ? "opacity-100" : "opacity-0"}`}
              style={{ background: "radial-gradient(70% 90% at 50% 100%, rgb(255 46 126 / 0.22), transparent 70%)" }}
            />
            <span
              aria-hidden
              className={`absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-transparent via-brand to-transparent transition-opacity duration-500 ${
                active === i ? "opacity-100" : "opacity-0"
              }`}
            />
            <p className="relative text-4xl font-bold tracking-tight sm:text-5xl">
              <CountUp to={s.value} run={visible} />
              <span className={active === i ? "text-brand" : ""}>{s.suffix}</span>
            </p>
            <p className="relative mt-3 font-mono text-[11px] uppercase tracking-[0.25em] text-muted">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
