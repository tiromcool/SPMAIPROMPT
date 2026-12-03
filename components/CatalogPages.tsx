import Header from "@/components/Header";
import Footer from "@/components/Footer";
import type { CatalogItem } from "@/lib/catalog";
import { sitePath } from "@/lib/sitePath";

export function DirectoryPage({ title, description, section, items }: { title: string; description: string; section: string; items: CatalogItem[] }) {
  return (
    <>
      <Header />
      <main className="container directory-page">
        <div className="directory-hero">
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        <div className="catalog-list">
          {items.map((item) => (
            <article className="catalog-row" key={item.slug}>
              <div><span className="catalog-category">{item.category}</span><h2>{item.title}</h2><p>{item.summary}</p></div>
              <a className="btn btn-secondary" href={sitePath(`/${section}/${item.slug}/`)}>مشاهدهٔ جزئیات</a>
            </article>
          ))}
          {items.length === 0 && <p className="empty-state">موردی برای نمایش پیدا نشد. عبارت دیگری جستجو کنید.</p>}
        </div>
      </main>
      <Footer />
    </>
  );
}

export function DetailPage({ section, item }: { section: string; item: CatalogItem }) {
  return (
    <>
      <Header />
      <main className="container prompt-page">
        <nav className="breadcrumbs"><a href={sitePath("/")}>خانه</a><span>/</span><a href={sitePath(`/${section}/`)}>{section}</a><span>/</span><span>{item.title}</span></nav>
        <article className="catalog-detail">
          <span className="catalog-category">{item.category}</span>
          <h1>{item.title}</h1>
          <p className="catalog-summary">{item.summary}</p>
          <h2>دربارهٔ این موضوع</h2>
          <ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
          <a className="btn btn-secondary" href={sitePath(`/${section}/`)}>بازگشت به فهرست</a>
        </article>
      </main>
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
