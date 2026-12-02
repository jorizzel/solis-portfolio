import type { SiteContent } from "@/data/portfolio";
import { Icon } from "./Icons";
import SectionHeading from "./SectionHeading";

const colorMap = {
  orange: "bg-brand",
  yellow: "bg-brand-2",
  purple: "bg-violet",
} as const;

export default function Services({ c }: { c: SiteContent }) {
  const { services } = c;
  return (
    <section id="services" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          title="My Services"
          subtitle="From idea to launch, I help you build digital products that look great and work flawlessly."
        />
        <div data-stagger className="grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.title}
              className="spotlight group rounded-xl border border-line bg-card/60 p-8 transition hover:-translate-y-1 hover:border-brand/60"
            >
              <span className={`grid h-14 w-14 place-items-center rounded-lg ${colorMap[s.color as keyof typeof colorMap] ?? "bg-brand"} text-white`}>
                <Icon name={s.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{s.description}</p>
              <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-sm text-brand">
                Learn more <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
