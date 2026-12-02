export default function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div data-reveal className="mx-auto mb-12 max-w-2xl text-center">
      <h2 className="text-3xl font-semibold sm:text-4xl">{title}</h2>
      <span className="mx-auto mt-3 block h-1 w-12 rounded-full bg-brand" />
      {subtitle && <p className="mt-4 text-muted">{subtitle}</p>}
    </div>
  );
}
