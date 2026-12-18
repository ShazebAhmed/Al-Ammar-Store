import { createClient as createSupabaseClient } from "@supabase/supabase-js";
// Server reads only (catalogue, settings, sitemap). The browser's client is in
// supabase-browser.js.
export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createSupabaseClient(url, key, {
    // Only store settings may be shared across requests. Products and search
    // must reflect committed changes on the next read.
    global: {
      fetch: (input, init) =>
        fetch(input, {
          ...init,
          ...(String(input).includes("/rest/v1/store_settings?")
            ? { next: { revalidate: 60 } }
            : { cache: "no-store" }),
        }),
    },
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}
