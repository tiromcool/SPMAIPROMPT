"use client";

import { useEffect, useRef } from "react";
import { sitePath } from "@/lib/sitePath";

const slides = [
  { category: "مرورگر هوش مصنوعی", title: "راهنمای انتخاب بهترین عامل‌های خودکار برای کسب‌وکار", accent: "#8b5cf6" },
  { category: "پرامپت‌نویسی", title: "۱۰ الگوی حرفه‌ای برای تبدیل ایده‌های خام به خروجی دقیق", accent: "#ec4899" },
  { category: "تولید ویدیو", title: "راهنمای جامع ساخت ویدیوهای AI در سطح حرفه‌ای", accent: "#f97316" },
];

export default function FeaturedSlider() {
  const rail = useRef<HTMLDivElement>(null);
  const activeIndex = useRef(0);

  useEffect(() => {
    const node = rail.current;
    if (!node) return;
    const dots = node.parentElement?.querySelectorAll<HTMLButtonElement>(".slider-dot");
    const show = (index: number) => {
      activeIndex.current = (index + slides.length) % slides.length;
      node.style.transform = `translateX(${activeIndex.current * 100}%)`;
      dots?.forEach((dot, i) => dot.classList.toggle("active", i === activeIndex.current));
    };
    dots?.forEach((dot, i) => dot.addEventListener("click", () => show(i)));
    const interval = window.setInterval(() => show(activeIndex.current + 1), 7000);
    const next = node.parentElement?.querySelector<HTMLButtonElement>(".slider-next");
    const prev = node.parentElement?.querySelector<HTMLButtonElement>(".slider-prev");
    const onNext = () => show(activeIndex.current + 1);
    const onPrev = () => show(activeIndex.current - 1);
    next?.addEventListener("click", onNext);
    prev?.addEventListener("click", onPrev);
    return () => {
      window.clearInterval(interval);
      next?.removeEventListener("click", onNext);
      prev?.removeEventListener("click", onPrev);
    };
  }, []);

  return (
    <section className="featured-slider" aria-label="مطالب ویژه">
      <div className="slider-viewport">
        <div className="slider-rail" ref={rail}>
          {slides.map((slide, index) => (
            <article className="slider-slide" key={slide.title}>
              <div className="slide-art" style={{ "--accent": slide.accent } as React.CSSProperties}>
                <div className="slide-grid" />
                <span className="slide-number">۰{index + 1}</span>
                <div className="slide-shape" />
              </div>
              <a className="slide-banner" href={sitePath("/articles/ai-agent-guide/")}>
                <span>{slide.category}</span>
                <h2>{slide.title}</h2>
              </a>
            </article>
          ))}
        </div>
        <button className="slider-arrow slider-next" aria-label="اسلاید قبلی">‹</button>
        <button className="slider-arrow slider-prev" aria-label="اسلاید بعدی">›</button>
      </div>
      <div className="slider-dots" aria-label="انتخاب اسلاید">
        {slides.map((_, i) => <button className={i === 0 ? "slider-dot active" : "slider-dot"} key={i} aria-label={`اسلاید ${i + 1}`} />)}
      </div>
    </section>
  );
}
