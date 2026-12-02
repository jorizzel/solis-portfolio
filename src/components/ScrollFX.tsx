"use client";

import { useEffect } from "react";

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const easeSoft = (t: number) => 1 - Math.pow(1 - t, 1.6);

/**
 * Page-wide scroll effects, switched on with data attributes so sections stay server components:
 *
 *   data-panel    – section rises in as a rounded, slightly smaller card and widens to full
 *                   screen as it scrolls up (scroll-linked, not time-based).
 *   data-reveal   – element fades + slides up once it enters the screen.
 *   data-stagger  – same, but for each child in turn (card grids).
 *   data-parallax – hero content drifts and fades as you scroll away from it.
 *   .spotlight    – a pink glow follows the mouse inside the card.
 *
 * Everything is skipped for people who prefer reduced motion.
 */
export default function ScrollFX() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    root.classList.add("fx");

    /* ---------- reveal / stagger (one-shot, IntersectionObserver) ---------- */
    const targets: HTMLElement[] = [];
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => targets.push(el));
    document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((parent) =>
      Array.from(parent.children).forEach((child, i) => {
        const el = child as HTMLElement;
        el.dataset.reveal = "";
        el.style.setProperty("--i", String(i));
        targets.push(el);
      }),
    );
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -12% 0px" },
    );
    targets.forEach((el) => io.observe(el));

    /* ---------- panels + hero parallax (scroll-linked) ---------- */
    const panels = Array.from(document.querySelectorAll<HTMLElement>("[data-panel]"));
    const parallax = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const narrow = window.innerWidth < 640;
      for (const el of panels) {
        const top = el.getBoundingClientRect().top;
        if (top > vh || top < -vh) continue; // far off-screen: leave it
        // 0 when the section's top touches the bottom of the screen, 1 when it reaches ~10% from the top
        const p = easeSoft(clamp((vh - top) / (vh * 0.9)));
        if (p >= 1) {
          el.style.transform = "";
          el.style.borderRadius = "";
          continue;
        }
        const minScale = narrow ? 0.92 : 0.86;
        el.style.transform = `scale(${minScale + (1 - minScale) * p})`;
        el.style.borderRadius = `${(narrow ? 28 : 48) * (1 - p)}px`;
      }
      const y = window.scrollY;
      for (const el of parallax) {
        if (y > vh * 1.2) continue;
        el.style.transform = y > 0 ? `translate3d(0, ${y * 0.18}px, 0)` : "";
        el.style.opacity = String(clamp(1 - y / (vh * 0.55)));
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    /* ---------- spotlight (pointer position inside the card) ---------- */
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.<HTMLElement>(".spotlight, .name-glow");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("pointermove", onMove);
      root.classList.remove("fx");
    };
  }, []);

  return null;
}
