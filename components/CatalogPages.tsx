import Header from "@/components/Header";
import Footer from "@/components/Footer";
import type { CatalogItem } from "@/lib/catalog";
import { sitePath } from "@/lib/sitePath";
import { absoluteUrl, SITE_NAME } from "@/lib/seo";
import ContentCollection from "@/components/ContentCollection";
import RichText from "@/components/RichText";

export function DirectoryPage({ title, description, section, items }: { title: string; description: string; section: string; items: CatalogItem[] }) {
  return (
    <>
      <Header />
      <main className="container directory-page">
        <div className="directory-hero">
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        <ContentCollection section={section} fallbackItems={items} />
      </main>
      <Footer />
    </>
  );
}

export function DetailPage({ section, item }: { section: string; item: CatalogItem }) {
  const pageUrl = absoluteUrl(`/${section}/${item.slug}/`);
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
        <nav className="breadcrumbs"><a href={sitePath("/")}>خانه</a><span>/</span><a href={sitePath(`/${section}/`)}>{section}</a><span>/</span><span>{item.title}</span></nav>
        <article className="catalog-detail">
          <span className="catalog-category">{item.category}</span>
          <h1>{item.title}</h1>
          <p className="catalog-summary">{item.summary}</p>
          {item.image && <img className="detail-cover cover-img" src={sitePath(item.image)} alt={item.title} />}
          <div className="catalog-body"><RichText blocks={item.details} /></div>
          <a className="btn btn-secondary" href={sitePath(`/${section}/`)}>بازگشت به فهرست</a>
        </article>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Footer />
    </>
  );
}

export function InfoPage({ title, body }: { title: string; body: string }) {
  return (
    <>
      <Header />
      <main className="container prompt-page">
        <article className="catalog-detail">
          <h1>{title}</h1>
          <p className="catalog-summary">{body}</p>
          <a className="btn btn-secondary" href={sitePath("/")}>بازگشت به صفحهٔ اصلی</a>
        </article>
      </main>
      <Footer />
    </>
  );
}
