import type { Metadata } from "next";
import AdminApp from "@/components/admin/AdminApp";
import { defaultContent } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Portfolio admin",
  robots: { index: false, follow: false },
};

/** /admin — sign in and edit everything on the website. */
export default function AdminPage() {
  return <AdminApp defaults={defaultContent} />;
}
