"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { catalog } from "@/lib/catalog";
import { sitePath } from "@/lib/sitePath";
import { getSupabaseClient, type ContentRecord } from "@/lib/supabase";

export default function SearchResults() {
  const searchParams = useSearchParams();
  const query = (searchParams.get("q") ?? "").trim();
  const client = getSupabaseClient();
  const [publishedItems, setPublishedItems] = useState<ContentRecord[]>([]);
  const [databaseError, setDatabaseError] = useState("");
  const [searching, setSearching] = useState(false);
  const sampleMatches = Object.entries(catalog).flatMap(([section, entries]) =>
    entries
      .filter((entry) => query && `${entry.title} ${entry.summary} ${entry.category}`.toLocaleLowerCase("fa").includes(query.toLocaleLowerCase("fa")))
      .map((entry) => ({ ...entry, section })),
  );
  useEffect(() => {
    if (!client || !query) {
      setPublishedItems([]);
      setSearching(false);
      return;
    }
    let active = true;
    setSearching(true);
    client.from("content_items").select("id,type,slug,title,summary,category,body,status,featured,tags,published_at,created_at")
      .eq("status", "published").limit(1000)
      .then(({ data, error }) => {
        if (!active) return;
        if (error) setDatabaseError(`جستجوی محتوای منتشرشده انجام نشد: ${error.message}`);
        else {
          setDatabaseError("");
          const normalizedQuery = query.toLocaleLowerCase("fa");
          setPublishedItems(((data ?? []) as ContentRecord[]).filter((item) =>
            `${item.title} ${item.summary} ${item.category} ${item.tags.join(" ")}`.toLocaleLowerCase("fa").includes(normalizedQuery),
          ));
        }
        setSearching(false);
      });
    return () => { active = false; };
  }, [client, query]);
  const matches = [
    ...publishedItems.map((item) => ({ ...item, section: item.type, isLive: true })),
    ...sampleMatches.map((item) => ({ ...item, isLive: false })),
  ];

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
          {databaseError && <p className="form-message" role="alert">{databaseError}</p>}
          {searching && <p className="empty-state" aria-live="polite">در حال جستجو در محتوای منتشرشده…</p>}
          {matches.map((item) => (
            <article className="catalog-row" key={`${item.section}-${item.slug}`}>
              <div><span className="catalog-category">{item.category}</span><h2>{item.title}</h2><p>{item.summary}</p></div>
              <a className="btn btn-secondary" href={sitePath(item.isLive ? `/content/?type=${item.section}&slug=${encodeURIComponent(item.slug)}` : `/${item.section}/${item.slug}/`)}>مشاهدهٔ جزئیات</a>
            </article>
          ))}
          {query && matches.length === 0 && !searching && <p className="empty-state">نتیجه‌ای برای این عبارت پیدا نشد؛ با واژهٔ دیگری جستجو کنید.</p>}
        </div>
      </main>
      <Footer />
    </>
  );
}
