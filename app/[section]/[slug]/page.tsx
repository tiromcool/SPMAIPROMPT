import { notFound } from "next/navigation";
import { catalog } from "@/lib/catalog";
import { DetailPage } from "@/components/CatalogPages";

type Props = { params: Promise<{ section: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.entries(catalog).flatMap(([section, items]) =>
    items.map((item) => ({ section, slug: item.slug })),
  );
}

export default async function CatalogDetailRoute({ params }: Props) {
  const { section, slug } = await params;
  const sectionItems = catalog[section as keyof typeof catalog];
  const item = sectionItems?.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return <DetailPage section={section} item={item} />;
}
