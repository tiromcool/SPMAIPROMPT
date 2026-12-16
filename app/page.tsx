import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeaturedSlider from "@/components/FeaturedSlider";
import YouTubeShowcase from "@/components/YouTubeShowcase";
import { PromptCard, ToolCard, NewsCard, SectionHeader } from "@/components/Cards";
import Footer from "@/components/Footer";
import { sitePath } from "@/lib/sitePath";
import { getYouTubeVideos } from "@/lib/youtube";

const prompts = [
  { title: "تحلیل هوشمند بازار هدف", category: "مارکتینگ", models: ["ChatGPT", "Claude"], views: "۱۲ هزار", copies: "۳۴۰", accent: "#8b5cf6", icon: "target" },
  { title: "تبدیل ایده به نقشه راه محصول", category: "بیزنس", models: ["Gemini", "ChatGPT"], views: "۹.۸ هزار", copies: "۲۸۱", accent: "#f59e0b", icon: "product" },
  { title: "برنامه‌ریزی کمپین شبکه‌های اجتماعی", category: "خلاقیت", models: ["Claude", "Copilot"], views: "۸.۲ هزار", copies: "۲۲۴", accent: "#ec4899", icon: "social" },
];

const tools = [
  { title: "Midjourney", category: "تولید تصویر", type: "اشتراکی", accent: "#ec4899", slug: "midjourney" },
  { title: "Cursor", category: "هوش مصنوعی برنامه‌نویسی", type: "فریمیوم", accent: "#10b981", slug: "cursor" },
  { title: "Perplexity", category: "جستجو و پژوهش", type: "رایگان", accent: "#06b6d4", slug: "perplexity" },
];

const news = [
  { title: "لی‌ریا ۴ گوگل موسیقی را بخش‌به‌بخش قابل ویرایش کرد", summary: "گوگل دیپ‌مایند مدل موسیقی لی‌ریا ۴ را معرفی کرد که پیش از ساخت صدا، نقشهٔ زمان‌بندی‌شدهٔ آهنگ را می‌سازد و ویرایش یک بخش یا یک ساز را ممکن می‌کند.", date: "۲۵ آذر ۱۴۰۵", category: "هوش مصنوعی", accent: "#f97316", slug: "news-lyria-4-music-editing-20261216-1900", image: "/news/news-lyria-4-music-editing-20261216-1900.svg" },
  { title: "آنتروپیک یک مرکز داده در سیدنی را ۱۵ ساله اجاره کرد", summary: "آنتروپیک با اجارهٔ ۱۵ سالهٔ یک مرکز داده در سیدنی، تنها مستأجر ساختمانی شد که ساختش حدود ۱٫۱ میلیارد دلار استرالیا برآورد می‌شود.", date: "۲۵ آذر ۱۴۰۵", category: "هوش مصنوعی", accent: "#06b6d4", slug: "news-anthropic-sydney-datacenter-20261216-1900", image: "/news/news-anthropic-sydney-datacenter-20261216-1900.svg" },
  { title: "کوین‌فلو ۴۲ میلیون دلار برای پرداخت خرید ایجنت‌ها گرفت", summary: "استارتاپ کوین‌فلو ۴۲ میلیون دلار جذب کرد تا پرداخت به فروشندگان را هم‌سرعت خرید ایجنت‌های هوش مصنوعی کند؛ دوری که HSG رهبری آن را بر عهده داشت.", date: "۲۵ آذر ۱۴۰۵", category: "استارتاپ", accent: "#ef4444", slug: "news-coinflow-42m-agent-payments-20261216-1900", image: "/news/news-coinflow-42m-agent-payments-20261216-1900.svg" },
];

export default async function Home() {
  const youtubeVideos = await getYouTubeVideos(8);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <div className="container">
          <FeaturedSlider />

          <YouTubeShowcase videos={youtubeVideos} />

          <section className="section">
            <SectionHeader eyebrow="پرامپت‌های منتخب" title="پرکاربردترین پرامپت‌ها" link={sitePath("/prompts/")} />
            <div className="card-grid prompt-grid">
              {prompts.map((item) => <PromptCard key={item.title} {...item} />)}
            </div>
          </section>

          <section className="section">
            <SectionHeader eyebrow="اخبار هوش مصنوعی" title="تازه‌های AI" link={sitePath("/news/")} />
            <div className="card-grid news-grid">
              {news.map((item) => <NewsCard key={item.title} {...item} />)}
            </div>
          </section>

          <section className="section">
            <SectionHeader eyebrow="دایرکتوری ابزارها" title="ابزارهای برتر هوش مصنوعی" link={sitePath("/tools/")} />
            <div className="card-grid tool-grid">
              {tools.map((item) => <ToolCard key={item.title} {...item} />)}
            </div>
          </section>

          <section className="cta-glass">
            <div>
              <span className="eyebrow">عضویت رایگان</span>
              <h2>پرامپت‌های حرفه‌ای را ذخیره و سازمان‌دهی کنید</h2>
              <p>مجموعه شخصی، نشانک‌ها و تاریخچه‌ جستجوهای خود را بسازید.</p>
            </div>
            <a className="btn btn-primary" href={sitePath("/signup/")}>ساخت حساب کاربری</a>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
