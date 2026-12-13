import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LifeEventPhoto from "@/components/LifeEventPhoto";
import ServiceCard from "@/components/ServiceCard";
import SchemeCard from "@/components/SchemeCard";
import { getLifeEvents, getServices, getSchemes, requireLocale } from "@/lib/localized-content";
import { localizedHref, message } from "@/lib/i18n";

type PageProps = { params: Promise<{ lang: string; slug: string }> };
export function generateStaticParams() { return getLifeEvents("en").map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  const event = getLifeEvents(requireLocale(lang)).find((item) => item.slug === slug);
  if (!event) notFound();
  return { title: event.title, description: event.description };
}
export default async function LifeEventDetailPage({ params }: PageProps) {
  const { lang, slug } = await params;
  const locale = requireLocale(lang);
  const event = getLifeEvents(locale).find((item) => item.slug === slug);
  if (!event) notFound();
  const services = getServices(locale);
  const schemes = getSchemes(locale);
  const relatedServices = event.services.flatMap((id) => services.filter((item) => item.id === id));
  const relatedSchemes = event.schemes.flatMap((id) => schemes.filter((item) => item.id === id));
  return (
    <main className="ledger-guide mx-auto max-w-6xl px-6 py-12">
      <nav aria-label={message(locale, "Breadcrumb", "பக்க வழித்தடம்")} className="mb-8 text-sm text-slate-600">
        <ol className="flex flex-wrap gap-2">
          <li><Link href={localizedHref(locale, "/life-events")} className="underline underline-offset-4">{message(locale, "Life events", "வாழ்க்கை நிகழ்வுகள்")}</Link></li>
          <li aria-hidden="true">/</li><li aria-current="page">{event.title}</li>
        </ol>
      </nav>
      <div className="flex flex-wrap items-center gap-x-12 gap-y-5">
        <div className="min-w-0 flex-[1_1_20rem]">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{event.title}</h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-600">{event.description}</p>
        </div>
        <LifeEventPhoto slug={slug} locale={locale} />
      </div>
      <section aria-labelledby="services-heading" className="mt-10">
        <h2 id="services-heading" className="mb-5 text-2xl font-semibold tracking-tight">{message(locale, "Services to explore", "தொடர்புடைய சேவைகள்")}</h2>
        {relatedServices.length > 0 ? <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {relatedServices.map((service) => <ServiceCard key={service.id} service={service} locale={locale} />)}
        </div> : <p className="text-slate-600">{message(locale, "No services are listed for this event yet.", "இந்த நிகழ்விற்கான சேவைகள் இன்னும் பட்டியலிடப்படவில்லை.")} <Link href={localizedHref(locale, "/services")} className="text-civic-700 underline">{message(locale, "Browse all services", "அனைத்துச் சேவைகளையும் காண்க")}</Link>.</p>}
      </section>
      {relatedSchemes.length > 0 ? <section aria-labelledby="schemes-heading" className="mt-12">
        <h2 id="schemes-heading" className="mb-5 text-2xl font-semibold tracking-tight">{message(locale, "Schemes to explore", "தொடர்புடைய திட்டங்கள்")}</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {relatedSchemes.map((scheme) => <SchemeCard key={scheme.id} scheme={scheme} locale={locale} />)}
        </div>
      </section> : null}
      <p className="mt-10 text-sm text-slate-600">{message(locale, "Use these links as a starting point. Confirm current requirements and eligibility on each official portal.", "இந்த இணைப்புகளைத் தொடக்க வழிகாட்டியாகப் பயன்படுத்தவும். தற்போதைய தேவைகளையும் தகுதியையும் ஒவ்வொரு அதிகாரப்பூர்வ இணையதளத்திலும் உறுதிப்படுத்தவும்.")}</p>
    </main>
  );
}
