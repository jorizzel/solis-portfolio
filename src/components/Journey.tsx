import type { SiteContent } from "@/data/portfolio";
import { Icon, type IconName } from "./Icons";
import SectionHeading from "./SectionHeading";

function Column({
  icon,
  title,
  children,
}: {
  icon: IconName;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="mb-6 flex items-center gap-3 text-xl font-semibold">
        <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand/15 text-brand">
          <Icon name={icon} className="h-5 w-5" />
        </span>
        {title}
      </h3>
      <ol className="space-y-6 border-l border-line pl-6">{children}</ol>
    </div>
  );
}

function Item({ title, org, date, children }: { title: string; org: string; date: string; children?: React.ReactNode }) {
  return (
    <li className="spotlight relative rounded-xl border border-line bg-card/60 p-5">
      <span className="absolute -left-[31px] top-6 h-3 w-3 rounded-full bg-brand ring-4 ring-ink" />
      <p className="text-xs font-medium text-brand">{date}</p>
      <h4 className="mt-1 font-semibold">{title}</h4>
      <p className="text-sm text-violet">{org}</p>
      {children}
    </li>
  );
}

export default function Journey({ c }: { c: SiteContent }) {
  const { education, experience } = c;
  return (
    <section id="experience" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading title="Experience & Education" subtitle="Where I've worked and where I've learned." />
        <div data-stagger className="grid gap-12 lg:grid-cols-2">
          <Column icon="briefcase" title="Experience">
            {experience.map((e) => (
              <Item key={e.title} title={e.title} org={e.org} date={e.date}>
                <ul className="mt-3 list-disc space-y-1 pl-4 text-sm text-muted marker:text-brand">
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </Item>
            ))}
          </Column>
          <Column icon="cap" title="Education">
            {education.map((e) => (
              <Item key={e.title} title={e.title} org={e.org} date={e.date}>
                <p className="mt-3 text-sm text-muted">{e.note}</p>
              </Item>
            ))}
          </Column>
        </div>
      </div>
    </section>
  );
}
