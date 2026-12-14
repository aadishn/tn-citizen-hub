import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { slugifyCategory } from "@/lib/categories";
import { getSchemes, getCategoryLabel, requireLocale } from "@/lib/localized-content";
import { localizedHref, message } from "@/lib/i18n";
import OfficialPortal from "@/components/OfficialPortal";

type PageProps = { params: Promise<{ lang: string; slug: string }> };
export function generateStaticParams() { return getSchemes("en").map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale = requireLocale(lang);
  const scheme = getSchemes(locale).find((item) => item.slug === slug);
  if (!scheme) notFound();
  return { title: scheme.name, description: scheme.benefit };
}
export default async function SchemeDetailPage({ params }: PageProps) {
  const { lang, slug } = await params;
  const locale = requireLocale(lang);
  const scheme = getSchemes(locale).find((item) => item.slug === slug);
  if (!scheme) notFound();
  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <nav aria-label={message(locale, "Breadcrumb", "பக்க வழித்தடம்")} className="mb-8 text-sm text-slate-600">
        <ol className="flex flex-wrap gap-2">
          <li><Link href={localizedHref(locale, "/schemes")} className="underline underline-offset-4">{message(locale, "Schemes", "திட்டங்கள்")}</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href={localizedHref(locale, `/schemes/category/${slugifyCategory(scheme.category)}`)} className="underline underline-offset-4">{getCategoryLabel(locale, scheme.category)}</Link></li>
          <li aria-hidden="true">/</li><li aria-current="page">{scheme.name}</li>
        </ol>
      </nav>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{scheme.name}</h1>
      <p className="mt-4 text-lg text-slate-600">{scheme.benefit}</p>
      <p className="mt-4 font-medium text-slate-700">{message(locale, "Beneficiaries: ", "பயனாளிகள்: ")}{scheme.beneficiary}</p>
      <section aria-labelledby="eligibility-heading" className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 id="eligibility-heading" className="text-xl font-semibold">{message(locale, "Eligibility overview", "தகுதிச் சுருக்கம்")}</h2>
        {scheme.eligibility.length > 0 ? <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-700">
          {scheme.eligibility.map((item) => <li key={item}>{item}</li>)}
        </ul> : <p className="mt-3 text-slate-600">{message(locale, "Refer to the official scheme guidelines.", "திட்டத்தின் அதிகாரப்பூர்வ வழிகாட்டுதல்களைப் பார்க்கவும்.")}</p>}
        <p className="mt-4 text-sm text-slate-600">{message(locale, "This summary does not determine eligibility. The department’s current guidelines and application process apply.", "இந்தச் சுருக்கம் தகுதியை நிர்ணயிக்காது. துறையின் தற்போதைய வழிகாட்டுதல்களும் விண்ணப்ப நடைமுறையும் பொருந்தும்.")}</p>
      </section>
      <section aria-labelledby="documents-heading" className="mt-8">
        <h2 id="documents-heading" className="text-xl font-semibold">{message(locale, "Documents usually required", "பொதுவாகத் தேவைப்படும் ஆவணங்கள்")}</h2>
        {scheme.documents.length > 0 ? <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-700">
          {scheme.documents.map((document) => <li key={document}>{document}</li>)}
        </ul> : <p className="mt-3 text-slate-600">{message(locale, "Check the official guidelines for the documents needed for your application.", "உங்கள் விண்ணப்பத்திற்குத் தேவையான ஆவணங்களை அதிகாரப்பூர்வ வழிகாட்டுதல்களில் சரிபார்க்கவும்.")}</p>}
      </section>
      <OfficialPortal locale={locale} portal={scheme.officialPortal} reviewed={scheme.lastVerified} sourceUrl={scheme.sourceUrl} scheme />
    </main>
  );
}
