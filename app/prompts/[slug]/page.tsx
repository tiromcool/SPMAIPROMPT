import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PromptActions from "@/components/PromptActions";
import { sitePath } from "@/lib/sitePath";

const promptText = `شما یک تحلیل‌گر متخصص بازار هستید.
باید بازار هدف زیر را به‌صورت دقیق بررسی کنید:
موضوع: [موضوع محصول]
مخاطب اصلی: [مخاطب هدف]
بازار: [کشور یا منطقه]

خروجی خود را در قالب زیر ارائه کنید:
1. خلاصهٔ اجرایی
2. نیازها و مسئله‌های مشتری
3. موانع خرید
4. پیشنهادهای جایگزین
5. نقشهٔ فرصت‌های بازار
6. پیشنهادهای عملی برای محصول و تبلیغات`;

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: "market-analysis" }];
}

export default function PromptDetail() {
  return (
    <>
      <Header />
      <main className="container prompt-page">
        <nav className="breadcrumbs"><a href={sitePath("/")}>خانه</a><span>/</span><a href={sitePath("/prompts/")}>پرامپت‌ها</a><span>/</span><span>تحلیل هوشمند بازار هدف</span></nav>
        <header className="prompt-header">
          <div><span className="category-badge inline">مارکتینگ</span><h1>تحلیل هوشمند بازار هدف</h1><p>یک پرامپت حرفه‌ای برای کشف مخاطب، نیازها، رقبا و فرصت‌های بازار قبل از طراحی محصول یا کمپین.</p></div>
          <div className="prompt-meta"><span>سطح: حرفه‌ای</span><span>مدل‌ها: ChatGPT، Claude</span></div>
        </header>
        <div className="prompt-layout">
          <article>
            <h2>پرامپت اصلی</h2>
            <PromptActions promptText={promptText} title="تحلیل هوشمند بازار هدف" />
            <section className="prompt-description">
              <h2>چطور از این پرامپت استفاده کنیم؟</h2>
              <p>متن‌های داخل کروشه را با اطلاعات واقعی محصول، مخاطب و بازار جایگزین کنید. نتیجهٔ دقیق‌تر زمانی دریافت می‌شود که محدودهٔ بازار و منابع معتبر را مشخص کنید.</p>
            </section>
          </article>
          <aside className="prompt-sidebar">
            <h3>اطلاعات پرامپت</h3>
            <dl><dt>دسته</dt><dd>مارکتینگ</dd><dt>تعداد کپی</dt><dd>۳۴۰</dd><dt>بازدید</dt><dd>۱۲ هزار</dd><dt>به‌روزرسانی</dt><dd>۲۹ آبان ۱۴۰۵</dd></dl>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
