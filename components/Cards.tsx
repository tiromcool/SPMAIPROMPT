import { ArrowLeft, Copy, Eye, Bookmark, ExternalLink } from "lucide-react";
import { sitePath } from "@/lib/sitePath";

export function SectionHeader({ eyebrow, title, link }: { eyebrow: string; title: string; link: string }) {
  return (
    <div className="section-head">
      <div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>
      <a href={sitePath(link.endsWith("/") ? link : `${link}/`)}>مشاهده همه <ArrowLeft size={16} /></a>
    </div>
  );
}

export function PromptCard(props: { title: string; category: string; models: string[]; views: string; copies: string; accent: string; slug?: string; href?: string; image?: string | null }) {
  return (
    <article className="prompt-card" style={{ "--accent": props.accent } as React.CSSProperties}>
      <div className="prompt-cover">
        {props.image ? <img className="cover-img" src={props.image} alt="" loading="lazy" /> : <div className="prompt-orbit"><span>AI</span></div>}
        <span className="category-badge">{props.category}</span>
        <button className="bookmark-btn" aria-label="نشانک"><Bookmark size={18} /></button>
      </div>
      <div className="card-body">
        <h3>{props.title}</h3>
        <div className="model-row">{props.models.map((model) => <span key={model}>{model}</span>)}</div>
        <div className="card-stats">
          <span><Eye size={15} /> {props.views}</span>
          <span><Copy size={15} /> {props.copies}</span>
        </div>
        <a className="card-action" href={props.href ?? sitePath(props.slug ? `/content/?type=prompts&slug=${encodeURIComponent(props.slug)}` : "/prompts/market-analysis/")}>مشاهده پرامپت <ArrowLeft size={16} /></a>
      </div>
    </article>
  );
}

export function ToolCard(props: { title: string; category: string; type: string; accent: string; slug: string; href?: string; image?: string | null }) {
  return (
    <article className="tool-card" style={{ "--accent": props.accent } as React.CSSProperties}>
      <div className={`tool-logo${props.image ? " has-image" : ""}`}>{props.image ? <img className="cover-img" src={props.image} alt="" loading="lazy" /> : props.title.slice(0, 1)}</div>
      <div className="tool-info"><h3>{props.title}</h3><p>{props.category}</p></div>
      <span className="price-badge">{props.type}</span>
      <a href={props.href ?? sitePath(`/tools/${props.slug}/`)} aria-label={`مشاهده ${props.title}`}><ExternalLink size={17} /></a>
    </article>
  );
}

export function NewsCard(props: { title: string; summary: string; date: string; category: string; accent: string; slug: string; href?: string; image?: string | null }) {
  return (
    <article className="news-card" style={{ "--accent": props.accent } as React.CSSProperties}>
      <div className="news-thumb">{props.image && <img className="cover-img" src={props.image} alt="" loading="lazy" />}<span>{props.category}</span></div>
      <div className="news-body">
        <time>{props.date}</time>
        <h3>{props.title}</h3>
        <p>{props.summary}</p>
        <a href={props.href ?? sitePath(`/news/${props.slug}/`)}>ادامه مطلب <ArrowLeft size={16} /></a>
      </div>
    </article>
  );
}
