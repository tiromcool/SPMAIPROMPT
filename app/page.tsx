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
  { title: "«Exa» ۵۰۰ میلیون دلار در دور D جذب کرد؛ ارزشش در هفت ماه سه برابر شد", summary: "موتور جست‌وجوی ساخته‌شده برای ایجنت‌های هوش مصنوعی، به رهبری Menlo Ventures، ۵۰۰ میلیون دلار جذب کرد و ارزشش به ۷ میلیارد دلار رسید.", date: "۱۹ آذر ۱۴۰۵", category: "استارتاپ‌ها", accent: "#f97316", slug: "exa-500m-series-d-7b", image: "/news/exa-500m-series-d-7b.svg" },
  { title: "انویدیا در گزارش ۱۰-Q یازده هشدار ریسک تازه داد؛ از کنترل‌های مالی تا زیان موجودی H200", summary: "گزارش سه‌ماهه تأخیری انویدیا نشان می‌دهد برخی ریسک‌ها از «احتمال» به «مشکل موجود» تغییر کرده‌اند.", date: "۱۹ آذر ۱۴۰۵", category: "هوش مصنوعی", accent: "#06b6d4", slug: "nvidia-10q-risk-warnings", image: "/news/nvidia-10q-risk-warnings.svg" },
  { title: "Mecka دو ماه بعد از دور قبلی، ۱۲۶ میلیون دلار با ارزش ۱٫۴ میلیارد دلار جذب کرد", summary: "شرکت داده آموزش ربات دور C را به رهبری Lightspeed بست و می‌گوید نرخ درآمد سالانه‌اش از ۱۰۰ میلیون دلار گذشته است.", date: "۱۹ آذر ۱۴۰۵", category: "استارتاپ‌ها", accent: "#ef4444", slug: "mecka-126m-series-c", image: "/news/mecka-126m-series-c.svg" },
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
