import type { Metadata } from "next";
import Link from "next/link";
import CategoryPhoto from "@/components/CategoryPhoto";
import { notFound } from "next/navigation";
import ServiceCard from "@/components/ServiceCard";
import { slugifyCategory } from "@/lib/categories";
import { localizedHref, message } from "@/lib/i18n";
import { getServices, getCategoryLabel, requireLocale } from "@/lib/localized-content";

type PageProps = { params: Promise<{ lang: string; category: string }> };

export function generateStaticParams() {
  return [...new Set(getServices("en").map((item) => slugifyCategory(item.category)))].map((category) => ({ category }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, category } = await params;
  const locale = requireLocale(lang);
  const item = getServices(locale).find((entry) => slugifyCategory(entry.category) === category);
  if (!item) notFound();
  return { title: getCategoryLabel(locale, item.category) };
}

export default async function ServiceCategoryPage({ params }: PageProps) {
  const { lang, category } = await params;
  const locale = requireLocale(lang);
  const items = getServices(locale).filter((item) => slugifyCategory(item.category) === category);
  if (items.length === 0) notFound();
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <Link href={localizedHref(locale, "/services/categories")} className="mb-6 inline-flex min-h-11 items-center text-sm text-civic-700 underline underline-offset-4">{message(locale, "All categories", "அனைத்து வகைகளும்")}</Link>
      <div className="flex flex-wrap items-center gap-x-12 gap-y-5">
        <div className="min-w-0 flex-[1_1_20rem]">
          <h1 className="text-4xl font-bold tracking-tight">{getCategoryLabel(locale, items[0].category)}</h1>
          <p className="mt-3 text-slate-600">{message(locale, `${items.length} services`, `${items.length} சேவைகள்`)}</p>
        </div>
        <CategoryPhoto category={category} locale={locale} />
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => <ServiceCard key={item.id} service={item} locale={locale} />)}
      </div>
    </main>
  );
}
