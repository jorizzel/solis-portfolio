import LivePage from "@/components/LivePage";
import { getContent } from "@/lib/content";

export default async function Home() {
  return <LivePage initial={await getContent()} />;
}
