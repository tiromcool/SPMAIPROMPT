"use client";

import { Search, ArrowLeft, Sparkles } from "lucide-react";
import { sitePath } from "@/lib/sitePath";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-orb orb-one" />
      <div className="hero-orb orb-two" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="hero-pill"><Sparkles size={15} /> مرجع جامع هوش مصنوعی فارسی</span>
          <h1>دنیای هوش مصنوعی، <span>یک قدم جلوتر</span></h1>
          <p>پرامپت‌های حرفه‌ای، ابزارهای هوش مصنوعی، ایجنت‌ها، آموزش‌ها و جدیدترین اتفاقات دنیای AI را در یک مرکز جامع کشف کنید.</p>
          <form className="hero-search" action={sitePath("/search/")}>
            <Search size={20} />
            <input name="q" aria-label="جستجو" placeholder="جستجو در پرامپت‌ها، ابزارها و اخبار..." />
            <button type="submit">جستجو</button>
          </form>
          <div className="hero-actions">
            <a className="btn btn-primary" href={sitePath("/prompts/")}>کاوش پرامپت‌ها <ArrowLeft size={17} /></a>
            <a className="btn btn-secondary" href={sitePath("/tools/")}>ابزارهای هوش مصنوعی</a>
            <a className="text-link" href={sitePath("/news/")}>آخرین اخبار AI</a>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="visual-ring ring-one" />
          <div className="visual-ring ring-two" />
          <div className="ai-core">
            <div className="core-glow" />
            <span>AI</span>
          </div>
          <div className="float-card float-card-one"><b>۲٬۸۴۰+</b><small>پرامپت حرفه‌ای</small></div>
          <div className="float-card float-card-two"><b>۳۸۰+</b><small>ابزار هوش مصنوعی</small></div>
          <div className="float-card float-card-three"><b>۲۴/۷</b><small>پوشش روزانه AI</small></div>
        </div>
      </div>
    </section>
  );
}
