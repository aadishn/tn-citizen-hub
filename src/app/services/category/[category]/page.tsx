import { notFound } from "next/navigation";

import servicesData from "@/data/services.json";

import ServiceCard from "@/components/ServiceCard";

import { Service } from "@/types/content";
import { slugifyCategory } from "@/lib/categories";

const services = servicesData as Service[];

interface PageProps {
  params: Promise<{
    category: string;
  }>;
}

export function generateStaticParams() {
  return [...new Set(services.map((service) => slugifyCategory(service.category)))].map(
    (category) => ({ category }),
  );
}

export default async function ServiceCategoryPage({
  params,
}: PageProps) {
  const { category } = await params;

  const filteredServices =
    services.filter(
      (service) =>
        slugifyCategory(
          service.category
        ) === category
    );

  if (
    filteredServices.length === 0
  ) {
    notFound();
  }

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold tracking-tight">
        {
          filteredServices[0]
            .category
        }
      </h1>

      <p className="mt-3 text-slate-600">
        {
          filteredServices.length
        }{" "}
        service(s)
      </p>

      <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map(
          (service) => (
            <ServiceCard
              key={service.id}
              service={service}
            />
          )
        )}
      </div>
    </main>
  );
}
