import Image from "next/image";
import type { SiteContent } from "@/data/portfolio";
import Carousel from "./Carousel";
import { Icon } from "./Icons";
import SectionHeading from "./SectionHeading";

// fallback card backgrounds for projects without a screenshot
const GRADIENTS = [
  "from-pink-500/40 via-fuchsia-600/30 to-purple-900/40",
  "from-fuchsia-500/40 via-purple-700/30 to-zinc-900/40",
  "from-indigo-500/40 via-purple-600/30 to-pink-600/40",
  "from-rose-500/40 via-pink-700/30 to-zinc-900/40",
];

export default function Projects({ c }: { c: SiteContent }) {
  const { projects } = c;
  return (
    <section id="projects" data-panel className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          title="My Projects"
          subtitle="Academic and software projects where I led teams, wrote the docs, and shipped the code."
        />
        <Carousel label="Projects">
          {projects.map((p, i) => {
            const mainUrl = p.liveUrl ?? p.codeUrl;
            return (
              <article key={p.title} className="spotlight group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-card/60">
                <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${p.gradient ?? GRADIENTS[i % GRADIENTS.length]}`}>
                  {p.image ? (
                    <Image
                      src={p.image} unoptimized={p.image.startsWith("http")}
                      alt={`${p.title} screenshot`}
                      fill
                      sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
                      className="object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                  ) : p.screens?.length ? (
                    <div className="absolute inset-0 flex items-end justify-center gap-4 px-6 pt-6">
                      {p.screens.map((src, i) => (
                        <div
                          key={src + i}
                          className={`relative aspect-[9/16] w-[38%] overflow-hidden rounded-t-2xl border-4 border-b-0 border-ink bg-ink shadow-2xl transition duration-500 ${
                            i % 2 ? "translate-y-3 group-hover:translate-y-0" : "group-hover:-translate-y-2"
                          }`}
                        >
                          <Image src={src} unoptimized={src.startsWith("http")} alt={`${p.title} screen ${i + 1}`} fill sizes="160px" className="object-cover object-top" />
                        </div>
                      ))}
                    </div>
                  ) : p.logo ? (
                    <div className="absolute inset-0 grid place-items-center">
                      <div className="relative h-[78%] aspect-square transition duration-500 group-hover:scale-105">
                        <Image src={p.logo} unoptimized={p.logo.startsWith("http")} alt={`${p.title} logo`} fill sizes="220px" className="object-contain drop-shadow-2xl" />
                      </div>
                    </div>
                  ) : (
                    <div className="absolute inset-4 rounded-md border border-white/10 bg-ink/40 p-3 backdrop-blur-sm">
                      <div className="flex gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-white/40" />
                        <span className="h-2 w-2 rounded-full bg-white/40" />
                        <span className="h-2 w-2 rounded-full bg-white/40" />
                      </div>
                      <p className="mt-6 text-center text-sm font-semibold text-white/90">{p.title}</p>
                      <div className="mx-auto mt-3 h-1.5 w-2/3 rounded bg-white/15" />
                      <div className="mx-auto mt-2 h-1.5 w-1/2 rounded bg-white/15" />
                    </div>
                  )}
                  <span className="absolute right-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-[11px] text-white/90">
                    {p.category}
                  </span>
                  {p.liveUrl && (
                    <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-emerald-500/90 px-2.5 py-1 text-[11px] font-medium text-ink">
                      <span className="h-1.5 w-1.5 rounded-full bg-ink" /> Live
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-semibold">{p.title}</h3>
                    {mainUrl && (
                      <a href={mainUrl} target="_blank" rel="noreferrer" className="shrink-0 text-xs text-brand hover:underline">
                        View Details
                      </a>
                    )}
                  </div>
                  <p className="mt-1 text-xs font-medium text-violet">{p.role}</p>
                  <p className="mt-2 text-sm text-muted">{p.description}</p>
                  <div className="mt-auto flex items-end justify-between gap-3 pt-4">
                    <ul className="flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <li key={t} className="rounded bg-ink px-2 py-1 text-[11px] text-white/70">
                          {t}
                        </li>
                      ))}
                    </ul>
                    <div className="flex shrink-0 gap-3 text-white/60">
                      {p.codeUrl && (
                        <a href={p.codeUrl} target="_blank" rel="noreferrer" aria-label={`${p.title} source code on GitHub`} className="hover:text-brand">
                          <Icon name="github" className="h-4 w-4" />
                        </a>
                      )}
                      {p.liveUrl && (
                        <a href={p.liveUrl} target="_blank" rel="noreferrer" aria-label={`${p.title} live site`} className="hover:text-brand">
                          <Icon name="external" className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </Carousel>
        <p className="mt-10 text-center text-sm text-muted">
          More on{" "}
          <a href="https://github.com/jorizzel" target="_blank" rel="noreferrer" className="text-brand hover:underline">
            github.com/jorizzel
          </a>
        </p>
      </div>
    </section>
  );
}
