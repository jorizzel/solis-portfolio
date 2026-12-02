"use server";

import { createServerClient } from "@supabase/ssr";
import { updateTag } from "next/cache";
import { cookies } from "next/headers";
import { CONTENT_TAG } from "@/lib/content";

/**
 * Called by the admin page right after it saves to Supabase.
 * Expires the cached site content so visitors see the change on their next page load.
 * Only works for a signed-in user (the database itself only accepts writes from the admin email).
 */
export async function refreshSite(): Promise<{ ok: boolean; error?: string }> {
  const store = await cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      // fail fast on a bad connection instead of hanging for 10+ seconds
      global: { fetch: (input, init) => fetch(input, { ...init, signal: AbortSignal.timeout(4000) }) },
      cookies: {
        getAll: () => store.getAll(),
        setAll: () => {}, // read-only here; the browser keeps the session fresh
      },
    },
  );
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  // If Supabase couldn't be reached we can't tell — refreshing the cache is harmless
  // (it only re-reads public content), so only refuse a definite "not signed in".
  const unreachable = error?.name === "AuthRetryableFetchError";
  if (!user && !unreachable) return { ok: false, error: "Not signed in." };

  updateTag(CONTENT_TAG);
  return { ok: true };
}
