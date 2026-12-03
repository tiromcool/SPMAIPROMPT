"use client";

import { useSearchParams } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { catalog } from "@/lib/catalog";
import { sitePath } from "@/lib/sitePath";

export default function SearchResults() {
  const searchParams = useSearchParams();
  const query = (searchParams.get("q") ?? "").trim();
  const matches = Object.entries(catalog).flatMap(([section, entries]) =>
    entries
      .filter((entry) => query && `${entry.title} ${entry.summary} ${entry.category}`.toLocaleLowerCase("fa").includes(query.toLocaleLowerCase("fa")))
      .map((entry) => ({ ...entry, section })),
  );

  return (
    <>
      <Header />
      <main className="container directory-page">
        <div className="directory-hero">
          <h1>جستجو در پرامپت‌ورس</h1>
          <p>{query ? `نتایج برای «${query}»` : "برای شروع جستجو، عبارت موردنظرتان را وارد کنید."}</p>
          <form action={sitePath("/search/")} className="directory-search">
            <input name="q" defaultValue={query} placeholder="عنوان یا موضوع را بنویسید..." />
            <button>جستجو</button>
          </form>
        </div>
        <div className="catalog-list">
          {matches.map((item) => (
            <article className="catalog-row" key={`${item.section}-${item.slug}`}>
              <div><span className="catalog-category">{item.category}</span><h2>{item.title}</h2><p>{item.summary}</p></div>
              <a className="btn btn-secondary" href={sitePath(`/${item.section}/${item.slug}/`)}>مشاهدهٔ جزئیات</a>
            </article>
          ))}
          {query && matches.length === 0 && <p className="empty-state">نتیجه‌ای برای این عبارت پیدا نشد؛ با واژهٔ دیگری جستجو کنید.</p>}
        </div>
      </main>
      <Footer />
    </>
  );
}
