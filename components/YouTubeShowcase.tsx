"use client";

import { useEffect, useState } from "react";
import { ExternalLink, Play, Youtube } from "lucide-react";
import { CHANNEL_URL, type YouTubeVideo } from "@/lib/youtube";

const ROTATE_MS = 6000;

export default function YouTubeShowcase({ videos }: { videos: YouTubeVideo[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const count = videos.length;

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (count < 2 || paused || hidden) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % count), ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [count, paused, hidden, active]);

  if (!count) return null;

  const activeVideo = videos[active] ?? videos[0];
  const go = (next: number) => setActive(((next % count) + count) % count);
  const persianNumber = (value: number) => value.toLocaleString("fa-IR");

  return (
    <section className="yt-promo" aria-label="کانال یوتیوب سعید پروانه">
      <div
        className="yt-card"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
        }}
      >
        <div className="yt-media">
          {videos.map((video, index) => (
            <a
              key={video.id}
              className={`yt-slide${index === active ? " is-active" : ""}`}
              href={video.url}
              target="_blank"
              rel="noreferrer"
              aria-hidden={index !== active}
              tabIndex={index === active ? 0 : -1}
              aria-label={`تماشای «${video.title}» در یوتیوب`}
            >
              <img
                src={video.thumbnail}
                alt=""
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
                onError={(event) => {
                  const image = event.currentTarget;
                  if (image.dataset.fallback) return;
                  image.dataset.fallback = "1";
                  image.src = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
                }}
              />
              <span className="yt-shade" />
              <span className="yt-play"><Play size={26} fill="currentColor" /></span>
              <span className="yt-now">تماشا در یوتیوب</span>
            </a>
          ))}
          <button className="yt-arrow yt-prev" type="button" onClick={() => go(active - 1)} aria-label="کاور قبلی">‹</button>
          <button className="yt-arrow yt-next" type="button" onClick={() => go(active + 1)} aria-label="کاور بعدی">›</button>
        </div>

        <div className="yt-body">
          <span className="yt-eyebrow"><Youtube size={17} /> کانال یوتیوب</span>
          <h2>سعید پروانه</h2>
          <p>موزیک‌های احساسی و عاشقانه، اجراهای پیانو و ویدیوهای تازه. هر بار یکی از کاورهای کانال اینجا ورق می‌خورد؛ روی همان کاور بزن تا ویدیو در یوتیوب باز شود.</p>

          <div className="yt-current" key={activeVideo.id}>
            <span>همین حالا ببین</span>
            <strong>{activeVideo.title}</strong>
            <time dateTime={activeVideo.published}>{activeVideo.dateLabel}</time>
          </div>

          <div className="yt-actions">
            <a className="yt-watch" href={activeVideo.url} target="_blank" rel="noreferrer">
              <Play size={16} fill="currentColor" /> تماشا در یوتیوب
            </a>
            <a className="yt-channel-link" href={CHANNEL_URL} target="_blank" rel="noreferrer">
              همه ویدیوها <ExternalLink size={15} />
            </a>
          </div>

          <div className="yt-dots" aria-label="انتخاب کاور">
            {videos.map((video, index) => (
              <button
                key={video.id}
                type="button"
                className={`yt-dot${index === active ? " is-active" : ""}`}
                onClick={() => go(index)}
                aria-label={`کاور ${index + 1}`}
                aria-current={index === active}
              />
            ))}
            <span className="yt-counter">{persianNumber(active + 1)} / {persianNumber(count)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
