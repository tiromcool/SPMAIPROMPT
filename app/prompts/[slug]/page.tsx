import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PromptActions from "@/components/PromptActions";
import { sitePath } from "@/lib/sitePath";
import { prompts } from "@/lib/prompts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return prompts.map((item) => ({ slug: item.slug }));
}

export default async function PromptDetail({ params }: Props) {
  const { slug } = await params;
  const item = prompts.find((entry) => entry.slug === slug);
  if (!item) notFound();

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
              <ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            </section>
          </article>
          <aside className="prompt-sidebar">
            <h3>اطلاعات پرامپت</h3>
            <dl><dt>دسته</dt><dd>{item.category}</dd><dt>تاریخ انتشار</dt><dd>{item.date ?? "—"}</dd><dt>مدل‌ها</dt><dd>{(item.models ?? ["ChatGPT", "Claude"]).join("، ")}</dd></dl>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
