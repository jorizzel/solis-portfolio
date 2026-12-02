// ============================================================
//  DEFAULT PORTFOLIO CONTENT + TYPES
//  The live site reads its content from Supabase (edit it at /admin).
//  The values below are only used as a fallback (e.g. before Supabase is set up)
//  and as the starting point the first time you open the admin page.
// ============================================================

const profile: Profile = {
  firstName: "Jorizzel",
  lastName: "Solis",
  initials: "JS",
  role: "Web Developer",
  headline: "Project Management · Web Development · AI Integration",
  tagline:
    "4th-year BS Information Technology student who bridges technical execution and team leadership — from building web and mobile apps to managing projects and integrating AI.",
  email: "jorizzels@gmail.com",
  location: "Malabon City, Philippines",
  photo: "/dl-pic.jpg" as string | null,
  // Put a resume PDF in /public (e.g. /public/resume.pdf) and set it here.
  // Leave null to hide the download link.
  resumeUrl: null as string | null,
  // Your Calendly event link, e.g. "https://calendly.com/your-name/30min".
  // When set, a "Book a Call" button + booking calendar appear on the site.
  // Calendly emails you (and adds it to Google Calendar) whenever someone books.
  // Leave null to hide booking and send "Book a Call" to the contact form instead.
  // Year you started studying IT — used to auto-count "Years in IT".
  itStartYear: 2023,
  copyrightYear: 2026, // shown in the footer — update each new year
  bookingUrl: "https://calendly.com/jorizzels/30min" as string | null,
};

/** Link that opens a Gmail "compose" window addressed to you (instead of the default mail app). */
export function gmailCompose(email: string, subject = "", body = "") {
  const params = new URLSearchParams({ view: "cm", fs: "1", to: email });
  if (subject) params.set("su", subject);
  if (body) params.set("body", body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

const socials: Social[] = [
  { name: "GitHub", href: "https://github.com/jorizzel", icon: "github" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/jorizzel-solis/", icon: "linkedin" },
  { name: "Facebook", href: "https://www.facebook.com/jorizzel.solis/", icon: "facebook" },
  { name: "Instagram", href: "https://www.instagram.com/defnot.zel/", icon: "instagram" },
  { name: "TikTok", href: "https://www.tiktok.com/@notzel.x", icon: "tiktok" },
];

// Tools / tech you work with (shown in the strip under the hero)
// The description shows in a tooltip when the cursor is over the name.
const techStack: Tech[] = [
  {
    name: "React",
    description: "JavaScript library for building interactive UIs. I used it with Vite for Hiraya's storefront and admin dashboard.",
  },
  {
    name: "Laravel",
    description: "PHP framework for back-ends and REST APIs. Powers Hiraya's API and my Sales & Inventory System.",
  },
  {
    name: "Flutter",
    description: "Google's toolkit for cross-platform mobile apps. Built The Tiebreaker, Schedule Resolver, and more with it.",
  },
  {
    name: "MySQL",
    description: "Relational database for storing and querying app data. Used in ConcernHub and my Laravel/PHP systems.",
  },
  {
    name: "Supabase",
    description: "Open-source backend with a Postgres database, storage, and auth. Hiraya's database and file storage run on it.",
  },
  {
    name: "Gemini API",
    description: "Google's AI model API. I integrate it for AI styling, smart tiebreakers, schedule planning, and chat apps.",
  },
  {
    name: "Python",
    description: "Versatile language for scripting, data, and automation. Certified in Python Essentials 1 & 2 by Cisco.",
  },
];

const services: Service[] = [
  {
    title: "Web & Mobile Development",
    description:
      "Full-stack web apps with Laravel, React, and Vite, plus cross-platform mobile apps built in Flutter — backed by MySQL, Supabase, and REST APIs.",
    icon: "code",
    color: "orange",
  },
  {
    title: "Project Management & Documentation",
    description:
      "Planning timelines, delegating tasks, and tracking milestones — plus clear technical docs, DFD/ERD models, and ISO/IEC 25010 quality evaluations.",
    icon: "pen",
    color: "yellow",
  },
  {
    title: "AI Integration",
    description:
      "Bringing LLMs like Google Gemini into real products through prompt engineering, API integration, and AI-assisted rapid prototyping.",
    icon: "spark",
    color: "purple",
  },
];

// image: a screenshot in /public/projects (optional — a gradient shows if null)
// liveUrl / codeUrl: set to null to hide that link
export type Project = {
  title: string;
  category: string;
  role: string;
  description: string;
  tags: string[];
  /** Tailwind gradient classes (optional — a default is picked by position) */
  gradient?: string;
  image: string | null;
  /** phone-app screenshots, shown side by side in phone frames */
  screens?: string[] | null;
  /** app logo, shown centered (used when there is no screenshot) */
  logo?: string | null;
  liveUrl: string | null;
  codeUrl: string | null;
};

const projects: Project[] = [
  {
    title: "Hiraya Classic Apparel",
    category: "Capstone Project",
    role: "Project Manager / Lead Developer",
    description:
      "E-commerce system for a clothing brand with an AI virtual try-on studio and AI Stylist. Led the team, managed milestones, and wrote the capstone docs and ISO/IEC 25010 evaluation.",
    tags: ["Laravel", "React", "Vite", "Supabase", "Gemini API"],
    gradient: "from-pink-500/40 via-fuchsia-600/30 to-purple-900/40",
    image: "/projects/hiraya.jpg",
    liveUrl: "https://hiraya-classic-apparel.vercel.app",
    codeUrl: "https://github.com/Jeriellno/HirayaClassicApparel",
  },
  {
    title: "ConcernHub",
    category: "Hackathon · AI Impact",
    role: "Team System League",
    description:
      "Student concern tracking system that routes concerns to school departments, flags urgent ones automatically, escalates overdue tickets, and sends email updates.",
    tags: ["PHP", "MySQL", "PHPMailer"],
    gradient: "from-fuchsia-500/40 via-purple-700/30 to-zinc-900/40",
    image: null,
    liveUrl: null,
    codeUrl: "https://github.com/jorizzel/SystemLeagueHackathonApp",
  },
  {
    title: "The Tiebreaker",
    category: "AI Mobile App",
    role: "Mobile Developer",
    description:
      "Cross-platform app that uses the Google Gemini API to weigh your options and generate smart, context-aware tiebreakers for tough decisions.",
    tags: ["Flutter", "Dart", "Gemini API"],
    gradient: "from-indigo-500/40 via-purple-600/30 to-pink-600/40",
    image: null,
    liveUrl: null,
    codeUrl: "https://github.com/jorizzel/-TiebreakerAppv2",
  },
  {
    title: "Schedule Resolver",
    category: "AI Mobile App",
    role: "Mobile Developer",
    description:
      "Task planner where you enter your tasks and Gemini analyzes your schedule, resolves conflicts, and recommends a better plan.",
    tags: ["Flutter", "Provider", "Gemini API"],
    gradient: "from-rose-500/40 via-pink-700/30 to-zinc-900/40",
    image: null,
    liveUrl: null,
    codeUrl: "https://github.com/jorizzel/-ScheduleResolverFull",
    screens: ["/projects/schedule-1.png", "/projects/schedule-2.png"],
  },
  {
    title: "Social Media App",
    category: "Mobile App",
    role: "Mobile Developer",
    description:
      "Professional networking app with sign-up, a post feed, stories, chat, notifications, and profiles, plus Gemini-powered features.",
    tags: ["Flutter", "Firebase", "Gemini API"],
    gradient: "from-fuchsia-500/40 via-pink-600/30 to-purple-700/40",
    image: null,
    liveUrl: null,
    codeUrl: "https://github.com/jorizzel/MidtermSocialApp",
  },
  {
    title: "E-Commerce App",
    category: "Mobile App",
    role: "Mobile Developer",
    description:
      "Shopping app with product catalog, cart, checkout, order history, customer–admin chat, and an admin panel for managing orders.",
    tags: ["Flutter", "Firebase", "Provider"],
    gradient: "from-pink-400/40 via-rose-600/30 to-purple-900/40",
    image: null,
    liveUrl: null,
    codeUrl: "https://github.com/jorizzel/BMCFinalProjectFinalProject",
    logo: "/projects/ecommerce-logo.png",
  },
  {
    title: "Gemini Chat App",
    category: "AI Mobile App",
    role: "Mobile Developer",
    description:
      "Multi-turn AI chat app that keeps conversation context with the Gemini API, with a clean message-bubble chat interface.",
    tags: ["Flutter", "REST API", "Gemini API"],
    gradient: "from-purple-500/40 via-fuchsia-700/30 to-zinc-900/40",
    image: null,
    liveUrl: null,
    codeUrl: "https://github.com/jorizzel/AMC_chat_app_multi_turn",
  },
  {
    title: "Sales & Inventory Management System",
    category: "Web App",
    role: "Developer & Technical Writer",
    description:
      "End-to-end inventory tracking and point-of-sale system that streamlines stock monitoring and sales reporting.",
    tags: ["PHP", "Laravel", "MySQL", "HTML/CSS"],
    gradient: "from-pink-600/40 via-purple-800/30 to-zinc-900/40",
    image: null,
    liveUrl: null,
    codeUrl: null,
  },
];

const experience: Experience[] = [
  {
    title: "Marketing Assistant (Part-Time / Freelance)",
    org: "PedsBiz — Event Equipment Rental",
    date: "Aug 2026 – Present",
    points: [
      "Create and publish promotional posts and marketing copy for LED wall, lights, and sound system rentals.",
      "Handle client inquiries, prepare quotations, and present package details to event clients.",
    ],
  },
];

const education: Education[] = [
  {
    title: "BS Information Technology",
    org: "Global Reciprocal Colleges",
    date: "2023 – Present",
    note: "Dean's List, 1st & 2nd Semester (2024 – 2025)",
  },
  {
    title: "Senior High School — HUMSS",
    org: "College of Saint Amatiel Inc.",
    date: "2021 – 2023",
    note: "With High Honors · Most Outstanding HUMSS Student",
  },
];

const leadership: Entry[] = [
  { title: "Fourth Year Class Representative", org: "Global Reciprocal Colleges", date: "2026 – 2027" },
  { title: "Facilitator, ASEAN Data Science Explorers Seminar-Workshop", org: "GSITE · Global Reciprocal Colleges", date: "Jul 2026" },
  { title: "Public Relations Officer", org: "Student Council & GSITE", date: "2025 – 2026" },
  { title: "Hackathon Competitor (Team System League)", org: "HACKATHON 2.0: AI IMPACT", date: "Mar 2026" },
  { title: "Guest Speaker", org: "Youth Alive Arkong Bato", date: "Jul 2026" },
  { title: "Youth Camp Counselor", org: "Youth Alive Word of Hope", date: "May 2025" },
  { title: "Class Representative (1st & 2nd Year)", org: "Global Reciprocal Colleges", date: "2023 – 2025" },
];

const achievements: Entry[] = [
  { title: "Dean's List (1st & 2nd Semester)", org: "Global Reciprocal Colleges", date: "2024 – 2025" },
  { title: "With High Honors (Grades 11 & 12)", org: "College of Saint Amatiel Inc.", date: "2021 – 2023" },
  { title: "Most Outstanding HUMSS Student", org: "Malabon Branch", date: "2022 – 2023" },
  { title: "Rank 1 Overall in Class (Grade 11)", org: "College of Saint Amatiel Inc.", date: "2021 – 2022" },
];

// proof: certificate images in /public/certs — clicking a card opens them full size.
export type Proof = { title: string; date: string; kind: string; issuer: string; proof: string[] };

const certifications: Proof[] = [
  {
    title: "How to Win Capstone 2: Build, Deliver, Defend",
    issuer: "GSITE · Global Reciprocal Colleges",
    date: "Aug 2026",
    kind: "Webinar",
    proof: ["/certs/capstone-webinar.webp"],
  },
  {
    title: "Facilitator — ASEAN Data Science Explorers Seminar-Workshop",
    issuer: "GSITE · Global Reciprocal Colleges",
    date: "Jul 2026",
    kind: "Facilitator",
    proof: ["/certs/asean-dse-facilitator.webp"],
  },
  {
    title: "ASEAN Data Science Explorers — SAP Analytics Cloud & SAP Build Apps",
    issuer: "SAP · ASEAN Foundation",
    date: "Jul 2026",
    kind: "Training",
    proof: ["/certs/asean-dse-sap.jpg"],
  },
  {
    title: "Breaking Into Tech: AWS Fundamentals & Acing Technical Interviews",
    issuer: "College of Computer Studies, GRC",
    date: "Feb 2026",
    kind: "Seminar",
    proof: ["/certs/aws-breaking-into-tech.png"],
  },
  {
    title: "What Minecraft Taught Me About Data Architecture",
    issuer: "College of Computer Studies, GRC",
    date: "Feb 2026",
    kind: "Seminar",
    proof: ["/certs/minecraft-data-architecture.png"],
  },
  {
    title: "AI Leveling: How AI is Shaping the Future of IT Careers",
    issuer: "College of Computer Studies, GRC",
    date: "Feb 2026",
    kind: "Seminar",
    proof: ["/certs/ai-leveling.png"],
  },
  {
    title: "From Student to Professional: How to Get Hired, Add Value, and Not Get Lost in Your First Year",
    issuer: "College of Computer Studies, GRC",
    date: "Feb 2026",
    kind: "Seminar",
    proof: ["/certs/student-to-professional.webp"],
  },
  {
    title: "Generative AI (Gen AI)",
    issuer: "College of Computer Studies, GRC",
    date: "Jan 2026",
    kind: "Seminar",
    proof: ["/certs/generative-ai.webp"],
  },
  {
    title: "Python Essentials 1 & 2",
    issuer: "Cisco Networking Academy · Python Institute",
    date: "Nov 2024",
    kind: "Certification",
    proof: ["/certs/python-essentials-1.jpg", "/certs/python-essentials-2.jpg"],
  },
];

// Tech events attended, with a photo from each.
const events: Proof[] = [
  {
    title: "Build with AI Manila 2026: Beyond the Prompt",
    issuer: "GDG Manila · Accenture People HUB, BGC",
    date: "Apr 2026",
    kind: "Conference",
    proof: ["/certs/event-build-with-ai.webp"],
  },
  {
    title: "AWS re:Invent re:Cap 2026",
    issuer: "AWS User Group Philippines",
    date: "Jan 2026",
    kind: "Conference",
    proof: ["/certs/event-aws-recap.webp"],
  },
];

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Certificates", href: "#certifications" },
];

// ---------- types ----------
export type Profile = {
  firstName: string;
  lastName: string;
  initials: string;
  role: string;
  headline: string;
  tagline: string;
  email: string;
  location: string;
  photo: string | null;
  resumeUrl: string | null;
  itStartYear: number;
  copyrightYear: number;
  bookingUrl: string | null;
};
export type Social = { name: string; href: string; icon: string };
export type Tech = { name: string; description: string };
export type Service = { title: string; description: string; icon: string; color: string };
export type Experience = { title: string; org: string; date: string; points: string[] };
export type Education = { title: string; org: string; date: string; note: string };
export type Entry = { title: string; org: string; date: string };

export type SiteContent = {
  profile: Profile;
  socials: Social[];
  techStack: Tech[];
  services: Service[];
  projects: Project[];
  experience: Experience[];
  education: Education[];
  leadership: Entry[];
  achievements: Entry[];
  certifications: Proof[];
  events: Proof[];
};

export const defaultContent: SiteContent = {
  profile,
  socials,
  techStack,
  services,
  projects,
  experience,
  education,
  leadership,
  achievements,
  certifications,
  events,
};

/** Fill any missing parts of saved content with the defaults (so older saves never break the site). */
export function withDefaults(saved: Partial<SiteContent> | null | undefined): SiteContent {
  if (!saved || typeof saved !== "object") return defaultContent;
  const out = { ...defaultContent } as Record<string, unknown>;
  for (const key of Object.keys(defaultContent) as (keyof SiteContent)[]) {
    const v = saved[key];
    if (key === "profile") out.profile = { ...defaultContent.profile, ...(v as Partial<Profile>) };
    else if (Array.isArray(v)) out[key] = v;
  }
  return out as SiteContent;
}
