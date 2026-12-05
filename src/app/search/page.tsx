import Link from "next/link";
import SearchBar from "@/components/SearchBar";
import { searchAll } from "@/lib/search";
import { getSearchResultHref, normalizeSearchQuery } from "@/lib/search-engine";

export const metadata = {
  title: "Search | TN Citizen Hub",
  description: "Find services, schemes and life-event guides in the TN Citizen Hub directory.",
  robots: { index: false, follow: true },
};

interface SearchPageProps {
  searchParams: Promise<{ q?: string | string[]; type?: string | string[] }>;
}

const filters = [
  { value: "all", label: "All results" },
  { value: "service", label: "Services" },
  { value: "scheme", label: "Schemes" },
  { value: "life-event", label: "Life events" },
];

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const query = normalizeSearchQuery(Array.isArray(params.q) ? params.q[0] ?? "" : params.q ?? "");
  const type = typeof params.type === "string" && filters.some((filter) => filter.value === params.type) ? params.type : "all";
  const allResults = searchAll(query);
  const results = type === "all" ? allResults : allResults.filter((result) => result.type === type);

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-600">
        <Link href="/" className="hover:text-blue-700">Home</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <span aria-current="page">Search</span>
      </nav>
      <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Search the directory</h1>
      <p className="mt-3 text-lg text-slate-600">Find services, schemes and guides for your situation.</p>
      <SearchBar initialQuery={query} />

      {query ? (
        <>
          <nav aria-label="Filter search results" className="mt-8 flex flex-wrap gap-2">
            {filters.map((filter) => {
              const count = filter.value === "all" ? allResults.length : allResults.filter((result) => result.type === filter.value).length;
              const search = new URLSearchParams({ q: query });
              if (filter.value !== "all") search.set("type", filter.value);
              return (
                <Link key={filter.value} href={`/search?${search}`} aria-current={type === filter.value ? "page" : undefined}
                  className={`rounded-full border px-4 py-3 text-sm font-medium ${type === filter.value ? "border-blue-700 bg-blue-700 text-white" : "border-slate-300 bg-white text-slate-700 hover:bg-blue-50"}`}>
                  {filter.label} ({count})
                </Link>
              );
            })}
          </nav>
          <p className="mt-6 break-words text-slate-700" role="status">
            {results.length} {results.length === 1 ? "result" : "results"} for <strong>“{query}”</strong>
          </p>
          <div className="mt-6 space-y-4">
            {results.map((result) => (
              <Link key={`${result.type}-${result.id}`} href={getSearchResultHref(result)} className="block rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">{result.type === "life-event" ? "Life event" : result.type === "scheme" ? "Scheme" : "Service"}</span>
                <h2 className="mt-4 text-xl font-semibold">{result.name}</h2>
                <p className="mt-2 text-slate-600">{result.description}</p>
              </Link>
            ))}
            {results.length === 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-8">
                <h2 className="text-xl font-semibold">No matching results</h2>
                <p className="mt-3 text-slate-600">Try a shorter phrase such as income proof or college fees, or choose a different filter. This directory covers a small selection of services and schemes.</p>
                <div className="mt-6 flex flex-wrap gap-4">
                  <Link href="/services/categories" className="font-medium text-blue-700 underline">Browse service categories</Link>
                  <Link href="/schemes/categories" className="font-medium text-blue-700 underline">Browse scheme categories</Link>
                </div>
              </div>
            )}
          </div>
        </>
      ) : (
        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-semibold">Start with what you need</h2>
          <p className="mt-2 text-slate-600">Search by a document, a benefit, or a life event. Try:</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {["income proof", "college fees", "house tax", "going to college"].map((example) => (
              <Link key={example} href={`/search?${new URLSearchParams({ q: example })}`} className="rounded-lg border border-blue-200 px-4 py-3 text-blue-800 hover:bg-blue-50">{example}</Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
