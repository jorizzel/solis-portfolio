"use client";

import { useEffect, useRef } from "react";
import { LIGHT_PINK, PINK, PURPLE, runCanvas } from "./runCanvas";

type Star = { x: number; y: number; r: number; speed: number; phase: number; color: string };

/** Option A — twinkling pink/purple stars drifting slowly upward over a faint grid. */
export default function StarfieldBg() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(
    () =>
      runCanvas<Star[]>(
        ref.current!,
        (w, h) =>
          Array.from({ length: Math.round((w * h) / 3500) }, () => {
            const roll = Math.random();
            return {
              x: Math.random() * w,
              y: Math.random() * h,
              r: Math.random() * 1.4 + 0.3,
              speed: Math.random() * 6 + 2,
              phase: Math.random() * Math.PI * 2,
              color: roll < 0.6 ? "255, 255, 255" : roll < 0.85 ? LIGHT_PINK : roll < 0.95 ? PINK : PURPLE,
            };
          }),
        (ctx, stars, w, h, t) => {
          ctx.clearRect(0, 0, w, h);
          for (const s of stars) {
            const y = (((s.y - t * s.speed) % h) + h) % h;
            const a = 0.25 + 0.75 * Math.abs(Math.sin(t * 1.2 + s.phase));
            ctx.beginPath();
            ctx.fillStyle = `rgba(${s.color}, ${a})`;
            ctx.arc(s.x, y, s.r, 0, Math.PI * 2);
            ctx.fill();
          }
        },
      ),
    [],
  );

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.04)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_30%_40%,black,transparent_70%)]" />
      <canvas ref={ref} className="absolute inset-0" />
    </div>
  );
}
