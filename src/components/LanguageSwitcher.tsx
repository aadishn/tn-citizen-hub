"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { localizedHref, message, type Locale } from "@/lib/i18n";

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  return (
    <nav aria-label={message(locale, "Language", "மொழி")} className="lang-switch flex flex-wrap gap-1 text-sm font-medium">
      {(["en", "ta"] as const).map((language) => (
        <Link
          key={language}
          href={`${localizedHref(language, pathname)}${search ? `?${search}` : ""}`}
          hrefLang={language}
          lang={language}
          aria-current={language === locale ? "page" : undefined}
          className={`flex min-h-11 items-center rounded-lg border px-3 ${language === locale ? "border-civic-200 bg-civic-50 text-civic-800" : "border-white/30 text-white hover:bg-white/10"}`}
        >
          {language === "en" ? "English" : "தமிழ்"}
        </Link>
      ))}
    </nav>
  );
}
