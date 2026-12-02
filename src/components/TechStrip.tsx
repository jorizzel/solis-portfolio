import type { SiteContent } from "@/data/portfolio";

export default function TechStrip({ c }: { c: SiteContent }) {
  const { techStack } = c;
  return (
    <section aria-label="Technologies" className="relative z-10 overflow-x-clip border-y border-line bg-ink-2/80">
      <ul className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-12 gap-y-6 px-4 py-10 sm:justify-between sm:px-6">
        {techStack.map((t, i) => {
          // keep the first/last tooltips from poking past the screen edge
          const edge =
            i === 0 ? "sm:left-0 sm:translate-x-0" : i === techStack.length - 1 ? "sm:left-auto sm:right-0 sm:translate-x-0" : "";
          const arrow = i === 0 ? "sm:left-6" : i === techStack.length - 1 ? "sm:left-auto sm:right-6" : "";
          return (
          <li key={t.name} className="group relative">
            {/* tabIndex lets keyboard users (and a tap on phones) show the description too */}
            <span
              tabIndex={0}
              aria-describedby={`tech-${t.name}`}
              className="cursor-default rounded-md text-xl font-semibold text-white/50 outline-none transition group-hover:text-white focus-visible:text-white focus-visible:ring-2 focus-visible:ring-brand sm:text-2xl"
            >
              {t.name}
            </span>
            <span
              id={`tech-${t.name}`}
              role="tooltip"
              className={`pointer-events-none absolute left-1/2 top-full z-20 mt-4 w-64 -translate-x-1/2 ${edge} translate-y-1 rounded-xl border border-brand/40 bg-card px-4 py-3 text-center text-xs leading-relaxed text-white/85 opacity-0 shadow-2xl shadow-black/60 transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100`}
            >
              <span className={`absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 ${arrow} rotate-45 border-l border-t border-brand/40 bg-card`} />
              <span className="mb-1 block font-semibold text-brand">{t.name}</span>
              {t.description}
            </span>
          </li>
          );
        })}
      </ul>
    </section>
  );
}
