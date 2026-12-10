const origin = process.env.NEXT_PUBLIC_SITE_ORIGIN ?? "https://tiromcool.github.io";
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Absolute URL for canonical links, sitemap and structured data. */
export function absoluteUrl(path: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${origin}${base}${normalized}`;
}

export const SITE_NAME = "پرامپت‌ورس";
export const SITE_TITLE = "پرامپت‌ورس | هاب هوش مصنوعی فارسی";
export const SITE_DESCRIPTION = "پرامپت‌های حرفه‌ای، ابزارها، ایجنت‌ها و آخرین اخبار هوش مصنوعی";
