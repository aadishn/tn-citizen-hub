export const locales = ["en", "ta"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return value === "en" || value === "ta";
}

export function message(locale: Locale, english: string, tamil: string): string {
  return locale === "ta" ? tamil : english;
}

export function getLocaleFromPath(pathname: string): Locale {
  return /^\/ta(?:\/|$)/.test(pathname) ? "ta" : "en";
}

export function stripLocale(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const withoutLocale = normalized.replace(/^\/(?:en|ta)(?=\/|[?#]|$)/, "");
  return withoutLocale.startsWith("/") ? withoutLocale : `/${withoutLocale}`;
}

export function localizedHref(locale: Locale, path: string): string {
  const base = stripLocale(path);
  if (locale === "en") return base;
  if (base === "/") return "/ta";
  if (base.startsWith("/?") || base.startsWith("/#")) return `/ta${base.slice(1)}`;
  return `/ta${base}`;
}

export function formatReviewDate(date: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "ta" ? "ta-IN" : "en-IN", {
    dateStyle: "medium", timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
