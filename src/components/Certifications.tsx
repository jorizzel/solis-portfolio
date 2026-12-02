"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { Proof, SiteContent } from "@/data/portfolio";
import { Icon } from "./Icons";
import SectionHeading from "./SectionHeading";

type Open = { item: Proof; index: number } | null;

function Lightbox({ open, onClose, onStep }: { open: NonNullable<Open>; onClose: () => void; onStep: (d: number) => void }) {
  const { item, index } = open;
  const many = item.proof.length > 1;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (many && e.key === "ArrowRight") onStep(1);
      if (many && e.key === "ArrowLeft") onStep(-1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [many, onClose, onStep]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-brand"
      >
        <Icon name="close" className="h-5 w-5" />
      </button>

      <div onClick={(e) => e.stopPropagation()} className="relative h-[75vh] w-full max-w-5xl">
        <Image
          key={item.proof[index]}
          src={item.proof[index]} unoptimized={item.proof[index].startsWith("http")}
          alt={`${item.title} — ${index + 1} of ${item.proof.length}`}
          fill
          sizes="100vw"
          className="object-contain"
        />
        {many && (
          <>
            <button
              type="button"
              aria-label="Previous"
              onClick={() => onStep(-1)}
              className="absolute left-2 top-1/2 grid h-11 w-11 -translate-y-1/2 rotate-180 place-items-center rounded-full bg-black/60 text-white hover:bg-brand"
            >
              <Icon name="arrow" className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={() => onStep(1)}
              className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-white hover:bg-brand"
            >
              <Icon name="arrow" className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      <div onClick={(e) => e.stopPropagation()} className="mt-4 max-w-3xl text-center">
        <p className="font-medium text-white">{item.title}</p>
        <p className="mt-1 text-sm text-muted">
          {item.issuer} · {item.date}
          {many && ` · ${index + 1} / ${item.proof.length}`}
        </p>
      </div>
    </div>
  );
}

function ProofCard({ item, photo, onOpen }: { item: Proof; photo?: boolean; onOpen: () => void }) {
  return (
    <li>
      <button
        type="button"
        onClick={onOpen}
        className="spotlight group flex h-full w-full flex-col overflow-hidden rounded-xl border border-line bg-card/60 text-left transition hover:-translate-y-1 hover:border-brand/60"
      >
        <span className={`relative block w-full overflow-hidden bg-white/5 ${photo ? "aspect-[4/3]" : "aspect-[16/11]"}`}>
          <Image
            src={item.proof[0]} unoptimized={item.proof[0].startsWith("http")}
            alt={`${item.title} ${photo ? "photo" : "certificate"}`}
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            className={`object-cover transition duration-500 group-hover:scale-105 ${photo ? "object-[50%_30%]" : "object-top"}`}
          />
          <span className="absolute inset-0 grid place-items-center bg-ink/60 opacity-0 transition group-hover:opacity-100">
            <span className="rounded-full bg-brand px-4 py-2 text-xs font-medium text-white">
              {photo ? "View photo" : item.proof.length > 1 ? `View ${item.proof.length} certificates` : "View certificate"}
            </span>
          </span>
          {item.proof.length > 1 && (
            <span className="absolute right-2 top-2 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] text-white">
              1 / {item.proof.length}
            </span>
          )}
        </span>
        <span className="flex flex-1 flex-col p-5">
          <span className="flex items-center justify-between text-xs">
            <span className="rounded-full bg-violet/15 px-3 py-1 text-violet">{item.kind}</span>
            <span className="text-muted">{item.date}</span>
          </span>
          <span className="mt-3 text-sm font-medium leading-snug">{item.title}</span>
          <span className="mt-1 text-xs text-muted">{item.issuer}</span>
        </span>
      </button>
    </li>
  );
}

export default function Certifications({ c }: { c: SiteContent }) {
  // skip entries that have no image yet (the card needs one)
  const certifications = c.certifications.filter((x) => x.proof?.length);
  const events = c.events.filter((x) => x.proof?.length);
  const [open, setOpen] = useState<Open>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) =>
      setOpen((o) => (o ? { ...o, index: (o.index + d + o.item.proof.length) % o.item.proof.length } : o)),
    [],
  );

  return (
    <>
      <section id="certifications" className="py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            title="Certifications & Trainings"
            subtitle="Trainings and seminars I've completed. Click any card to see the certificate."
          />
          <ul data-stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((c) => (
              <ProofCard key={c.title} item={c} onOpen={() => setOpen({ item: c, index: 0 })} />
            ))}
          </ul>
        </div>
      </section>

      <section id="events" data-panel className="py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            title="Tech Events I've Attended"
            subtitle="Conferences where I learned from the community. Click a card to see the full photo."
          />
          <ul data-stagger className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
            {events.map((e) => (
              <ProofCard key={e.title} item={e} photo onOpen={() => setOpen({ item: e, index: 0 })} />
            ))}
          </ul>
        </div>
      </section>

      {open && <Lightbox open={open} onClose={close} onStep={step} />}
    </>
  );
}
