import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "پرامپت‌ورس | هاب هوش مصنوعی فارسی",
  description: "پرامپت‌های حرفه‌ای، ابزارها، ایجنت‌ها و آخرین اخبار هوش مصنوعی",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
