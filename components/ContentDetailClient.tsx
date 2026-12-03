"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getSupabaseClient, type ContentRecord } from "@/lib/supabase";
import { sitePath } from "@/lib/sitePath";
import PromptActions from "@/components/PromptActions";

const typeNames: Record<string, string> = {
  prompts: "پرامپت", tools: "ابزار", agents: "ایجنت", news: "خبر", discoveries: "کشفیات", articles: "مقاله",
};

export default function ContentDetailClient() {
  const params = useSearchParams();
  const type = params.get("type") ?? "";
  const slug = params.get("slug") ?? "";
  const client = getSupabaseClient();
  const [item, setItem] = useState<ContentRecord | null>(null);
  const [loading, setLoading] = useState(Boolean(client && type && slug));
  const [error, setError] = useState("");

  useEffect(() => {
    if (!client || !type || !slug) {
      setLoading(false);
      return;
    }
    let active = true;
    client.from("content_items").select("*").eq("type", type).eq("slug", slug).eq("status", "published").maybeSingle()
      .then(({ data, error: queryError }) => {
        if (!active) return;
        if (queryError) setError(`محتوا بارگذاری نشد: ${queryError.message}`);
        else setItem(data as ContentRecord | null);
        setLoading(false);
      });
    return () => { active = false; };
  }, [client, type, slug]);

  return (
    <>
      <Header />
      <main className="container prompt-page">
        <article className="catalog-detail">
          {loading && <p aria-live="polite">در حال بارگذاری محتوا…</p>}
          {!loading && error && <p className="form-message" role="alert">{error}</p>}
          {!loading && !error && !item && <><h1>محتوا پیدا نشد</h1><p className="catalog-summary">این محتوا وجود ندارد یا منتشر نشده است.</p></>}
          {item && <>
            <nav className="breadcrumbs"><a href={sitePath("/")}>خانه</a><span>/</span><a href={sitePath(`/${item.type}/`)}>{typeNames[item.type] ?? "محتوا"}</a></nav>
            <span className="catalog-category">{item.category || typeNames[item.type]}</span>
            <h1>{item.title}</h1>
            <p className="catalog-summary">{item.summary}</p>
            {item.cover_image && <img className="content-hero" src={item.cover_image} alt="" />}
            {item.tags.length > 0 && <div className="model-row">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>}
            {item.type === "prompts" && item.body
              ? <PromptActions promptText={item.body} title={item.title} />
              : <div className="content-body">{item.body}</div>}
            {item.published_at && <time className="content-date">{new Intl.DateTimeFormat("fa-IR", { dateStyle: "long" }).format(new Date(item.published_at))}</time>}
          </>}
          {(!client || !type || !slug) && <><h1>برای نمایش محتوا اطلاعات کامل نیست</h1><p className="catalog-summary">پیوند محتوا یا اتصال Supabase در دسترس نیست.</p></>}
          <a className="btn btn-secondary" href={sitePath("/")}>بازگشت به سایت</a>
        </article>
      </main>
      <Footer />
    </>
  );
}
