import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { PromptCard } from "@/components/Cards";
import { sitePath } from "@/lib/sitePath";
import { prompts } from "@/lib/prompts";
import { absoluteUrl } from "@/lib/seo";

const accents = ["#8b5cf6", "#06b6d4", "#f59e0b", "#ec4899", "#10b981"];

export const metadata = {
  title: "کتابخانهٔ پرامپت‌های فارسی | پرامپت‌ورس",
  description: "پرامپت‌های آماده و حرفه‌ای فارسی برای محتوا، بازاریابی، پژوهش، آموزش و ویرایش؛ همراه متن کامل و راهنمای استفاده.",
  alternates: { canonical: absoluteUrl("/prompts/") },
  keywords: ["پرامپت فارسی", "پرامپت آماده", "کتابخانه پرامپت", "هوش مصنوعی فارسی"],
};

export default function PromptsPage() {
  return (
    <>
      <Header />
      <main className="container directory-page">
        <div className="directory-hero">
          <span className="eyebrow">کتابخانهٔ پرامپت</span>
          <h1>پرامپت‌های فارسی برای کارهای واقعی</h1>
          <form action={sitePath("/search/")} className="directory-search"><input name="q" placeholder="جستجو در پرامپت‌ها..." /><button>جستجو</button></form>
        </div>
        <div className="filters">
          <button className="active">همه</button><button>محتوا</button><button>بازاریابی</button><button>پژوهش</button><button>آموزش</button><button>ویرایش</button>
        </div>
        <div className="card-grid prompt-grid">
          {prompts.map((item, index) => (
            <PromptCard
              key={item.slug}
              title={item.title}
              category={item.category}
              models={item.models ?? ["ChatGPT", "Claude"]}
              views="—"
              copies="—"
              accent={accents[index % accents.length]}
              image={item.image ? sitePath(item.image) : null}
              href={sitePath(`/prompts/${item.slug}/`)}
            />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
