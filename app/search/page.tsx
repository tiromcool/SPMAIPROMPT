import { Suspense } from "react";
import SearchResults from "./SearchResults";

export default function SearchPage() {
  return <Suspense fallback={<main className="container directory-page"><p>در حال آماده‌سازی جستجو…</p></main>}><SearchResults /></Suspense>;
}
