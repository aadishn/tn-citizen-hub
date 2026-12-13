import type { Metadata } from "next";
import CategoryCard from "@/components/CategoryCard";
import { slugifyCategory } from "@/lib/categories";
import { localizedHref, message } from "@/lib/i18n";
import { getServices, getCategoryLabel, requireLocale } from "@/lib/localized-content";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = requireLocale((await params).lang);
  return { title: message(locale, "Service Categories", "சேவை வகைகள்") };
}

export default async function ServiceCategoriesPage({ params }: PageProps) {
  const locale = requireLocale((await params).lang);
  const categoryMap = new Map<string, number>();
  getServices(locale).forEach((item) => categoryMap.set(item.category, (categoryMap.get(item.category) ?? 0) + 1));
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-4xl font-bold tracking-tight">{message(locale, "Service Categories", "சேவை வகைகள்")}</h1>
      <p className="mt-3 text-slate-600">{message(locale, "Choose a category to explore the directory.", "வழிகாட்டியில் தேட ஒரு வகையைத் தேர்ந்தெடுங்கள்.")}</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from(categoryMap.entries()).map(([category, count]) => (
          <CategoryCard key={category} category={slugifyCategory(category)} name={getCategoryLabel(locale, category)} count={count} locale={locale} href={localizedHref(locale, `/services/category/${slugifyCategory(category)}`)} />
        ))}
      </div>
    </main>
  );
}
