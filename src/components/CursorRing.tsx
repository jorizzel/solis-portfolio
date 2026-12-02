"use client";

import { useEffect, useRef } from "react";

/**
 * A pink ring that trails the mouse and swells over anything clickable,
 * plus a small dot right at the pointer. Desktop mice only; skipped on touch
 * screens and for people who prefer reduced motion. The normal cursor stays visible.
 */
export default function CursorRing() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = ring.current!;
    const d = dot.current!;

    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;
    let scale = 1, target = 1;
    let shown = false;

    const show = (v: boolean) => {
      if (v === shown) return;
      shown = v;
      r.style.opacity = v ? "1" : "0";
      d.style.opacity = v ? "1" : "0";
    };

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!shown) {
        rx = x;
        ry = y;
      }
      show(true);
      const el = e.target as Element | null;
      const clickable = el?.closest("a, button, [role='button'], [tabindex]:not([tabindex='-1']), input, textarea, select, label");
      target = clickable ? 1.8 : 1;
    };
    const onDown = () => (target *= 0.8);
    const onUp = () => (target /= 0.8);
    const onLeave = () => show(false);

    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      scale += (target - scale) * 0.2;
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${scale})`;
      r.style.borderColor = target > 1 ? "rgb(255 46 126)" : "rgb(255 46 126 / 0.55)";
      r.style.backgroundColor = target > 1 ? "rgb(255 46 126 / 0.08)" : "transparent";
      d.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[200] h-9 w-9 rounded-full border-2 opacity-0 transition-[opacity,background-color,border-color] duration-300 will-change-transform"
      />
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[200] h-1.5 w-1.5 rounded-full bg-brand opacity-0 transition-opacity duration-300 will-change-transform"
      />
    </>
  );
}
