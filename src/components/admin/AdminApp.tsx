"use client";

import type { User } from "@supabase/supabase-js";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { refreshSite } from "@/app/admin/actions";
import { withDefaults, type SiteContent } from "@/data/portfolio";
import { getBrowserClient, supabaseConfigured } from "@/lib/supabase/browser";
import { FieldInput } from "./fields";
import { sections, validate, type Section } from "./schema";

const ROW_ID = "main";
type Item = Record<string, unknown>;

/* ------------------------------------------------------------------ */
/*  Shell                                                              */
/* ------------------------------------------------------------------ */

export default function AdminApp({ defaults }: { defaults: SiteContent }) {
  const [user, setUser] = useState<User | null | undefined>(undefined);

  useEffect(() => {
    if (!supabaseConfigured) return;
    const sb = getBrowserClient();
    sb.auth.getUser().then(({ data }) => setUser(data.user ?? null));
    const { data: sub } = sb.auth.onAuthStateChange((_e, session) => setUser(session?.user ?? null));
    return () => sub.subscription.unsubscribe();
  }, []);

  if (!supabaseConfigured) {
    return (
      <Centered>
        <h1 className="text-xl font-semibold">Supabase isn&apos;t connected yet</h1>
        <p className="mt-2 text-sm text-muted">
          Add <code className="text-brand">NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
          <code className="text-brand">NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code> to <code>.env.local</code> (and to
          Vercel → Settings → Environment Variables), then restart.
        </p>
      </Centered>
    );
  }
  if (user === undefined) return <Centered><Spinner /></Centered>;
  if (!user) return <Login />;
  return <Editor user={user} defaults={defaults} />;
}

function Centered({ children }: { children: React.ReactNode }) {
  return (
    <main className="grid min-h-screen place-items-center px-4">
      <div className="w-full max-w-md rounded-2xl border border-line bg-card/80 p-8 text-center shadow-2xl">{children}</div>
    </main>
  );
}

function Spinner() {
  return <span className="mx-auto block h-8 w-8 animate-spin rounded-full border-2 border-line border-t-brand" />;
}

/* ------------------------------------------------------------------ */
/*  Login                                                              */
/* ------------------------------------------------------------------ */

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const { error } = await getBrowserClient().auth.signInWithPassword({ email, password });
    if (error) setError(error.message === "Invalid login credentials" ? "Wrong email or password." : error.message);
    setBusy(false);
  };

  const field = "w-full rounded-lg border border-line bg-ink px-3 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20";
  return (
    <main className="grid min-h-screen place-items-center px-4">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl border border-line bg-card/80 p-8 shadow-2xl shadow-brand/10">
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand text-sm font-bold shadow-lg shadow-brand/30">JS</span>
        <h1 className="mt-5 text-2xl font-semibold">Portfolio admin</h1>
        <p className="mt-1 text-sm text-muted">Sign in to edit your website.</p>
        <label className="mt-6 block text-xs font-medium uppercase tracking-wider text-muted">
          Email
          <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={`${field} mt-1.5 normal-case tracking-normal text-white`} />
        </label>
        <label className="mt-4 block text-xs font-medium uppercase tracking-wider text-muted">
          Password
          <input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={`${field} mt-1.5 normal-case tracking-normal text-white`} />
        </label>
        {error && <p className="mt-4 rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-300">{error}</p>}
        <button disabled={busy} className="mt-6 w-full rounded-lg bg-brand py-2.5 text-sm font-medium shadow-lg shadow-brand/30 transition hover:bg-brand/90 disabled:opacity-60">
          {busy ? "Signing in…" : "Sign in"}
        </button>
        <Link href="/" className="mt-4 block text-center text-xs text-muted hover:text-brand">← Back to website</Link>
      </form>
    </main>
  );
}

/* ------------------------------------------------------------------ */
/*  Editor                                                             */
/* ------------------------------------------------------------------ */

/** Drop empty lines / tags / images that were left while typing. */
function clean(content: SiteContent): SiteContent {
  const out = structuredClone(content) as unknown as Record<string, unknown>;
  for (const s of sections) {
    const arrayFields = s.fields.filter((f) => f.type === "lines" || f.type === "tags" || f.type === "images");
    const items = s.kind === "object" ? [out.profile as Item] : ((out[s.id] as Item[]) ?? []);
    for (const item of items)
      for (const f of arrayFields)
        if (Array.isArray(item[f.key])) item[f.key] = (item[f.key] as string[]).map((v) => v.trim()).filter(Boolean);
  }
  return out as unknown as SiteContent;
}

type Status = { kind: "idle" | "saving" | "saved" | "error"; message?: string; problems?: string[] };

function Editor({ user, defaults }: { user: User; defaults: SiteContent }) {
  const [content, setContent] = useState<SiteContent | null>(null);
  const [snapshot, setSnapshot] = useState("");
  const [firstSave, setFirstSave] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [active, setActive] = useState<Section["id"]>("profile");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  // load the saved content (or start from the current website content)
  useEffect(() => {
    getBrowserClient()
      .from("site_content")
      .select("data")
      .eq("id", ROW_ID)
      .maybeSingle()
      .then(({ data, error }) => {
        if (error) {
          setLoadError(error.message);
          return;
        }
        const c = withDefaults((data?.data as Partial<SiteContent>) ?? defaults);
        setFirstSave(!data);
        setContent(c);
        setSnapshot(JSON.stringify(c));
      });
  }, [defaults]);

  const dirty = useMemo(() => content !== null && JSON.stringify(content) !== snapshot, [content, snapshot]);

  // warn before leaving with unsaved changes
  useEffect(() => {
    if (!dirty) return;
    const onLeave = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", onLeave);
    return () => window.removeEventListener("beforeunload", onLeave);
  }, [dirty]);

  const save = async () => {
    if (!content) return;
    const next = clean(content);
    const problems = validate(next);
    if (problems.length) {
      setStatus({ kind: "error", message: "Please fill in the required fields:", problems });
      return;
    }
    setStatus({ kind: "saving" });
    const { error } = await getBrowserClient()
      .from("site_content")
      .upsert({ id: ROW_ID, data: next, updated_at: new Date().toISOString() });
    if (error) {
      const denied = error.code === "42501" || /row-level security/i.test(error.message);
      setStatus({
        kind: "error",
        message: denied
          ? `The account ${user.email} isn't allowed to edit. Check the admin email in supabase/setup.sql.`
          : `Couldn't save: ${error.message}`,
      });
      return;
    }
    const refreshed = await refreshSite().catch(() => ({ ok: false }));
    setContent(next);
    setSnapshot(JSON.stringify(next));
    setFirstSave(false);
    setStatus({
      kind: "saved",
      message: refreshed.ok ? "Saved! Your website is updated." : "Saved! Refresh the website to see it.",
    });
  };

  if (loadError) {
    const needsSql = /permission denied|could not find the table|does not exist/i.test(loadError);
    return (
      <Centered>
        <h1 className="text-xl font-semibold">{needsSql ? "Database setup needed" : "Couldn't reach Supabase"}</h1>
        <p className="mt-2 text-sm text-muted">
          {needsSql
            ? "Run the latest supabase/setup.sql in your Supabase project (SQL Editor → New query → paste → Run), then try again."
            : "Your internet connection to Supabase timed out. Check your connection and try again — nothing was lost."}
        </p>
        <p className="mt-4 rounded-lg bg-ink px-3 py-2 text-left font-mono text-xs text-white/50">{loadError}</p>
        <button type="button" onClick={() => window.location.reload()} className="mt-5 rounded-lg bg-brand px-5 py-2 text-sm font-medium">
          Try again
        </button>
      </Centered>
    );
  }
  if (!content) return <Centered><Spinner /></Centered>;

  const section = sections.find((s) => s.id === active)!;
  const update = (next: SiteContent) => {
    setContent(next);
    if (status.kind !== "saving") setStatus({ kind: "idle" });
  };

  return (
    <div className="min-h-screen">
      {/* top bar */}
      <header className="sticky top-0 z-30 border-b border-line bg-ink/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand text-xs font-bold">{content.profile.initials || "JS"}</span>
          <div className="mr-auto leading-tight">
            <p className="text-sm font-semibold">Portfolio admin</p>
            <p className="text-xs text-muted">{user.email}</p>
          </div>
          <span className={`text-xs ${dirty ? "text-brand-2" : "text-muted"}`}>
            {status.kind === "saving" ? "Saving…" : dirty ? "● Unsaved changes" : "All changes saved"}
          </span>
          <a href="/" target="_blank" rel="noreferrer" className="rounded-lg border border-line px-3 py-2 text-xs text-white/80 hover:border-brand hover:text-white">
            View site ↗
          </a>
          <button
            type="button"
            onClick={save}
            disabled={(!dirty && !firstSave) || status.kind === "saving"}
            className="rounded-lg bg-brand px-4 py-2 text-xs font-semibold shadow-lg shadow-brand/30 transition hover:bg-brand/90 disabled:opacity-40 disabled:shadow-none"
          >
            {status.kind === "saving" ? "Saving…" : "Save changes"}
          </button>
          <button type="button" onClick={() => getBrowserClient().auth.signOut()} className="text-xs text-muted hover:text-white">
            Sign out
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[220px_1fr]">
        {/* section list */}
        <nav className="no-scrollbar flex gap-2 overflow-x-auto lg:sticky lg:top-24 lg:flex-col lg:self-start">
          {sections.map((s) => {
            const count = s.kind === "list" ? (content[s.id] as unknown[]).length : null;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setActive(s.id)}
                className={`flex shrink-0 items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition ${
                  active === s.id ? "bg-brand/15 text-white ring-1 ring-brand/50" : "text-muted hover:bg-card hover:text-white"
                }`}
              >
                {s.label}
                {count !== null && <span className="rounded-full bg-ink px-2 py-0.5 text-[11px] text-white/60">{count}</span>}
              </button>
            );
          })}
        </nav>

        <main className="min-w-0">
          {firstSave && (
            <p className="mb-4 rounded-xl border border-brand/30 bg-brand/10 px-4 py-3 text-sm">
              This is your current website content. Click <b>Save changes</b> once to store it in Supabase — after that,
              every edit you save goes live.
            </p>
          )}
          {status.kind === "error" && (
            <div className="mb-4 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              {status.message}
              {status.problems && (
                <ul className="mt-2 list-inside list-disc text-red-300/90">
                  {status.problems.slice(0, 8).map((p) => <li key={p}>{p}</li>)}
                </ul>
              )}
            </div>
          )}
          {status.kind === "saved" && (
            <p className="mb-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">{status.message}</p>
          )}

          <h1 className="text-2xl font-semibold">{section.label}</h1>
          <p className="mb-6 mt-1 text-sm text-muted">{section.description}</p>

          {section.kind === "object" ? (
            <div className="grid gap-5 rounded-2xl border border-line bg-card/60 p-5 sm:grid-cols-2 sm:p-6">
              {section.fields.map((f) => (
                <FieldInput
                  key={f.key}
                  field={f}
                  folder={section.folder}
                  value={(content.profile as unknown as Item)[f.key]}
                  onChange={(v) => update({ ...content, profile: { ...content.profile, [f.key]: v } })}
                />
              ))}
            </div>
          ) : (
            <ListEditor
              key={section.id}
              section={section}
              items={content[section.id] as unknown as Item[]}
              onChange={(items) => update({ ...content, [section.id]: items })}
            />
          )}
        </main>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  List editor (certificates, projects, …)                            */
/* ------------------------------------------------------------------ */

let keySeq = 0;
const newKey = () => `k${++keySeq}`;

function ListEditor({
  section,
  items,
  onChange,
}: {
  section: Extract<Section, { kind: "list" }>;
  items: Item[];
  onChange: (items: Item[]) => void;
}) {
  // stable keys so inputs keep their state when items move
  const [keys, setKeys] = useState(() => items.map(newKey));
  const [open, setOpen] = useState<string | null>(null);

  const commit = (nextItems: Item[], nextKeys: string[]) => {
    setKeys(nextKeys);
    onChange(nextItems);
  };
  const add = () => {
    const k = newKey();
    commit([structuredClone(section.blank), ...items], [k, ...keys]);
    setOpen(k);
  };
  const remove = (i: number) => {
    const name = section.itemLabel(items[i]);
    if (!window.confirm(`Delete “${name}”? (It disappears from the site after you save.)`)) return;
    commit(items.filter((_, j) => j !== i), keys.filter((_, j) => j !== i));
  };
  const move = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const it = [...items], ks = [...keys];
    [it[i], it[j]] = [it[j], it[i]];
    [ks[i], ks[j]] = [ks[j], ks[i]];
    commit(it, ks);
  };

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={add}
        className="w-full rounded-xl border border-dashed border-brand/50 bg-brand/5 py-3 text-sm font-medium text-brand transition hover:bg-brand/10"
      >
        + Add {section.label.toLowerCase().replace(/s$/, "")}
      </button>

      {items.map((item, i) => {
        const k = keys[i] ?? `i${i}`;
        const isOpen = open === k;
        const thumb = section.itemThumb?.(item);
        return (
          <div key={k} className={`overflow-hidden rounded-xl border bg-card/60 transition ${isOpen ? "border-brand/50" : "border-line"}`}>
            <div className="flex items-center gap-3 p-3">
              <button type="button" onClick={() => setOpen(isOpen ? null : k)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
                {section.itemThumb && (
                  <span className="h-12 w-16 shrink-0 overflow-hidden rounded-md bg-ink">
                    {/* eslint-disable-next-line @next/next/no-img-element -- admin preview */}
                    {thumb && <img src={thumb} alt="" className="h-full w-full object-cover" />}
                  </span>
                )}
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium">{section.itemLabel(item)}</span>
                  {section.itemSub?.(item) && <span className="block truncate text-xs text-muted">{section.itemSub(item)}</span>}
                </span>
              </button>
              <div className="flex shrink-0 items-center gap-1 text-muted">
                <IconBtn label="Move up" disabled={i === 0} onClick={() => move(i, -1)}>↑</IconBtn>
                <IconBtn label="Move down" disabled={i === items.length - 1} onClick={() => move(i, 1)}>↓</IconBtn>
                <IconBtn label="Delete" danger onClick={() => remove(i)}>🗑</IconBtn>
                <IconBtn label={isOpen ? "Close" : "Edit"} onClick={() => setOpen(isOpen ? null : k)}>{isOpen ? "▴" : "✎"}</IconBtn>
              </div>
            </div>
            {isOpen && (
              <div className="grid gap-5 border-t border-line p-5 sm:grid-cols-2">
                {section.fields.map((f) => (
                  <FieldInput
                    key={f.key}
                    field={f}
                    folder={section.folder}
                    value={item[f.key]}
                    onChange={(v) => onChange(items.map((it, j) => (j === i ? { ...it, [f.key]: v } : it)))}
                  />
                ))}
              </div>
            )}
          </div>
        );
      })}
      {items.length === 0 && <p className="py-8 text-center text-sm text-muted">Nothing here yet.</p>}
    </div>
  );
}

function IconBtn({
  children,
  label,
  onClick,
  disabled,
  danger,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={`grid h-8 w-8 place-items-center rounded-md text-sm transition hover:bg-ink disabled:opacity-25 ${danger ? "hover:text-red-400" : "hover:text-white"}`}
    >
      {children}
    </button>
  );
}
