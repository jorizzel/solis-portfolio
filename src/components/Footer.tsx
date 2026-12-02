import { gmailCompose, navLinks, type SiteContent } from "@/data/portfolio";
import { Icon } from "./Icons";

export default function Footer({ c }: { c: SiteContent }) {
  const { profile, socials } = c;
  return (
    <footer className="border-t border-line bg-ink-2/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <p className="text-xl font-semibold">
            {profile.firstName}
            <span className="text-brand">.</span>
          </p>
          <p className="mt-3 text-sm text-muted">{profile.role} based in {profile.location}.</p>
          <div className="mt-4 flex gap-2">
            {socials.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.name}
                className="grid h-8 w-8 place-items-center rounded-full bg-card ring-1 ring-line hover:bg-brand">
                <Icon name={s.icon} className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold">Navigate</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {navLinks.map((l) => (
              <li key={l.href}><a href={l.href} className="hover:text-brand">{l.label}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold">Resources</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {profile.resumeUrl && (
              <li><a href={profile.resumeUrl} className="hover:text-brand">Download Resume</a></li>
            )}
            <li><a href="#projects" className="hover:text-brand">Projects</a></li>
            <li><a href="#certifications" className="hover:text-brand">Certifications</a></li>
            <li><a href="#contact" className="hover:text-brand">Hire Me</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold">Get in touch</h3>
          <a href={gmailCompose(profile.email)} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-md border border-line px-4 py-2 text-sm text-muted hover:border-brand hover:text-white">
            <Icon name="mail" className="h-4 w-4" /> {profile.email}
          </a>
        </div>
      </div>
      {/* giant name — dim, fades out at the bottom; lights up pink under the mouse (see .name-glow) */}
      <div className="mx-auto max-w-6xl overflow-hidden px-4 sm:px-6" aria-hidden>
        <p className="name-glow select-none pt-4 text-[clamp(3.25rem,16.5vw,12.5rem)] font-bold uppercase leading-[0.82] tracking-[-0.04em]">
          {profile.firstName}
          <br />
          {profile.lastName}
        </p>
      </div>

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-line px-4 py-6 text-xs text-muted sm:flex-row sm:px-6">
        <p>
          © {profile.copyrightYear} {profile.firstName} {profile.lastName}. All rights reserved.
        </p>
        <a
          href="#home"
          className="group inline-flex items-center gap-2 rounded-full border border-line bg-card/60 px-4 py-2 text-white/80 transition hover:border-brand hover:text-white"
        >
          Back to top
          <Icon name="arrow" className="h-3.5 w-3.5 -rotate-90 transition group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  );
}
