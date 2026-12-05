import { notFound } from "next/navigation";

import schemesData from "@/data/schemes.json";

import SchemeCard from "@/components/SchemeCard";

import { Scheme } from "@/types/content";
import { slugifyCategory } from "@/lib/categories";

const schemes = schemesData as Scheme[];

interface PageProps {
  params: Promise<{
    category: string;
  }>;
}

export function generateStaticParams() {
  return [...new Set(schemes.map((scheme) => slugifyCategory(scheme.category)))].map(
    (category) => ({ category }),
  );
}

export default async function SchemeCategoryPage({
  params,
}: PageProps) {
  const { category } = await params;

  const filteredSchemes =
    schemes.filter(
      (scheme) =>
        slugifyCategory(
          scheme.category
        ) === category
    );

  if (
    filteredSchemes.length === 0
  ) {
    notFound();
  }

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold tracking-tight">
        {
          filteredSchemes[0]
            .category
        }
      </h1>

      <p className="mt-3 text-slate-600">
        {
          filteredSchemes.length
        }{" "}
        scheme(s)
      </p>

      <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSchemes.map(
          (scheme) => (
            <SchemeCard
              key={scheme.id}
              scheme={scheme}
            />
          )
        )}
      </div>
    </main>
  );
}
