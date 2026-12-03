import { notFound } from "next/navigation";
import { catalog, infoCopy, sectionCopy } from "@/lib/catalog";
import { DirectoryPage, InfoPage } from "@/components/CatalogPages";
import { PromptCard, SectionHeader } from "@/components/Cards";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { sitePath } from "@/lib/sitePath";

type Props = { params: Promise<{ section: string }> };

const staticSections = ["tools", "agents", "news", "discoveries", "articles", "about", "contact", "privacy", "terms", "login", "signup"];

export const dynamicParams = false;

export function generateStaticParams() {
  return staticSections.map((section) => ({ section }));
}

export default async function SectionRoute({ params }: Props) {
  const { section } = await params;
  if (section === "login" || section === "signup") {
    return <InfoPage title={section === "login" ? "ورود به حساب کاربری" : "ساخت حساب کاربری"} body="ورود و ثبت‌نام در نسخهٔ فعلی فعال نیست؛ برای راه‌اندازی امن آن، اتصال سرویس احراز هویت و تنظیمات مالک سایت لازم است. هیچ فرم غیرفعال یا ثبت‌نام نمایشی ارائه نمی‌شود." />;
  }
  if (section === "about" || section === "contact" || section === "privacy" || section === "terms") {
    const copy = infoCopy[section];
    return <InfoPage {...copy} />;
  }
  if (section === "prompts") {
    return (
      <>
        <Header />
        <main className="container directory-page">
          <div className="directory-hero"><h1>کتابخانهٔ پرامپت</h1><p>پرامپت‌های منتخب فارسی برای کاربردهای مختلف هوش مصنوعی.</p>
            <form action={sitePath("/search/")} className="directory-search"><input name="q" placeholder="جستجو در پرامپت‌ها..." /><button>جستجو</button></form>
          </div>
          <SectionHeader eyebrow="کتابخانه" title="پرامپت‌های منتخب" link={sitePath("/prompts/")} />
          <div className="card-grid prompt-grid">{[
            { title: "تحلیل هوشمند بازار هدف", category: "مارکتینگ", models: ["ChatGPT", "Claude"], views: "۱۲ هزار", copies: "۳۴۰", accent: "#8b5cf6" },
            { title: "تبدیل ایده به نقشه راه محصول", category: "بیزنس", models: ["Gemini", "ChatGPT"], views: "۹.۸ هزار", copies: "۲۸۱", accent: "#f59e0b" },
            { title: "برنامه‌ریزی کمپین شبکه‌های اجتماعی", category: "خلاقیت", models: ["Claude", "Copilot"], views: "۸.۲ هزار", copies: "۲۲۴", accent: "#ec4899" },
          ].map((item) => <PromptCard key={item.title} {...item} />)}</div>
        </main>
        <Footer />
      </>
    );
  }
  const copy = sectionCopy[section];
  const items = catalog[section as keyof typeof catalog];
  if (!copy || !items) notFound();
  return <DirectoryPage title={copy.title} description={copy.description} section={section} items={items} />;
}
