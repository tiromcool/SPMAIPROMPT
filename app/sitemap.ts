import type { MetadataRoute } from "next";
import { catalog } from "@/lib/catalog";
import { prompts } from "@/lib/prompts";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entries: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified, changeFrequency: "daily", priority: 1 },
    { url: absoluteUrl("/prompts/"), lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: absoluteUrl("/news/"), lastModified, changeFrequency: "hourly", priority: 0.9 },
  ];

  for (const [section, items] of Object.entries(catalog)) {
    entries.push({ url: absoluteUrl(`/${section}/`), lastModified, changeFrequency: "daily", priority: 0.8 });
    for (const item of items) {
      entries.push({ url: absoluteUrl(`/${section}/${item.slug}/`), lastModified, changeFrequency: "monthly", priority: 0.7 });
    }
  }
  for (const item of prompts) {
    entries.push({ url: absoluteUrl(`/prompts/${item.slug}/`), lastModified, changeFrequency: "monthly", priority: 0.7 });
  }
  return entries;
}
