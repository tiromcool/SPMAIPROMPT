import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { PromptCard, SectionHeader } from "@/components/Cards";
import { sitePath } from "@/lib/sitePath";

const prompts = [
  { title: "تحلیل هوشمند بازار هدف", category: "مارکتینگ", models: ["ChatGPT", "Claude"], views: "۱۲ هزار", copies: "۳۴۰", accent: "#8b5cf6" },
  { title: "تبدیل ایده به نقشه راه محصول", category: "بیزنس", models: ["Gemini", "ChatGPT"], views: "۹.۸ هزار", copies: "۲۸۱", accent: "#f59e0b" },
  { title: "برنامه‌ریزی کمپین شبکه‌های اجتماعی", category: "خلاقیت", models: ["Claude", "Copilot"], views: "۸.۲ هزار", copies: "۲۲۴", accent: "#ec4899" },
  { title: "مراجعه و بازبینی کد امن", category: "برنامه‌نویسی", models: ["Cursor", "Copilot"], views: "۷.۴ هزار", copies: "۱۹۸", accent: "#10b981" },
  { title: "تحقیق پیشرفته و مقایسه منابع", category: "پژوهش", models: ["Perplexity", "Gemini"], views: "۶.۹ هزار", copies: "۱۵۶", accent: "#06b6d4" },
  { title: "ساخت سناریو تولید ویدیو", category: "ویدیو", models: ["Sora", "Veo"], views: "۵.۳ هزار", copies: "۱۴۳", accent: "#ef4444" },
];

export default function PromptsPage() {
  return (
    <>
      <Header />
      <main className="container directory-page">
        <div className="directory-hero">
          <span className="eyebrow">کتابخانه پرامپت</span>
          <h1>پیدا کردن پرامپت مناسب، سریع‌تر از همیشه</h1>
          <form action={sitePath("/search/")} className="directory-search"><input name="q" placeholder="جستجو در پرامپت‌ها..." /><button>جستجو</button></form>
        </div>
        <div className="filters">
          <button className="active">همه</button><button>نوشتن</button><button>برنامه‌نویسی</button><button>مارکتینگ</button><button>تصویر</button><button>ویدیو</button>
        </div>
        <SectionHeader eyebrow="کتابخانه" title="همه پرامپت‌ها" link={sitePath("/prompts/")} />
        <div className="card-grid prompt-grid">{prompts.map((item) => <PromptCard key={item.title} {...item} />)}</div>
      </main>
      <Footer />
    </>
  );
}
