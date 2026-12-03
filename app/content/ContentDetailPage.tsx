import { Suspense } from "react";
import ContentDetailClient from "@/components/ContentDetailClient";

export default function ContentDetailPage() {
  return <Suspense fallback={<main className="container directory-page"><p>در حال آماده‌سازی محتوا…</p></main>}><ContentDetailClient /></Suspense>;
}
