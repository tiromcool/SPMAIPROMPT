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
  { title: "کره جنوبی سرویس رایگان هوش مصنوعی «AI for All» را رونمایی کرد", summary: "کره جنوبی سه سرویس دولتی هوش مصنوعی را با همکاری SK Telecom، KT و کاکائو معرفی کرد که از سه‌شنبه بدون نصب اپلیکیشن و فقط با تماس تلفنی، پیامک، کاکائوتاک و تلویزیون در دسترس است.", date: "۲۳ آذر ۱۴۰۵", category: "هوش مصنوعی", accent: "#f97316", slug: "news-korea-ai-for-all-20261214-1000", image: "/news/news-korea-ai-for-all-20261214-1000.svg" },
  { title: "رئیس مایکروسافت: بی‌اعتمادی به هوش مصنوعی نوآوری را تهدید می‌کند", summary: "برد اسمیت، رئیس مایکروسافت، در مصاحبه با فاکس نیوز گفت بدون اعتماد عمومی نمی‌توان از مزایای هوش مصنوعی گفت و از کنگره خواست قوانین ایمنی فدرال را سریع‌تر تصویب کند.", date: "۲۳ آذر ۱۴۰۵", category: "سیاست و مقررات", accent: "#06b6d4", slug: "news-microsoft-ai-trust-20261214-1000", image: "/news/news-microsoft-ai-trust-20261214-1000.svg" },
  { title: "سامسونگ به سرمایه‌گذاری ۲۲۷ میلیون دلاری در Rebellions فکر می‌کند", summary: "سامسونگ الکترونیکس در حال بررسی سرمایه‌گذاری ۳۰۰ میلیارد وونی، معادل ۲۲۷ میلیون دلار، در Rebellions است؛ معامله‌ای که ارزش این استارتاپ کره‌ای را حدود ۳.۸ میلیارد دلار برآورد می‌کند.", date: "۲۳ آذر ۱۴۰۵", category: "سرمایه‌گذاری", accent: "#ef4444", slug: "news-samsung-rebellions-20261214-1000", image: "/news/news-samsung-rebellions-20261214-1000.svg" },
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
