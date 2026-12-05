import Link from "next/link";

import schemes from "@/data/schemes.json";

const featuredIds = [
  "first-graduate",
  "naan-mudhalvan",
  "pm-kisan",
];

export default function FeaturedSchemes() {
  const featured = schemes.filter(
    (scheme) =>
      featuredIds.includes(scheme.id)
  );

  return (
    <section className="max-w-6xl mx-auto px-6 pb-16">
      <div className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight">
          Popular Schemes
        </h2>

        <p className="mt-2 text-slate-600">
          Government benefits people often miss.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {featured.map((scheme) => (
          <Link
            key={scheme.id}
            href={`/schemes/${scheme.slug}`}
            className="bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-lg transition"
          >
            <h3 className="font-semibold">
              {scheme.name}
            </h3>

            <p className="mt-2 text-sm text-slate-600">
              {scheme.benefit}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}