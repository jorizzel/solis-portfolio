type IconProps = { className?: string };

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
};

export const icons = {
  code: (p: IconProps) => (
    <svg {...base} className={p.className}><path d="m16 18 6-6-6-6M8 6l-6 6 6 6" /></svg>
  ),
  pen: (p: IconProps) => (
    <svg {...base} className={p.className}><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>
  ),
  phone: (p: IconProps) => (
    <svg {...base} className={p.className}><rect x="6" y="2" width="12" height="20" rx="2" /><path d="M11 18h2" /></svg>
  ),
  spark: (p: IconProps) => (
    <svg {...base} className={p.className}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" /></svg>
  ),
  award: (p: IconProps) => (
    <svg {...base} className={p.className}><circle cx="12" cy="8" r="6" /><path d="M8.2 13.2 7 22l5-3 5 3-1.2-8.8" /></svg>
  ),
  users: (p: IconProps) => (
    <svg {...base} className={p.className}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></svg>
  ),
  cap: (p: IconProps) => (
    <svg {...base} className={p.className}><path d="M22 10 12 5 2 10l10 5 10-5Z" /><path d="M6 12v5c3 2 9 2 12 0v-5" /></svg>
  ),
  briefcase: (p: IconProps) => (
    <svg {...base} className={p.className}><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /></svg>
  ),
  quote: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={p.className}><path d="M7 7h4v4c0 3-1.5 5-4 6l-.8-1.4C7.6 14.8 8.3 13.6 8.4 12H7Zm7 0h4v4c0 3-1.5 5-4 6l-.8-1.4c1.4-.8 2.1-2 2.2-3.6H14Z" /></svg>
  ),
  play: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={p.className}><path d="M8 5v14l11-7Z" /></svg>
  ),
  arrow: (p: IconProps) => (
    <svg {...base} className={p.className}><path d="M5 12h14M13 5l7 7-7 7" /></svg>
  ),
  external: (p: IconProps) => (
    <svg {...base} className={p.className}><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg>
  ),
  menu: (p: IconProps) => (
    <svg {...base} className={p.className}><path d="M4 6h16M4 12h16M4 18h16" /></svg>
  ),
  close: (p: IconProps) => (
    <svg {...base} className={p.className}><path d="M18 6 6 18M6 6l12 12" /></svg>
  ),
  github: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={p.className}><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" /></svg>
  ),
  linkedin: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={p.className}><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3Zm7 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4Z" /></svg>
  ),
  facebook: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={p.className}><path d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21Z" /></svg>
  ),
  instagram: (p: IconProps) => (
    <svg {...base} className={p.className}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".5" fill="currentColor" /></svg>
  ),
  tiktok: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={p.className}><path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9.1a7.4 7.4 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.2-1.6Z" /></svg>
  ),
  mail: (p: IconProps) => (
    <svg {...base} className={p.className}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 6-10 7L2 6" /></svg>
  ),
  pin: (p: IconProps) => (
    <svg {...base} className={p.className}><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
  ),
};

export type IconName = keyof typeof icons;

export const iconNames = Object.keys(icons) as IconName[];

/** Accepts any string (names come from the admin); unknown names fall back to the "code" icon. */
export function Icon({ name, className }: { name: IconName | string; className?: string }) {
  const C = icons[name as IconName] ?? icons.code;
  return <C className={className} />;
}
