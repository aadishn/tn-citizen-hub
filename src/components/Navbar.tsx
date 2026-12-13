"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Landmark } from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { type Locale, localizedHref, message } from "@/lib/i18n";

const links = [
  { href: "/services", en: "Services", ta: "சேவைகள்" },
  { href: "/schemes", en: "Schemes", ta: "திட்டங்கள்" },
  { href: "/life-events", en: "Life Events", ta: "வாழ்க்கை நிகழ்வுகள்" },
  { href: "/search", en: "Search", ta: "தேடல்" },
];

export default function Navbar({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const canonicalPath = pathname.replace(/^\/(en|ta)(?=\/|$)/, "") || "/";

  return (
    <header className="z-50 border-b-3 border-gold bg-civic-900 text-white lg:sticky lg:top-0">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-3 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
        <Link href={localizedHref(locale, "/")} className="flex min-h-11 max-w-full items-center gap-2 text-lg font-bold leading-relaxed text-civic-700 sm:text-xl">
          <Landmark size={24} aria-hidden="true" className="shrink-0 text-gold" />
          <span>{message(locale, "TN Citizen Hub", "தமிழ்நாடு குடிமக்கள் வழிகாட்டி")}</span>
        </Link>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 lg:justify-end">
          <nav aria-label={message(locale, "Main navigation", "முதன்மை வழிசெலுத்தல்")} className="grid grid-cols-2 gap-x-2 gap-y-1 text-sm font-medium sm:flex sm:flex-wrap">
            {links.map(({ href, en, ta }) => {
              const isCurrentPage = canonicalPath === href;
              const isCurrentSection = isCurrentPage || canonicalPath.startsWith(`${href}/`);
              return (
                <Link key={href} href={localizedHref(locale, href)} aria-current={isCurrentPage ? "page" : isCurrentSection ? "location" : undefined}
                  className={`flex min-h-11 items-center rounded-lg px-3 transition-colors ${isCurrentSection ? "bg-civic-50 font-semibold text-civic-800" : "text-slate-700 hover:bg-slate-100 hover:text-civic-700"}`}>
                  {message(locale, en, ta)}
                </Link>
              );
            })}
          </nav>
          <Suspense fallback={<nav aria-label={message(locale, "Language", "மொழி")} className="flex min-h-11 items-center gap-4 text-sm"><Link href="/" lang="en">English</Link><Link href="/ta" lang="ta">தமிழ்</Link></nav>}>
            <LanguageSwitcher locale={locale} />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
