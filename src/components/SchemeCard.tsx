import Link from "next/link";
import { GraduationCap } from "lucide-react";
import type { Scheme } from "@/types/content";
import { type Locale, localizedHref, message } from "@/lib/i18n";
import { getCategoryLabel } from "@/lib/localized-content";

export default function SchemeCard({ scheme, locale = "en" }: { scheme: Scheme; locale?: Locale }) {
  return (
    <Link href={localizedHref(locale, `/schemes/${scheme.slug}`)} className="block h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-civic-300 hover:shadow-md">
      <div className="space-y-4">
        <GraduationCap size={24} className="text-civic-700" aria-hidden="true" />
        <span className="inline-flex rounded-full bg-civic-100 px-3 py-1 text-sm text-civic-800">{getCategoryLabel(locale, scheme.category)}</span>
        <h2 className="text-lg font-semibold tracking-tight">{scheme.name}</h2>
        <p className="text-base leading-relaxed text-slate-600">{scheme.benefit}</p>
        <p className="text-sm text-slate-500">{message(locale, `For ${scheme.beneficiary}`, `பயனாளிகள்: ${scheme.beneficiary}`)}</p>
      </div>
    </Link>
  );
}
