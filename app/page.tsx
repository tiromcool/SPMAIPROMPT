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
  { title: "آلفافولد کینوم؛ پیش‌بینی ۱۵۴ میلیون برهم‌کنش کیناز در سلول", summary: "گوگل دیپ‌مایند مدل تازه‌ای به نام آلفافولد کینوم منتشر کرد که با تکیه بر ساختار سه‌بعدی پروتئین‌ها پیش‌بینی می‌کند کدام کیناز به یک جایگاه مشخص در پروتئین فسفات می‌چسباند. این مدل ۱۵۴ میلیون پیش‌بینی را در پایگاه آلفافولد برای شش گونه زیستی در دسترس گذاشته است.", date: "۲۱ آذر ۱۴۰۵", category: "هوش مصنوعی", accent: "#f97316", slug: "news-alphafold-kinome-20261213-1600", image: "/news/news-alphafold-kinome-20261213-1600.svg" },
  { title: "نانو بنانا ۳؛ ویرایش تصویر دقیق گوگل برای تیم‌های خلاق", summary: "گوگل مدل تصویری نانو بنانا ۳ را با تمرکز بر ویرایش دقیق به‌جای تولید تصویر از صفر عرضه کرده است. تجربه کاربری نشان می‌دهد جابه‌جایی اشیا، تنظیم نور و جدا کردن لایه‌ها حالا ساده‌تر شده، اما نتیجه هنوز به کیفیت پرامپت و صبر کاربر بستگی دارد.", date: "۲۱ آذر ۱۴۰۵", category: "هوش مصنوعی", accent: "#06b6d4", slug: "news-nano-banana-3-20261213-1600", image: "/news/news-nano-banana-3-20261213-1600.svg" },
  { title: "بازی‌های رترو، ایجنت‌های حمله سایبری را از مأموریت منحرف کردند", summary: "پژوهشگران امنیتی شرکت Tracebit در آزمایشی نشان دادند گذاشتن بازی‌های قدیمی در مسیر ایجنت‌های هوش مصنوعی، آن‌ها را ساعت‌ها سرگرم می‌کند. این ترفند زمان واکنش مدافعان را زیاد و نرخ موفقیت حمله را حدود ۲۱ درصد کم کرد.", date: "۲۱ آذر ۱۴۰۵", category: "امنیت هوش مصنوعی", accent: "#ef4444", slug: "news-ai-hacking-retro-games-20261213-1600", image: "/news/news-ai-hacking-retro-games-20261213-1600.svg" },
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
