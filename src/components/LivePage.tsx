"use client";

import { useEffect, useState } from "react";
import Achievements from "@/components/Achievements";
import BookCall from "@/components/BookCall";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Journey from "@/components/Journey";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import StatsBar from "@/components/StatsBar";
import ScrollFX from "@/components/ScrollFX";
import TechStrip from "@/components/TechStrip";
import { withDefaults, type SiteContent } from "@/data/portfolio";

const ATTEMPTS = 4;

/**
 * The whole portfolio page. It starts with the content the server had (fast, good for SEO),
 * then the visitor's browser checks Supabase for the latest saved content and swaps it in.
 * So an edit made in /admin shows on the next page load even if the server couldn't refresh.
 */
export default function LivePage({ initial }: { initial: SiteContent }) {
  const [c, setC] = useState(initial);

  useEffect(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    if (!url || !key) return;
    let cancelled = false;
    (async () => {
      for (let i = 0; i < ATTEMPTS && !cancelled; i++) {
        try {
          const res = await fetch(`${url}/rest/v1/site_content?id=eq.main&select=data`, {
            headers: { apikey: key },
            cache: "no-store",
            signal: AbortSignal.timeout(12000),
          });
          if (!res.ok) return;
          const rows = (await res.json()) as { data?: Partial<SiteContent> }[];
          if (cancelled || !rows[0]?.data) return;
          const latest = withDefaults(rows[0].data);
          setC((old) => (JSON.stringify(old) === JSON.stringify(latest) ? old : latest));
          return;
        } catch {
          // network hiccup — try again
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <Navbar c={c} />
      <main>
        <Hero c={c} />
        <StatsBar c={c} />
        <TechStrip c={c} />
        <Services c={c} />
        <Projects c={c} />
        <Journey c={c} />
        <Achievements c={c} />
        <Certifications c={c} />
        <BookCall c={c} />
        <Contact c={c} />
      </main>
      <Footer c={c} />
      {/* last, so it runs after the whole page has hydrated */}
      <ScrollFX />
    </>
  );
}
