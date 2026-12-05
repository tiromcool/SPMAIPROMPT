"use client";

import { useEffect, useState } from "react";
import type { CatalogItem } from "@/lib/catalog";
import { getSupabaseClient, type ContentKind, type ContentRecord } from "@/lib/supabase";
import { sitePath } from "@/lib/sitePath";
import { NewsCard, PromptCard, ToolCard } from "@/components/Cards";

const accents = ["#8b5cf6", "#06b6d4", "#10b981", "#f97316", "#ec4899"];
const contentKinds = new Set<ContentKind>(["prompts", "tools", "agents", "news", "discoveries", "articles"]);

function titleKey(title: string) {
  return title
    .normalize("NFKC")
    .replace(/[\u200c\u200e\u200f]/g, "")
    .replace(/[\u064b-\u065f\u0670]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ی")
    .replace(/^(پرامپت|ابزار|ایجنت|مقاله|خبر|کشف)\s+/, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

export default function ContentCollection({ section, fallbackItems }: { section: string; fallbackItems: CatalogItem[] }) {
  const client = getSupabaseClient();
  const [items, setItems] = useState<ContentRecord[]>([]);
  const [loading, setLoading] = useState(Boolean(client));
  const [error, setError] = useState("");

  useEffect(() => {
    if (!client || !contentKinds.has(section as ContentKind)) {
      setLoading(false);
      return;
    }
    let active = true;
    client.from("content_items").select("*").eq("type", section).eq("status", "published").order("published_at", { ascending: false })
      .then(({ data, error: queryError }) => {
        if (!active) return;
        if (queryError) setError(`محتوای پایگاه داده بارگذاری نشد: ${queryError.message}`);
        else setItems((data ?? []) as ContentRecord[]);
        setLoading(false);
      });
    return () => { active = false; };
  }, [client, section]);

  if (!client || (!loading && items.length === 0)) {
    return (
      <>
        {error && <p className="form-message" role="alert">{error} نمونه‌های نمایشی پایین صفحه هستند.</p>}
        <FallbackItems section={section} items={fallbackItems} />
      </>
    );
  }
  if (loading) return <p className="empty-state" aria-live="polite">در حال بارگذاری محتوا…</p>;

  const remainingFallback = fallbackItems.filter((fallback) => {
    const key = titleKey(fallback.title);
    return !items.some((item) => {
      const itemKey = titleKey(item.title);
      return itemKey === key || itemKey.includes(key) || key.includes(itemKey);
    });
  });

  return (
    <>
      <div className={section === "tools" ? "card-grid tool-grid" : section === "news" ? "card-grid news-grid" : section === "prompts" ? "card-grid prompt-grid" : "catalog-list"}>
        {items.map((item, index) => {
          const href = sitePath(`/content/?type=${item.type}&slug=${encodeURIComponent(item.slug)}`);
          if (item.type === "tools") return <ToolCard key={item.id} title={item.title} category={item.category} type="منتشرشده" accent={accents[index % accents.length]} slug={item.slug} href={href} image={item.cover_image} />;
          if (item.type === "news") return <NewsCard key={item.id} title={item.title} summary={item.summary} category={item.category} date={item.published_at ? new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium" }).format(new Date(item.published_at)) : ""} accent={accents[index % accents.length]} slug={item.slug} href={href} image={item.cover_image} />;
          if (item.type === "prompts") return <PromptCard key={item.id} title={item.title} category={item.category} models={item.tags.slice(0, 3)} views="—" copies="—" accent={accents[index % accents.length]} slug={item.slug} image={item.cover_image} />;
          return <article className="catalog-row" key={item.id}>{item.cover_image && <img className="catalog-thumb" src={item.cover_image} alt="" loading="lazy" />}<div className="catalog-row-body"><span className="catalog-category">{item.category || "مطلب"}</span><h2>{item.title}</h2><p>{item.summary}</p></div><a className="btn btn-secondary" href={href}>مشاهدهٔ جزئیات</a></article>;
        })}
        {error && <p className="form-message" role="alert">{error}</p>}
      </div>
      {remainingFallback.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <FallbackItems section={section} items={remainingFallback} />
        </div>
      )}
    </>
  );
}

function FallbackItems({ section, items }: { section: string; items: CatalogItem[] }) {
  if (items.length === 0) return <p className="empty-state">هنوز محتوای منتشرشده‌ای در این بخش نیست.</p>;
  if (section === "prompts") {
    return (
      <div className="card-grid prompt-grid">
        {items.map((item, index) => <PromptCard key={item.slug} title={item.title} category={item.category} models={["ChatGPT", "Claude"]} views="—" copies="—" accent={accents[index % accents.length]} />)}
      </div>
    );
  }
  if (section === "news") {
    return (
      <div className="card-grid news-grid">
        {items.map((item, index) => (
          <NewsCard key={item.slug} title={item.title} summary={item.summary} category={item.category} date={item.date ?? "—"} accent={accents[index % accents.length]} slug={item.slug} image={item.image ? sitePath(item.image) : null} />
        ))}
      </div>
    );
  }
  return (
    <div className="catalog-list">
      {items.map((item) => (
        <article className="catalog-row" key={item.slug}>
          <div><span className="catalog-category">{item.category}</span><h2>{item.title}</h2><p>{item.summary}</p></div>
          <a className="btn btn-secondary" href={sitePath(`/${section}/${item.slug}/`)}>مشاهدهٔ جزئیات</a>
        </article>
      ))}
    </div>
  );
}
