import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import lifeEventsData from "@/data/life-events.json";
import servicesData from "@/data/services.json";
import schemesData from "@/data/schemes.json";
import type { LifeEvent, Service, Scheme } from "@/types/content";
import ServiceCard from "@/components/ServiceCard";
import SchemeCard from "@/components/SchemeCard";

const lifeEvents = lifeEventsData as LifeEvent[];
const services = servicesData as Service[];
const schemes = schemesData as Scheme[];
type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return lifeEvents.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const lifeEvent = lifeEvents.find((item) => item.slug === slug);
  if (!lifeEvent) notFound();
  return { title: lifeEvent.title, description: lifeEvent.description };
}

export default async function LifeEventDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const lifeEvent = lifeEvents.find((item) => item.slug === slug);
  if (!lifeEvent) notFound();

  const relatedServices = lifeEvent.services.flatMap((id) => {
    const service = services.find((item) => item.id === id);
    return service ? [service] : [];
  });
  const relatedSchemes = lifeEvent.schemes.flatMap((id) => {
    const scheme = schemes.find((item) => item.id === id);
    return scheme ? [scheme] : [];
  });

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-600">
        <ol className="flex flex-wrap gap-2">
          <li><Link href="/life-events" className="underline underline-offset-4">Life events</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{lifeEvent.title}</li>
        </ol>
      </nav>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{lifeEvent.title}</h1>
      <p className="mt-4 max-w-3xl text-lg text-slate-600">{lifeEvent.description}</p>

      <section aria-labelledby="services-heading" className="mt-10">
        <h2 id="services-heading" className="mb-5 text-2xl font-semibold tracking-tight">Services to explore</h2>
        {relatedServices.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedServices.map((service) => <ServiceCard key={service.id} service={service} />)}
          </div>
        ) : <p className="text-slate-600">No services are listed for this event yet. <Link href="/services" className="text-blue-700 underline">Browse all services</Link>.</p>}
      </section>

      {relatedSchemes.length > 0 ? (
        <section aria-labelledby="schemes-heading" className="mt-12">
          <h2 id="schemes-heading" className="mb-5 text-2xl font-semibold tracking-tight">Schemes to explore</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedSchemes.map((scheme) => <SchemeCard key={scheme.id} scheme={scheme} />)}
          </div>
        </section>
      ) : null}
      <p className="mt-10 text-sm text-slate-500">Use these links as a starting point. Confirm current requirements and eligibility on each official portal.</p>
    </main>
  );
}
