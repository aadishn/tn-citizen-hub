import CategoryPhoto from "@/components/CategoryPhoto";
import Link from "next/link";
import { type Locale, message } from "@/lib/i18n";

interface Props { category: string; name: string; count: number; href: string; locale?: Locale; }

export default function CategoryCard({ category, name, count, href, locale = "en" }: Props) {
  return (
    <Link href={href} className="flex h-full items-center gap-4 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <CategoryPhoto category={category} locale={locale} thumbnail />
      <div className="min-w-0">
        <h2 className="text-lg font-semibold tracking-tight">{name}</h2>
        <p className="mt-1 text-slate-600">{message(locale, `${count} ${count === 1 ? "entry" : "entries"}`, `${count} பதிவுகள்`)}</p>
      </div>
    </Link>
  );
}
