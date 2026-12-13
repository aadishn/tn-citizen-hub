import Link from "next/link";
import { localizedHref, message } from "@/lib/i18n";
import { requireLocale } from "@/lib/localized-content";
import SearchBar from "@/components/SearchBar";
import { searchAll } from "@/lib/search";
import { getSearchResultHref, normalizeSearchQuery } from "@/lib/search-engine";

export async function generateMetadata({ params }: SearchPageProps) {
  const locale = requireLocale((await params).lang);
  return {
    title: message(locale, "Search | TN Citizen Hub", "தேடல் | தமிழ்நாடு குடிமக்கள் வழிகாட்டி"),
    description: message(locale, "Find services, schemes and life-event guides in the TN Citizen Hub directory.", "சேவைகள், திட்டங்கள் மற்றும் வாழ்க்கை நிகழ்வு வழிகாட்டிகளைத் தேடுங்கள்."),
    robots: { index: false, follow: true },
  };
}

interface SearchPageProps {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ q?: string | string[]; type?: string | string[] }>;
}

const filters = [
  { value: "all", en: "All results", ta: "அனைத்தும்" },
  { value: "service", en: "Services", ta: "சேவைகள்" },
  { value: "scheme", en: "Schemes", ta: "திட்டங்கள்" },
  { value: "life-event", en: "Life events", ta: "வாழ்க்கை நிகழ்வுகள்" },
];

export default async function SearchPage({ searchParams, params: routeParams }: SearchPageProps) {
  const locale = requireLocale((await routeParams).lang);
  const params = await searchParams;
  const query = normalizeSearchQuery(Array.isArray(params.q) ? params.q[0] ?? "" : params.q ?? "");
  const type = typeof params.type === "string" && filters.some((filter) => filter.value === params.type) ? params.type : "all";
  const allResults = searchAll(query, locale);
  const results = type === "all" ? allResults : allResults.filter((result) => result.type === type);

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <nav aria-label={message(locale, "Breadcrumb", "பக்க வழித்தடம்")} className="mb-6 text-sm text-slate-600">
        <Link href={localizedHref(locale, "/")} className="hover:text-civic-700">{message(locale, "Home", "முகப்பு")}</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <span aria-current="page">{message(locale, "Search", "தேடல்")}</span>
      </nav>
      <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{message(locale, "Search the directory", "வழிகாட்டியில் தேடுங்கள்")}</h1>
      <p className="mt-3 text-lg text-slate-600">{message(locale, "Find services, schemes and guides for your situation.", "உங்கள் தேவைக்கேற்ற சேவைகள், திட்டங்கள் மற்றும் வழிகாட்டிகளைக் கண்டறியுங்கள்.")}</p>
      <SearchBar initialQuery={query} locale={locale} />

      {query ? (
        <>
          <nav aria-label={message(locale, "Filter search results", "தேடல் முடிவுகளை வடிகட்டுக")} className="mt-8 flex flex-wrap gap-2">
            {filters.map((filter) => {
              const count = filter.value === "all" ? allResults.length : allResults.filter((result) => result.type === filter.value).length;
              const search = new URLSearchParams({ q: query });
              if (filter.value !== "all") search.set("type", filter.value);
              return (
                <Link key={filter.value} href={localizedHref(locale, `/search?${search}`)} aria-current={type === filter.value ? "page" : undefined}
                  className={`rounded-full border px-4 py-3 text-sm font-medium ${type === filter.value ? "border-civic-700 bg-civic-700 text-white" : "border-slate-300 bg-white text-slate-700 hover:bg-civic-50"}`}>
                  {message(locale, filter.en, filter.ta)} ({count})
                </Link>
              );
            })}
          </nav>
          <p className="mt-6 break-words text-slate-700" role="status">
            {locale === "ta" ? <><strong>“{query}”</strong> — {results.length} முடிவுகள்</> : <>{results.length} {results.length === 1 ? "result" : "results"} for <strong>“{query}”</strong></>}
          </p>
          <div className="mt-6 space-y-4">
            {results.map((result) => (
              <Link key={`${result.type}-${result.id}`} href={getSearchResultHref(result, locale)} className="block rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">{result.type === "life-event" ? message(locale, "Life event", "வாழ்க்கை நிகழ்வு") : result.type === "scheme" ? message(locale, "Scheme", "திட்டம்") : message(locale, "Service", "சேவை")}</span>
                <h2 className="mt-4 text-xl font-semibold">{result.name}</h2>
                <p className="mt-2 text-slate-600">{result.description}</p>
              </Link>
            ))}
            {results.length === 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-8">
                <h2 className="text-xl font-semibold">{message(locale, "No matching results", "பொருத்தமான முடிவுகள் இல்லை")}</h2>
                <p className="mt-3 text-slate-600">{message(locale, "Try a shorter phrase such as income proof or college fees, or choose a different filter. This directory covers a small selection of services and schemes.", "வருமானச் சான்றிதழ் அல்லது கல்லூரி கட்டணம் போன்ற சொற்களைப் பயன்படுத்தவும், அல்லது வேறு வடிகட்டியைத் தேர்ந்தெடுக்கவும். இந்த வழிகாட்டியில் சில சேவைகளும் திட்டங்களுமே உள்ளன.")}</p>
                <div className="mt-6 flex flex-wrap gap-4">
                  <Link href={localizedHref(locale, "/services/categories")} className="font-medium text-civic-700 underline">{message(locale, "Browse service categories", "சேவை வகைகளைக் காண்க")}</Link>
                  <Link href={localizedHref(locale, "/schemes/categories")} className="font-medium text-civic-700 underline">{message(locale, "Browse scheme categories", "திட்ட வகைகளைக் காண்க")}</Link>
                </div>
              </div>
            )}
          </div>
        </>
      ) : (
        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-semibold">{message(locale, "Start with what you need", "உங்கள் தேவையிலிருந்து தொடங்குங்கள்")}</h2>
          <p className="mt-2 text-slate-600">{message(locale, "Search by a document, a benefit, or a life event. Try:", "ஆவணம், பயன் அல்லது வாழ்க்கை நிகழ்வின் அடிப்படையில் தேடுங்கள். எடுத்துக்காட்டுகள்:")}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {(locale === "ta" ? ["வருமானச் சான்றிதழ்", "கல்லூரி கட்டணம்", "வீட்டு வரி", "கல்லூரியில் சேருதல்"] : ["income proof", "college fees", "house tax", "going to college"]).map((example) => (
              <Link key={example} href={localizedHref(locale, `/search?${new URLSearchParams({ q: example })}`)} className="rounded-lg border border-civic-200 px-4 py-3 text-civic-800 hover:bg-civic-50">{example}</Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
