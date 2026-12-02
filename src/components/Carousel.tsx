"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Horizontal scroll-snap carousel with dot indicators (like the reference design).
 * Shows `perView` cards on desktop, 1 card on mobile.
 */
export default function Carousel({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [pages, setPages] = useState(1);
  const [active, setActive] = useState(0);
  const count = Children.count(children);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const p = Math.max(1, Math.round(el.scrollWidth / el.clientWidth));
      setPages(p);
      setActive(Math.min(p - 1, Math.round(el.scrollLeft / el.clientWidth)));
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [count]);

  const goTo = (i: number) =>
    track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: "smooth" });

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div
        ref={track}
        className="no-scrollbar -mx-3 flex snap-x snap-mandatory overflow-x-auto"
      >
        {Children.map(children, (child) => (
          <div className="w-full shrink-0 snap-start px-3 md:w-1/2 lg:w-1/3">{child}</div>
        ))}
      </div>
      {pages > 1 && (
        <div className="mt-8 flex justify-center gap-3">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === active}
              onClick={() => goTo(i)}
              className={`h-2.5 w-2.5 rounded-full transition ${
                i === active ? "bg-brand ring-4 ring-brand/30" : "bg-white/70 hover:bg-white"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
