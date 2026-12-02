import type { SiteContent } from "@/data/portfolio";

/**
 * What the admin page can edit. Each section lists its fields;
 * to make a new field editable, add one line here.
 */
export type FieldType =
  | "text"
  | "textarea"
  | "url"
  | "number"
  | "select"
  | "image" //  one uploaded image (or a link)
  | "images" // several uploaded images
  | "file" //   one uploaded file, e.g. a PDF resume
  | "lines" //  list of strings, one per line
  | "tags"; //  list of strings, comma separated

export type Field = {
  key: string;
  label: string;
  type: FieldType;
  hint?: string;
  placeholder?: string;
  /** empty value is saved as null (hides that thing on the site) */
  nullable?: boolean;
  required?: boolean;
  options?: { value: string; label: string }[];
  /** span the full width of the form */
  wide?: boolean;
};

type Item = Record<string, unknown>;

export type Section =
  | { id: "profile"; label: string; description: string; kind: "object"; folder: string; fields: Field[] }
  | {
      id: Exclude<keyof SiteContent, "profile">;
      label: string;
      description: string;
      kind: "list";
      folder: string;
      fields: Field[];
      blank: Item;
      itemLabel: (item: Item) => string;
      itemSub?: (item: Item) => string;
      /** thumbnail for the collapsed card */
      itemThumb?: (item: Item) => string | null | undefined;
    };

const str = (v: unknown) => (typeof v === "string" ? v : "");
const firstImage = (v: unknown) => (Array.isArray(v) && typeof v[0] === "string" ? v[0] : null);

const entryFields: Field[] = [
  { key: "title", label: "Title", type: "text", required: true, wide: true },
  { key: "org", label: "Organization", type: "text" },
  { key: "date", label: "Date", type: "text", placeholder: "e.g. 2025 – 2026" },
];

const proofFields = (what: string): Field[] => [
  { key: "title", label: "Title", type: "text", required: true, wide: true },
  { key: "issuer", label: "Issued by / where", type: "text" },
  { key: "date", label: "Date", type: "text", placeholder: "e.g. Aug 2026" },
  { key: "kind", label: "Type", type: "text", placeholder: "Seminar, Webinar, Certification…" },
  { key: "proof", label: what, type: "images", required: true, wide: true, hint: "The first image is the card cover. Click a card on the site to see all of them." },
];

export const sections: Section[] = [
  {
    id: "profile",
    label: "Profile",
    description: "Your name, position, photo and contact details.",
    kind: "object",
    folder: "profile",
    fields: [
      { key: "firstName", label: "First name", type: "text", required: true },
      { key: "lastName", label: "Last name", type: "text", required: true },
      { key: "initials", label: "Initials (logo)", type: "text" },
      { key: "role", label: "Position / role", type: "text", required: true, hint: "Big title on the home screen, e.g. Web Developer" },
      { key: "headline", label: "Headline", type: "text", wide: true, hint: "Small line under your position" },
      { key: "tagline", label: "Short bio", type: "textarea", wide: true },
      { key: "photo", label: "Profile picture", type: "image", nullable: true, wide: true },
      { key: "email", label: "Email", type: "text" },
      { key: "location", label: "Location", type: "text" },
      { key: "bookingUrl", label: "Calendly link", type: "url", nullable: true, hint: "Leave empty to hide the Book a Call section" },
      { key: "resumeUrl", label: "Resume (PDF)", type: "file", nullable: true, hint: "Optional — adds a Download Resume link in the footer" },
      { key: "itStartYear", label: "Year you started IT", type: "number", hint: "Used for the “Years in IT” counter" },
      { key: "copyrightYear", label: "Copyright year", type: "number" },
    ],
  },
  {
    id: "certifications",
    label: "Certificates",
    description: "Trainings, seminars and certifications. Add the certificate image as proof.",
    kind: "list",
    folder: "certs",
    fields: proofFields("Certificate images"),
    blank: { title: "", issuer: "", date: "", kind: "Seminar", proof: [] },
    itemLabel: (i) => str(i.title) || "Untitled certificate",
    itemSub: (i) => [str(i.issuer), str(i.date)].filter(Boolean).join(" · "),
    itemThumb: (i) => firstImage(i.proof),
  },
  {
    id: "events",
    label: "Events",
    description: "Tech events you attended, with photos.",
    kind: "list",
    folder: "events",
    fields: proofFields("Event photos"),
    blank: { title: "", issuer: "", date: "", kind: "Conference", proof: [] },
    itemLabel: (i) => str(i.title) || "Untitled event",
    itemSub: (i) => [str(i.issuer), str(i.date)].filter(Boolean).join(" · "),
    itemThumb: (i) => firstImage(i.proof),
  },
  {
    id: "projects",
    label: "Projects",
    description: "Projects shown in the carousel.",
    kind: "list",
    folder: "projects",
    fields: [
      { key: "title", label: "Project name", type: "text", required: true, wide: true },
      { key: "category", label: "Category", type: "text", placeholder: "Web App, Mobile App…" },
      { key: "role", label: "Your role", type: "text" },
      { key: "description", label: "Description", type: "textarea", wide: true },
      { key: "tags", label: "Technologies", type: "tags", wide: true, placeholder: "Laravel, React, Supabase" },
      { key: "image", label: "Screenshot (website)", type: "image", nullable: true, wide: true },
      { key: "screens", label: "Phone screenshots (mobile app)", type: "images", wide: true, hint: "Used only when there's no website screenshot. 2 looks best." },
      { key: "logo", label: "App logo", type: "image", nullable: true, wide: true, hint: "Used only when there are no screenshots." },
      { key: "liveUrl", label: "Live website link", type: "url", nullable: true },
      { key: "codeUrl", label: "GitHub link", type: "url", nullable: true },
    ],
    blank: { title: "", category: "", role: "", description: "", tags: [], image: null, liveUrl: null, codeUrl: null },
    itemLabel: (i) => str(i.title) || "Untitled project",
    itemSub: (i) => str(i.category),
    itemThumb: (i) => (typeof i.image === "string" ? i.image : firstImage(i.screens) ?? (typeof i.logo === "string" ? i.logo : null)),
  },
  {
    id: "experience",
    label: "Experience",
    description: "Jobs and work experience.",
    kind: "list",
    folder: "misc",
    fields: [
      ...entryFields,
      { key: "points", label: "What you did", type: "lines", wide: true, hint: "One bullet point per line" },
    ],
    blank: { title: "", org: "", date: "", points: [] },
    itemLabel: (i) => str(i.title) || "Untitled",
    itemSub: (i) => [str(i.org), str(i.date)].filter(Boolean).join(" · "),
  },
  {
    id: "education",
    label: "Education",
    description: "Schools and degrees.",
    kind: "list",
    folder: "misc",
    fields: [...entryFields, { key: "note", label: "Honors / note", type: "text", wide: true }],
    blank: { title: "", org: "", date: "", note: "" },
    itemLabel: (i) => str(i.title) || "Untitled",
    itemSub: (i) => [str(i.org), str(i.date)].filter(Boolean).join(" · "),
  },
  {
    id: "leadership",
    label: "Leadership",
    description: "Leadership & community roles.",
    kind: "list",
    folder: "misc",
    fields: entryFields,
    blank: { title: "", org: "", date: "" },
    itemLabel: (i) => str(i.title) || "Untitled",
    itemSub: (i) => [str(i.org), str(i.date)].filter(Boolean).join(" · "),
  },
  {
    id: "achievements",
    label: "Awards",
    description: "Awards & recognition.",
    kind: "list",
    folder: "misc",
    fields: entryFields,
    blank: { title: "", org: "", date: "" },
    itemLabel: (i) => str(i.title) || "Untitled",
    itemSub: (i) => [str(i.org), str(i.date)].filter(Boolean).join(" · "),
  },
  {
    id: "techStack",
    label: "Tech stack",
    description: "Technologies in the strip under the hero (the description shows on hover).",
    kind: "list",
    folder: "misc",
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "description", label: "Tooltip description", type: "textarea", wide: true },
    ],
    blank: { name: "", description: "" },
    itemLabel: (i) => str(i.name) || "Untitled",
  },
  {
    id: "services",
    label: "Services",
    description: "The 3 service cards.",
    kind: "list",
    folder: "misc",
    fields: [
      { key: "title", label: "Title", type: "text", required: true, wide: true },
      { key: "description", label: "Description", type: "textarea", wide: true },
      {
        key: "icon",
        label: "Icon",
        type: "select",
        options: ["code", "pen", "spark", "phone", "award", "users", "cap", "briefcase"].map((v) => ({ value: v, label: v })),
      },
      {
        key: "color",
        label: "Icon color",
        type: "select",
        options: [
          { value: "orange", label: "Hot pink" },
          { value: "yellow", label: "Light pink" },
          { value: "purple", label: "Violet" },
        ],
      },
    ],
    blank: { title: "", description: "", icon: "code", color: "orange" },
    itemLabel: (i) => str(i.title) || "Untitled",
  },
  {
    id: "socials",
    label: "Social links",
    description: "Icons in the hero and footer.",
    kind: "list",
    folder: "misc",
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "href", label: "Link", type: "url", required: true },
      {
        key: "icon",
        label: "Icon",
        type: "select",
        options: ["github", "linkedin", "facebook", "instagram", "tiktok", "mail"].map((v) => ({ value: v, label: v })),
      },
    ],
    blank: { name: "", href: "", icon: "github" },
    itemLabel: (i) => str(i.name) || "Untitled",
    itemSub: (i) => str(i.href),
  },
];

/** Returns a list of problems (empty when everything required is filled in). */
export function validate(content: SiteContent): string[] {
  const problems: string[] = [];
  const missing = (v: unknown) => v == null || v === "" || (Array.isArray(v) && v.length === 0);
  for (const s of sections) {
    const items: Item[] =
      s.kind === "object" ? [content.profile as unknown as Item] : ((content[s.id] as unknown as Item[]) ?? []);
    items.forEach((item, n) => {
      for (const f of s.fields) {
        if (f.required && missing(item[f.key])) {
          const where = s.kind === "list" ? `${s.label} #${n + 1}` : s.label;
          problems.push(`${where}: “${f.label}” is required`);
        }
      }
    });
  }
  return problems;
}
