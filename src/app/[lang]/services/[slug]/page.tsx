import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRoutingLabel } from "@/lib/routing";
import { slugifyCategory } from "@/lib/categories";
import { getServices, getCategoryLabel, requireLocale } from "@/lib/localized-content";
import { localizedHref, message } from "@/lib/i18n";
import OfficialPortal from "@/components/OfficialPortal";

type PageProps = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  return getServices("en").map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale = requireLocale(lang);
  const service = getServices(locale).find((item) => item.slug === slug);
  if (!service) notFound();
  return { title: service.name, description: service.description };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { lang, slug } = await params;
  const locale = requireLocale(lang);
  const service = getServices(locale).find((item) => item.slug === slug);
  if (!service) notFound();
  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <nav aria-label={message(locale, "Breadcrumb", "பக்க வழித்தடம்")} className="mb-8 text-sm text-slate-600">
        <ol className="flex flex-wrap gap-2">
          <li><Link href={localizedHref(locale, "/services")} className="underline underline-offset-4">{message(locale, "Services", "சேவைகள்")}</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href={localizedHref(locale, `/services/category/${slugifyCategory(service.category)}`)} className="underline underline-offset-4">{getCategoryLabel(locale, service.category)}</Link></li>
          <li aria-hidden="true">/</li><li aria-current="page">{service.name}</li>
        </ol>
      </nav>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{service.name}</h1>
      <p className="mt-4 text-lg text-slate-600">{service.description}</p>
      {service.status === "deprecated" ? <p role="note" className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-950">
        {message(locale, "This entry is marked as discontinued. Contact the department for current alternatives.", "இந்தச் சேவை நிறுத்தப்பட்டதாகக் குறிக்கப்பட்டுள்ளது. தற்போதைய மாற்று வழிகளுக்குத் துறையைத் தொடர்புகொள்ளவும்.")}
      </p> : null}
      <dl className="mt-8 grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 sm:grid-cols-2">
        <div><dt className="font-semibold">{message(locale, "Department", "துறை")}</dt><dd className="mt-1 text-slate-600">{service.department}</dd></div>
        <div><dt className="font-semibold">{message(locale, "Availability", "சேவை வரம்பு")}</dt><dd className="mt-1 text-slate-600">{getRoutingLabel(service.routingType, locale)}</dd></div>
      </dl>
      <section aria-labelledby="documents-heading" className="mt-8">
        <h2 id="documents-heading" className="text-xl font-semibold">{message(locale, "Documents and details to prepare", "தயார் செய்ய வேண்டிய ஆவணங்கள் மற்றும் விவரங்கள்")}</h2>
        {service.documents.length > 0 ? <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-700">
          {service.documents.map((document) => <li key={document}>{document}</li>)}
        </ul> : <p className="mt-3 text-slate-600">{message(locale, "The documents and details depend on the option you choose. Check the official instructions before you start.", "நீங்கள் தேர்ந்தெடுக்கும் சேவைக்கேற்ப ஆவணங்களும் விவரங்களும் மாறுபடும். தொடங்கும் முன் அதிகாரப்பூர்வ வழிமுறைகளைப் பார்க்கவும்.")}</p>}
        <p className="mt-3 text-sm text-slate-600">{message(locale, "This is a starting guide. Confirm the complete requirements with the department.", "இது ஒரு தொடக்க வழிகாட்டி. முழுமையான தேவைகளைத் துறையிடம் உறுதிப்படுத்தவும்.")}</p>
      </section>
      <OfficialPortal locale={locale} portal={service.officialPortal} reviewed={service.lastVerified} sourceUrl={service.sourceUrl} />
    </main>
  );
}
