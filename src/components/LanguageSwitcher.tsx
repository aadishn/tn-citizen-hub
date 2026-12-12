"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { localizedHref, message, type Locale } from "@/lib/i18n";

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  return (
    <nav aria-label={message(locale, "Language", "மொழி")} className="flex flex-wrap gap-1 text-sm font-medium">
      {(["en", "ta"] as const).map((language) => (
        <Link
          key={language}
          href={`${localizedHref(language, pathname)}${search ? `?${search}` : ""}`}
          hrefLang={language}
          lang={language}
          aria-current={language === locale ? "page" : undefined}
          className={`flex min-h-11 items-center rounded-lg border px-3 ${language === locale ? "border-blue-200 bg-blue-50 text-blue-800" : "border-transparent text-slate-600 hover:bg-slate-100"}`}
        >
          {language === "en" ? "English" : "தமிழ்"}
        </Link>
      ))}
    </nav>
  );
}
