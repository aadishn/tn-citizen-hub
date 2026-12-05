import schemesData from "@/data/schemes.json";

import CategoryCard from "@/components/CategoryCard";
import { Scheme } from "@/types/content";
import { slugifyCategory } from "@/lib/categories";

const schemes = schemesData as Scheme[];

export default function SchemeCategoriesPage() {
  const categoryMap = new Map<
    string,
    number
  >();

  schemes.forEach((scheme) => {
    categoryMap.set(
      scheme.category,
      (categoryMap.get(
        scheme.category
      ) ?? 0) + 1
    );
  });

  const categories =
    Array.from(categoryMap.entries());

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold tracking-tight">
        Scheme Categories
      </h1>

      <p className="mt-3 text-slate-600">
        Browse schemes by category.
      </p>

      <div className="mt-8 grid md:grid-cols-3 gap-6">
        {categories.map(
          ([category, count]) => (
            <CategoryCard
              key={category}
              name={category}
              count={count}
              href={`/schemes/category/${slugifyCategory(
                category
              )}`}
            />
          )
        )}
      </div>
    </main>
  );
}