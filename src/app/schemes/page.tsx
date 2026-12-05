import type { Metadata } from "next";
import Link from "next/link";

import schemes from "@/data/schemes.json";
import SchemeCard from "@/components/SchemeCard";
import { Scheme } from "@/types/content";

export const metadata: Metadata = {
  title: "Schemes & Benefits | TN Citizen Hub",
  description: "Discover government schemes and benefits for Tamil Nadu residents, with eligibility summaries and official information links.",
};

export default function SchemesPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Schemes & Benefits</h1>
          <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">
            Explore {schemes.length} schemes and benefits. Check the official guidelines for current eligibility and application details.
          </p>
        </div>
        <Link href="/schemes/categories" className="flex min-h-11 w-fit shrink-0 items-center rounded-xl border border-blue-200 bg-white px-4 py-3 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-50">
          Browse by category
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {(schemes as Scheme[]).map((scheme) => (
          <SchemeCard key={scheme.id} scheme={scheme} />
        ))}
      </div>
    </main>
  );
}
