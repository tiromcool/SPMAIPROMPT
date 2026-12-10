import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { catalog, type CatalogItem } from "@/lib/catalog";
import { DetailPage } from "@/components/CatalogPages";
import { absoluteUrl, SITE_NAME } from "@/lib/seo";

type Props = { params: Promise<{ section: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.entries(catalog).flatMap(([section, items]) =>
    items.map((item) => ({ section, slug: item.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section, slug } = await params;
  const items = catalog[section as keyof typeof catalog] as CatalogItem[] | undefined;
  const item = items?.find((entry) => entry.slug === slug);
  if (!item) return {};
  const title = `${item.title} | ${SITE_NAME}`;
  const description = item.meta ?? item.summary;
  const url = absoluteUrl(`/${section}/${slug}/`);
  return {
    title,
    description,
    keywords: item.keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      locale: "fa_IR",
      images: item.image ? [{ url: absoluteUrl(item.image), alt: item.title }] : undefined,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function CatalogDetailRoute({ params }: Props) {
  const { section, slug } = await params;
  const sectionItems = catalog[section as keyof typeof catalog];
  const item = sectionItems?.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return <DetailPage section={section} item={item} />;
}
