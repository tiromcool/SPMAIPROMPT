import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PromptActions from "@/components/PromptActions";
import RichText from "@/components/RichText";
import { sitePath } from "@/lib/sitePath";
import { prompts } from "@/lib/prompts";
import { absoluteUrl, SITE_NAME } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return prompts.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = prompts.find((entry) => entry.slug === slug);
  if (!item) return {};
  const title = `${item.title} | ${SITE_NAME}`;
  const description = item.meta ?? item.summary;
  const url = absoluteUrl(`/prompts/${slug}/`);
  return {
    title,
    description,
    keywords: item.keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      locale: "fa_IR",
      images: item.image ? [{ url: absoluteUrl(item.image), alt: item.title }] : undefined,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function PromptDetail({ params }: Props) {
  const { slug } = await params;
  const item = prompts.find((entry) => entry.slug === slug);
  if (!item) notFound();
  const pageUrl = absoluteUrl(`/prompts/${slug}/`);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: item.title,
    description: item.meta ?? item.summary,
    inLanguage: "fa",
    url: pageUrl,
    image: item.image ? absoluteUrl(item.image) : undefined,
    publisher: { "@type": "Organization", name: SITE_NAME },
  };

  return (
    <>
      <Header />
      <main className="container prompt-page">
        <nav className="breadcrumbs"><a href={sitePath("/")}>خانه</a><span>/</span><a href={sitePath("/prompts/")}>پرامپت‌ها</a><span>/</span><span>{item.title}</span></nav>
        <header className="prompt-header">
          <div><span className="category-badge inline">{item.category}</span><h1>{item.title}</h1><p>{item.summary}</p></div>
          <div className="prompt-meta"><span>سطح: حرفه‌ای</span><span>مدل‌ها: {(item.models ?? ["ChatGPT", "Claude"]).join("، ")}</span></div>
        </header>
        <div className="prompt-layout">
          <article>
            <h2>پرامپت اصلی</h2>
            <PromptActions promptText={item.promptText} title={item.title} />
            <section className="prompt-description">
              <h2>چطور از این پرامپت استفاده کنیم؟</h2>
              {item.details.some((detail) => detail.startsWith("## ")) ? (
                <RichText blocks={item.details} />
              ) : (
                <ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
              )}
            </section>
          </article>
          <aside className="prompt-sidebar">
            <h3>اطلاعات پرامپت</h3>
            <dl><dt>دسته</dt><dd>{item.category}</dd><dt>تاریخ انتشار</dt><dd>{item.date ?? "—"}</dd><dt>مدل‌ها</dt><dd>{(item.models ?? ["ChatGPT", "Claude"]).join("، ")}</dd></dl>
          </aside>
        </div>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Footer />
    </>
  );
}
