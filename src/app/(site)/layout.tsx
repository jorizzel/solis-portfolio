import CursorRing from "@/components/CursorRing";
import IntroLoader from "@/components/IntroLoader";
import { getContent } from "@/lib/content";

/** Layout for the public portfolio (the /admin page doesn't use it). */
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await getContent();
  return (
    <>
      <IntroLoader name={`${profile.firstName} ${profile.lastName}`} role={profile.role} />
      {children}
      <CursorRing />
    </>
  );
}
