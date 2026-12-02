import { cacheLife, cacheTag } from "next/cache";
import { defaultContent, withDefaults, type SiteContent } from "@/data/portfolio";

/** Cache tag for the site content — the admin "Save" action expires it so the site updates at once. */
export const CONTENT_TAG = "site-content";

const ATTEMPTS = 3;
const TIMEOUT_MS = 4000;

/**
 * All portfolio content, read from Supabase (table `site_content`, row "main").
 * Falls back to data/portfolio.ts if Supabase can't be reached. A fallback is only kept
 * for about a minute, and good content is re-checked every 5 minutes, so the site always
 * catches up by itself even if the refresh after a save was missed.
 */
export async function getContent(): Promise<SiteContent> {
  "use cache";
  cacheTag(CONTENT_TAG);

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (url && key) {
    const read = async () => {
      const res = await fetch(`${url}/rest/v1/site_content?id=eq.main&select=data`, {
        headers: { apikey: key },
        cache: "no-store",
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const rows = (await res.json()) as { data?: Partial<SiteContent> }[];
      if (!rows[0]?.data) throw new Error("nothing saved yet");
      return rows[0].data;
    };
    try {
      // several tries at once; the first to succeed wins (one dropped connection doesn't matter)
      const saved = await Promise.any(Array.from({ length: ATTEMPTS }, read));
      cacheLife({ stale: 300, revalidate: 300, expire: 60 * 60 * 24 * 30 });
      return withDefaults(saved);
    } catch (e) {
      console.warn("[content] Supabase read failed:", e instanceof AggregateError ? e.errors.map(String) : e);
    }
  }

  cacheLife({ stale: 300, revalidate: 60, expire: 3600 });
  return defaultContent;
}
