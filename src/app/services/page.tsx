import type { Metadata } from "next";
import Link from "next/link";

import services from "@/data/services.json";
import ServiceCard from "@/components/ServiceCard";
import { Service } from "@/types/content";

export const metadata: Metadata = {
  title: "Services | TN Citizen Hub",
  description: "Browse citizen services for Tamil Nadu, including certificates, identity documents, taxes and utilities.",
};

export default function ServicesPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Services</h1>
          <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">
            Explore {services.length} services, prepare your documents and continue to the relevant official portal.
          </p>
        </div>
        <Link href="/services/categories" className="flex min-h-11 w-fit shrink-0 items-center rounded-xl border border-blue-200 bg-white px-4 py-3 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-50">
          Browse by category
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {(services as Service[]).map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </main>
  );
}
