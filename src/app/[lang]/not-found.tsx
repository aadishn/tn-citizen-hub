"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type Locale, localizedHref, message } from "@/lib/i18n";

export default function NotFound() {
  const pathname = usePathname();
  const locale: Locale = /^\/ta(?:\/|$)/.test(pathname) ? "ta" : "en";
  return (
    <main className="mx-auto max-w-3xl px-6 py-20">
      <p className="text-sm font-semibold text-civic-700">{message(locale, "Page not found", "பக்கம் கிடைக்கவில்லை")}</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight">{message(locale, "Let’s help you find your way", "தேவையான தகவலைக் கண்டறிய உதவுகிறோம்")}</h1>
      <p className="mt-4 text-lg leading-relaxed text-slate-600">{message(locale, "This page is unavailable. Search the directory or browse services and benefits to find what you need.", "இந்தப் பக்கம் கிடைக்கவில்லை. தேவையான தகவலைக் கண்டறிய வழிகாட்டியில் தேடுங்கள் அல்லது சேவைகள் மற்றும் பயன்களைப் பாருங்கள்.")}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href={localizedHref(locale, "/search")} className="rounded-xl bg-civic-700 px-5 py-3 font-medium text-white hover:bg-civic-800">{message(locale, "Search the directory", "வழிகாட்டியில் தேடுக")}</Link>
        <Link href={localizedHref(locale, "/")} className="rounded-xl border border-slate-300 bg-white px-5 py-3 font-medium text-slate-700 hover:bg-slate-100">{message(locale, "Return home", "முகப்புக்குச் செல்க")}</Link>
      </div>
    </main>
  );
}
