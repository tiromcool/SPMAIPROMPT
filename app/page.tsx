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
  { title: "مدل GPT-6.3 Astra با استدلال پیوسته ۲۴ ساعته معرفی شد", summary: "OpenAI مدل پرچم‌دار تازه خود را با نام GPT-6.3 Astra منتشر کرد؛ نسخه‌ای بسته‌وزن برای کدنویسی و کارهای حرفه‌ای که با همان قیمت قبلی عرضه می‌شود و حالت تازه‌ای برای کار طولانی روی یک مسئله دارد.", date: "۲۲ آذر ۱۴۰۵", category: "هوش مصنوعی", accent: "#f97316", slug: "news-gpt-63-astra-20261213-1930", image: "/news/news-gpt-63-astra-20261213-1930.svg" },
  { title: "گزارش وال‌استریت ژورنال: رشد درآمد OpenAI به‌شدت کند شد", summary: "بر اساس گزارش وال‌استریت ژورنال، OpenAI در ماه نوامبر بیشتر اهداف درآمدی خود را از دست داد و رشد فروشش نسبت به تابستان به‌شدت کم شده است.", date: "۲۲ آذر ۱۴۰۵", category: "کسب‌وکار هوش مصنوعی", accent: "#06b6d4", slug: "news-openai-revenue-slowdown-20261213-1930", image: "/news/news-openai-revenue-slowdown-20261213-1930.svg" },
  { title: "کلادفلر نسل دوم مدل تصمیم‌گیری متن‌باز Clef 2 را عرضه کرد", summary: "کلادفلر نسخه دوم مدل تصمیم‌گیری خود را با وزن‌های باز و مجوز آپاچی ۲.۰ منتشر کرد؛ مدلی که به‌جای تولید متن، احتمال هر گزینه را برمی‌گرداند و برای کد و ایجنت‌ها ساخته شده است.", date: "۲۲ آذر ۱۴۰۵", category: "مدل‌های هوش مصنوعی", accent: "#ef4444", slug: "news-cloudflare-clef-2-20261213-1930", image: "/news/news-cloudflare-clef-2-20261213-1930.svg" },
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
