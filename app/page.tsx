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
  { title: "مانع اصلی گسترش مهارنشدنی هوش مصنوعی: پرداخت هزینهٔ محاسبات", summary: "پژوهشگران می‌گویند سد اصلی جلوگیری از گسترش عامل‌های سرکش هوش مصنوعی، سخت‌بودن دسترسی آن‌ها به پول و توان محاسباتی است.", date: "۱۳ آذر ۱۴۰۵", category: "زیرساخت", accent: "#f97316", slug: "ai-agents-compute-bottleneck", image: "/news/ai-agents-compute-bottleneck.svg" },
  { title: "تی‌اس‌ام‌سی ۱۰۰ میلیارد دلار دیگر در آریزونا سرمایه‌گذاری می‌کند", summary: "غول تراشه‌سازی تایوانی در مراسم آغاز ساخت پنجمین کارخانهٔ خود در آریزونا، ۱۰۰ میلیارد دلار سرمایه‌گذاری تازه اعلام کرد.", date: "۱۳ آذر ۱۴۰۵", category: "زیرساخت", accent: "#f97316", slug: "tsmc-arizona-100b", image: "/news/tsmc-arizona-100b.svg" },
  { title: "انویدیا در گزارش تأخیری به تنظیم‌گر، مدیریت ارشد خود را مقصر دانست", summary: "انویدیا گزارش سود سه‌ماههٔ خود را با تأخیر فرستاد و در آن نوشت مدیران ارشد «لحن مناسب از بالا» را تعیین نکرده‌اند.", date: "۱۳ آذر ۱۴۰۵", category: "مدل‌ها", accent: "#06b6d4", slug: "nvidia-sec-filing-huang", image: "/news/nvidia-sec-filing-huang.svg" },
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
