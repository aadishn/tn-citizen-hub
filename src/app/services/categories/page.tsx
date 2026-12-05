import services from "@/data/services.json";

import CategoryCard from "@/components/CategoryCard";
import { slugifyCategory } from "@/lib/categories";

export default function ServiceCategoriesPage() {
  const categoryMap = new Map<
    string,
    number
  >();

  services.forEach((service) => {
    categoryMap.set(
      service.category,
      (categoryMap.get(
        service.category
      ) ?? 0) + 1
    );
  });

  const categories =
    Array.from(categoryMap.entries());

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold tracking-tight">
        Service Categories
      </h1>

      <div className="mt-8 grid md:grid-cols-3 gap-6">
        {categories.map(
          ([category, count]) => (
            <CategoryCard
              key={category}
              name={category}
              count={count}
              href={`/services/category/${slugifyCategory(
                category
              )}`}
            />
          )
        )}
      </div>
    </main>
  );
}