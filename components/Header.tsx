"use client";

import { useEffect, useState } from "react";
import { Menu, Search, Moon, Sun, UserRound, Bell, X } from "lucide-react";
import { sitePath } from "@/lib/sitePath";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(true);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  return (
    <header className="topbar">
      <div className="nav-shell">
        <a href={sitePath("/")} className="brand" aria-label="پرامپت‌ورس - صفحه اصلی">
          <span className="brand-mark">P</span>
          <span className="brand-name">پرامپت‌ورس</span>
        </a>

        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="منوی اصلی">
          <a href={sitePath("/prompts/")}>پرامپت‌ها</a>
          <a href={sitePath("/tools/")}>ابزارهای AI</a>
          <a href={sitePath("/agents/")}>ایجنت‌ها</a>
          <a href={sitePath("/news/")}>اخبار</a>
          <a href={sitePath("/discoveries/")}>کشفیات</a>
          <a href={sitePath("/articles/")}>آموزش و مقالات</a>
        </nav>

        <div className="nav-actions">
          <a className="icon-btn" href={sitePath("/search/")} aria-label="جستجو"><Search size={19} /></a>
          <button className="icon-btn" aria-label="اعلان‌ها"><Bell size={19} /></button>
          <button className="icon-btn theme-btn" onClick={() => setDark(!dark)} aria-label="تغییر تم">
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a className="login-btn" href={sitePath("/login/")}><UserRound size={17} /><span>ورود</span></a>
          <button className="icon-btn menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="منوی موبایل">
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}
