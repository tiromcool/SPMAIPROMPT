import type { Metadata } from "next";
import "./globals.css";
import { absoluteUrl, SITE_DESCRIPTION, SITE_TITLE } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(absoluteUrl("/")),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: { canonical: absoluteUrl("/") },
  keywords: ["هوش مصنوعی", "پرامپت فارسی", "ابزارهای AI", "ایجنت هوش مصنوعی", "اخبار هوش مصنوعی", "پرامپت‌ورس"],
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: absoluteUrl("/"),
    siteName: "پرامپت‌ورس",
    locale: "fa_IR",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
