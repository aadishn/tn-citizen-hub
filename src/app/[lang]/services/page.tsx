import type { Metadata } from "next";
import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";
import { localizedHref, message } from "@/lib/i18n";
import { getServices, requireLocale } from "@/lib/localized-content";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = requireLocale((await params).lang);
  return { title: message(locale, "Services", "சேவைகள்"), description: message(locale, "Browse citizen services for Tamil Nadu, including certificates, identity documents, taxes and utilities.", "சான்றிதழ்கள், அடையாள ஆவணங்கள், வரிகள் மற்றும் அத்தியாவசியச் சேவைகள் உள்ளிட்ட தமிழ்நாடு குடிமக்கள் சேவைகளை அறியுங்கள்.") };
}

export default async function ServicesPage({ params }: PageProps) {
  const locale = requireLocale((await params).lang);
  const services = getServices(locale);
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">{message(locale, "Services", "சேவைகள்")}</h1>
          <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">{message(locale, `Explore ${services.length} services, prepare your documents and continue to the relevant official portal.`, `${services.length} சேவைகளை அறிந்து, தேவையான ஆவணங்களைத் தயார் செய்து, தொடர்புடைய அதிகாரப்பூர்வ இணையதளத்தை அணுகுங்கள்.`)}</p>
        </div>
        <Link href={localizedHref(locale, "/services/categories")} className="flex min-h-11 w-fit shrink-0 items-center rounded-xl border border-civic-200 bg-white px-4 py-3 text-sm font-medium text-civic-700 transition-colors hover:bg-civic-50">{message(locale, "Browse by category", "வகை வாரியாகக் காண்க")}</Link>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((item) => <ServiceCard key={item.id} service={item} locale={locale} />)}
      </div>
    </main>
  );
}
