import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import schemesData from "@/data/schemes.json";
import type { Scheme } from "@/types/content";
import { slugifyCategory } from "@/lib/categories";

const schemes = schemesData as Scheme[];
type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return schemes.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const scheme = schemes.find((item) => item.slug === slug);
  if (!scheme) notFound();
  return { title: scheme.name, description: scheme.benefit };
}

export default async function SchemeDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const scheme = schemes.find((item) => item.slug === slug);
  if (!scheme) notFound();

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-600">
        <ol className="flex flex-wrap gap-2">
          <li><Link href="/schemes" className="underline underline-offset-4">Schemes</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href={`/schemes/category/${slugifyCategory(scheme.category)}`} className="underline underline-offset-4">{scheme.category}</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{scheme.name}</li>
        </ol>
      </nav>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{scheme.name}</h1>
      <p className="mt-4 text-lg text-slate-600">{scheme.benefit}</p>
      <p className="mt-4 font-medium text-slate-700">For {scheme.beneficiary}</p>

      <section aria-labelledby="eligibility-heading" className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 id="eligibility-heading" className="text-xl font-semibold">Eligibility overview</h2>
        {scheme.eligibility.length > 0 ? (
          <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-700">
            {scheme.eligibility.map((item) => <li key={item}>{item}</li>)}
          </ul>
        ) : <p className="mt-3 text-slate-600">Refer to the official scheme guidelines.</p>}
        <p className="mt-4 text-sm text-slate-500">This summary does not determine eligibility. The department’s current guidelines and application process apply.</p>
      </section>

      <section aria-labelledby="documents-heading" className="mt-8">
        <h2 id="documents-heading" className="text-xl font-semibold">Documents usually required</h2>
        {scheme.documents.length > 0 ? (
          <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-700">
            {scheme.documents.map((document) => <li key={document}>{document}</li>)}
          </ul>
        ) : <p className="mt-3 text-slate-600">Check the official guidelines for the documents needed for your application.</p>}
      </section>

      <section aria-labelledby="portal-heading" className="mt-10 rounded-2xl border border-green-200 bg-green-50 p-6">
        <h2 id="portal-heading" className="text-xl font-semibold">Read the official scheme information</h2>
        <p className="mt-2 text-slate-700">Confirm current benefits, eligibility and how to apply with the department.</p>
        <a href={scheme.officialPortal.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex rounded-lg bg-green-800 px-5 py-3 font-medium text-white hover:bg-green-900">
          {scheme.officialPortal.name} <span className="sr-only">(opens in a new tab)</span>
        </a>
        <p className="mt-3 break-words text-sm text-slate-600">{new URL(scheme.officialPortal.url).hostname} · Opens in a new tab</p>
      </section>
      <p className="mt-6 text-sm text-slate-500">Content reviewed: <time dateTime={scheme.lastVerified}>{scheme.lastVerified}</time>. Check the official portal for current details.</p>
    </main>
  );
}
