import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { getContent } from "@/lib/content";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export async function generateMetadata(): Promise<Metadata> {
  const { profile } = await getContent();
  return {
    title: `${profile.firstName} ${profile.lastName} — ${profile.role}`,
    description: profile.tagline,
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} antialiased`}>
      <body className="page-glow min-h-screen">{children}</body>
    </html>
  );
}
