import Link from "next/link";

import services from "@/data/services.json";

const featuredIds = [
  "income-certificate",
  "community-certificate",
  "property-tax",
];

export default function FeaturedServices() {
  const featured = services.filter(
    (service) =>
      featuredIds.includes(service.id)
  );

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <div className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight">
          Popular Services
        </h2>

        <p className="mt-2 text-slate-600">
          Frequently accessed government services.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {featured.map((service) => (
          <Link
            key={service.id}
            href={`/services/${service.slug}`}
            className="bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-lg transition"
          >
            <h3 className="font-semibold">
              {service.name}
            </h3>

            <p className="mt-2 text-sm text-slate-600">
              {service.description}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}