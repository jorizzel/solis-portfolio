import Image from "next/image";
import type { SiteContent } from "@/data/portfolio";
import StarfieldBg from "./backgrounds/StarfieldBg";
import { Icon } from "./Icons";

function FloatingBadge({
  className,
  title,
  sub,
  color,
}: {
  className: string;
  title: string;
  sub: string;
  color: string;
}) {
  return (
    <div
      className={`animate-float absolute flex items-center gap-2 rounded-lg border border-line bg-card/90 px-3 py-2 shadow-xl backdrop-blur ${className}`}
    >
      <span className={`grid h-7 w-7 place-items-center rounded-md ${color}`}>
        <Icon name="code" className="h-4 w-4" />
      </span>
      <span>
        <span className="block text-[11px] font-medium text-brand">{title}</span>
        <span className="block text-[10px] text-muted">{sub}</span>
      </span>
    </div>
  );
}

export default function Hero({ c }: { c: SiteContent }) {
  const { profile, socials } = c;
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-16 sm:pt-36">
      {/* looping starfield behind the name — fades out at the bottom into the page */}
      <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black_70%,transparent)]">
        <StarfieldBg />
      </div>
      <div data-parallax className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
        {/* ---------- left: text ---------- */}
        <div>
          <svg viewBox="0 0 60 10" className="mb-4 h-3 w-14 text-brand" aria-hidden>
            <path d="M0 8 6 2l6 6 6-6 6 6 6-6 6 6 6-6 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
            Hi there!
            <br />
            I&apos;m{" "}
            <span className="text-gradient">
              {profile.firstName} {profile.lastName},
            </span>
          </h1>

          <div className="relative mt-6 inline-block -rotate-2 border-2 border-violet px-5 py-2">
            {["-left-1.5 -top-1.5", "-right-1.5 -top-1.5", "-left-1.5 -bottom-1.5", "-right-1.5 -bottom-1.5"].map(
              (pos) => (
                <span key={pos} className={`absolute h-3 w-3 rounded-full bg-violet ${pos}`} />
              ),
            )}
            <span className="text-gradient text-3xl font-bold sm:text-5xl">{profile.role}</span>
          </div>

          <p className="mt-6 text-sm font-medium tracking-wide text-violet">{profile.headline}</p>
          <p className="mt-3 max-w-md text-white/80">{profile.tagline}</p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a
              href="#contact"
              className="rounded-md bg-brand px-6 py-3 text-sm font-medium shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:bg-brand/90"
            >
              Contact Me
            </a>
            <a href="#projects" className="group flex items-center gap-3 text-sm font-medium">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-brand/20 text-brand ring-4 ring-brand/10 transition group-hover:bg-brand group-hover:text-white">
                <Icon name="play" className="h-3.5 w-3.5" />
              </span>
              View Projects
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-end gap-x-10 gap-y-8">
            <div>
              <p className="mb-3 flex items-center gap-3 font-medium">
                Follow me <span className="h-0.5 w-10 bg-brand" />
              </p>
              <div className="flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.name}
                    className="grid h-10 w-10 place-items-center rounded-full bg-card text-white/90 ring-1 ring-line transition hover:bg-brand hover:text-white"
                  >
                    <Icon name={s.icon} className="h-4.5 w-4.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ---------- right: photo ---------- */}
        <div className="relative mx-auto aspect-square w-full max-w-md">
          <div className="stripes absolute inset-[8%] rounded-sm opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
          <div className="absolute inset-[18%] rounded-full bg-violet/30 blur-3xl" />
          <div className="absolute inset-[14%] overflow-hidden rounded-full border border-line bg-gradient-to-br from-card to-ink-2">
            {profile.photo ? (
              <Image
                src={profile.photo} unoptimized={profile.photo.startsWith("http")}
                alt={`${profile.firstName} ${profile.lastName}`}
                fill
                priority
                sizes="(min-width: 1024px) 320px, 70vw"
                className="origin-[50%_45%] scale-[1.4] object-cover object-[50%_40%]"
              />
            ) : (
              <div className="grid h-full place-items-center text-center">
                <div>
                  <span className="text-gradient text-7xl font-bold">{profile.initials}</span>
                  <p className="mt-2 text-xs text-muted">Your photo goes here</p>
                </div>
              </div>
            )}
          </div>
          <FloatingBadge className="left-0 top-[22%]" title="Project Manager" sub="Capstone team lead" color="bg-brand/20 text-brand" />
          <FloatingBadge className="right-0 top-[12%] [animation-delay:1s]" title="AI Integration" sub="Google Gemini API" color="bg-violet/20 text-violet" />
          <FloatingBadge className="bottom-[10%] right-[2%] [animation-delay:2s]" title="Web & Mobile" sub="Laravel · React · Flutter" color="bg-brand-2/20 text-brand-2" />
          <div className="absolute bottom-0 left-[4%] grid grid-cols-4 gap-3 opacity-60" aria-hidden>
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} className="h-2 w-2 rounded-full bg-violet" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
