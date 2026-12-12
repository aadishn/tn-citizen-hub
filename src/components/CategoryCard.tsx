import Link from "next/link";
import { type Locale, message } from "@/lib/i18n";

interface Props { name: string; count: number; href: string; locale?: Locale; }

export default function CategoryCard({ name, count, href, locale = "en" }: Props) {
  return (
    <Link href={href} className="block rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <h2 className="text-lg font-semibold tracking-tight">{name}</h2>
      <p className="mt-2 text-slate-600">{message(locale, `${count} ${count === 1 ? "entry" : "entries"}`, `${count} பதிவுகள்`)}</p>
    </Link>
  );
}
