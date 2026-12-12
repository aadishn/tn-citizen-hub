import Link from "next/link";
import type { LifeEvent } from "@/types/content";
import { Compass } from "lucide-react";
import { type Locale, localizedHref, message } from "@/lib/i18n";

interface Props { lifeEvent: LifeEvent; locale?: Locale; }

export default function LifeEventCard({ lifeEvent, locale = "en" }: Props) {
  return (
    <Link href={localizedHref(locale, `/life-events/${lifeEvent.slug}`)} className="block rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <Compass size={24} className="shrink-0 text-purple-600" aria-hidden="true" />
          <span className="text-sm text-slate-500">{message(locale, "Life Event", "வாழ்க்கை நிகழ்வு")}</span>
        </div>
        <h2 className="text-lg font-semibold tracking-tight">{lifeEvent.title}</h2>
        <p className="text-base leading-relaxed text-slate-600">{lifeEvent.description}</p>
        <p className="text-sm text-slate-500">{message(locale, `${lifeEvent.services.length} services · ${lifeEvent.schemes.length} schemes`, `${lifeEvent.services.length} சேவைகள் · ${lifeEvent.schemes.length} திட்டங்கள்`)}</p>
      </div>
    </Link>
  );
}
