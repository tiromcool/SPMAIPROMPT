import { Instagram, Youtube, Github } from "lucide-react";
import { sitePath } from "@/lib/sitePath";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-about">
          <a href={sitePath("/")} className="brand"><span className="brand-mark">P</span><span className="brand-name">پرامپت‌ورس</span></a>
          <p>مرجع جامع هوش مصنوعی فارسی؛ برای کشف ابزارها، پرامپت‌ها و دانش کاربردی AI.</p>
          <div className="socials">
            <a href="https://www.instagram.com/saeidparvaneh/" target="_blank" rel="noreferrer" aria-label="اینستاگرام"><Instagram size={18} /></a>
            <a href="https://www.youtube.com/@saeidparvaneh" target="_blank" rel="noreferrer" aria-label="یوتیوب"><Youtube size={18} /></a>
            <a href="https://github.com/saeidparvaneh" target="_blank" rel="noreferrer" aria-label="گیت‌هاب"><Github size={18} /></a>
          </div>
        </div>
        <div><h3>دسترسی سریع</h3><a href={sitePath("/prompts/")}>کتابخانه پرامپت</a><a href={sitePath("/tools/")}>ابزارهای AI</a><a href={sitePath("/agents/")}>ایجنت‌ها</a></div>
        <div><h3>مطالب</h3><a href={sitePath("/news/")}>اخبار هوش مصنوعی</a><a href={sitePath("/discoveries/")}>کشفیات جدید</a><a href={sitePath("/articles/")}>مقالات و آموزش‌ها</a></div>
        <div><h3>پرامپت‌ورس</h3><a href={sitePath("/about/")}>درباره ما</a><a href={sitePath("/contact/")}>تماس با ما</a><a href={sitePath("/privacy/")}>حریم خصوصی</a><a href={sitePath("/terms/")}>قوانین استفاده</a></div>
      </div>
      <div className="container footer-bottom"><span>© ۱۴۰۵ پرامپت‌ورس. تمامی حقوق محفوظ است.</span><span>ساخته‌شده برای آینده هوش مصنوعی</span></div>
    </footer>
  );
}
