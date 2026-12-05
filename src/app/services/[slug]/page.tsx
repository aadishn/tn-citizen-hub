import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import servicesData from "@/data/services.json";
import type { Service } from "@/types/content";
import { getRoutingLabel } from "@/lib/routing";
import { slugifyCategory } from "@/lib/categories";

const services = servicesData as Service[];
type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  return { title: service.name, description: service.description };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-600">
        <ol className="flex flex-wrap gap-2">
          <li><Link href="/services" className="underline underline-offset-4">Services</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href={`/services/category/${slugifyCategory(service.category)}`} className="underline underline-offset-4">{service.category}</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{service.name}</li>
        </ol>
      </nav>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{service.name}</h1>
      <p className="mt-4 text-lg text-slate-600">{service.description}</p>
      {service.status === "deprecated" ? (
        <p role="note" className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-950">
          This entry is marked as discontinued. Contact the department for current alternatives.
        </p>
      ) : null}

      <dl className="mt-8 grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 sm:grid-cols-2">
        <div><dt className="font-semibold">Department</dt><dd className="mt-1 text-slate-600">{service.department}</dd></div>
        <div><dt className="font-semibold">Availability</dt><dd className="mt-1 text-slate-600">{getRoutingLabel(service.routingType)}</dd></div>
      </dl>

      <section aria-labelledby="documents-heading" className="mt-8">
        <h2 id="documents-heading" className="text-xl font-semibold">Documents and details to prepare</h2>
        {service.documents.length > 0 ? (
          <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-700">
            {service.documents.map((document) => <li key={document}>{document}</li>)}
          </ul>
        ) : <p className="mt-3 text-slate-600">The documents and details depend on the option you choose. Check the official instructions before you start.</p>}
        <p className="mt-3 text-sm text-slate-500">This is a starting guide. Confirm the complete requirements with the department.</p>
      </section>

      <section aria-labelledby="portal-heading" className="mt-10 rounded-2xl border border-blue-200 bg-blue-50 p-6">
        <h2 id="portal-heading" className="text-xl font-semibold">Continue on the official portal</h2>
        <p className="mt-2 text-slate-700">Applications, fees and document submission are handled by the government portal.</p>
        <a href={service.officialPortal.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex rounded-lg bg-blue-700 px-5 py-3 font-medium text-white hover:bg-blue-800">
          {service.officialPortal.name} <span className="sr-only">(opens in a new tab)</span>
        </a>
        <p className="mt-3 break-words text-sm text-slate-600">{new URL(service.officialPortal.url).hostname} · Opens in a new tab</p>
      </section>
      <p className="mt-6 text-sm text-slate-500">Content reviewed: <time dateTime={service.lastVerified}>{service.lastVerified}</time>. Check the official portal for current details.</p>
      {service.sourceUrl ? (
        <a href={service.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm text-blue-700 underline underline-offset-4">Official source reference<span className="sr-only"> (opens in a new tab)</span></a>
      ) : null}
    </main>
  );
}
