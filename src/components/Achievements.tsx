import type { SiteContent } from "@/data/portfolio";
import { Icon, type IconName } from "./Icons";
import SectionHeading from "./SectionHeading";

function ListCard({
  icon,
  color,
  title,
  items,
}: {
  icon: IconName;
  color: string;
  title: string;
  items: readonly { title: string; org: string; date: string }[];
}) {
  return (
    <div className="spotlight rounded-xl border border-line bg-card/60 p-6">
      <h3 className="flex items-center gap-3 text-lg font-semibold">
        <span className={`grid h-10 w-10 place-items-center rounded-full ${color}`}>
          <Icon name={icon} className="h-5 w-5" />
        </span>
        {title}
      </h3>
      <ul className="mt-6 divide-y divide-line">
        {items.map((i) => (
          <li key={i.title} className="flex items-start justify-between gap-4 py-3">
            <span>
              <span className="block text-sm font-medium">{i.title}</span>
              <span className="block text-xs text-muted">{i.org}</span>
            </span>
            <span className="shrink-0 text-xs text-brand">{i.date}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Achievements({ c }: { c: SiteContent }) {
  const { achievements, leadership } = c;
  return (
    <>
      <section id="achievements" data-panel className="py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            title="Leadership & Achievements"
            subtitle="Leading classmates, speaking to communities, and keeping my grades up along the way."
          />
          <div data-stagger className="grid gap-6 lg:grid-cols-2">
            <ListCard icon="users" color="bg-violet" title="Leadership & Community" items={leadership} />
            <ListCard icon="award" color="bg-brand" title="Awards & Recognition" items={achievements} />
          </div>
        </div>
      </section>

    </>
  );
}
