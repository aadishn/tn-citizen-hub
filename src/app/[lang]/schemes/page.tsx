import type { Metadata } from "next";
import Link from "next/link";
import SchemeCard from "@/components/SchemeCard";
import { localizedHref, message } from "@/lib/i18n";
import { getSchemes, requireLocale } from "@/lib/localized-content";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = requireLocale((await params).lang);
  return { title: message(locale, "Schemes & Benefits", "திட்டங்கள் மற்றும் பயன்கள்"), description: message(locale, "Discover government schemes and benefits for Tamil Nadu residents, with eligibility summaries and official information links.", "தமிழ்நாடு மக்களுக்கான அரசுத் திட்டங்கள் மற்றும் பயன்களைத் தகுதிச் சுருக்கங்கள் மற்றும் அதிகாரப்பூர்வ இணைப்புகளுடன் அறியுங்கள்.") };
}

export default async function SchemesPage({ params }: PageProps) {
  const locale = requireLocale((await params).lang);
  const schemes = getSchemes(locale);
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">{message(locale, "Schemes & Benefits", "திட்டங்கள் மற்றும் பயன்கள்")}</h1>
          <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">{message(locale, `Explore ${schemes.length} schemes and benefits. Check the official guidelines for current eligibility and application details.`, `${schemes.length} திட்டங்கள் மற்றும் பயன்களை அறியுங்கள். தற்போதைய தகுதி மற்றும் விண்ணப்ப விவரங்களை அதிகாரப்பூர்வ வழிகாட்டுதல்களில் உறுதிசெய்யுங்கள்.`)}</p>
        </div>
        <Link href={localizedHref(locale, "/schemes/categories")} className="flex min-h-11 w-fit shrink-0 items-center rounded-xl border border-civic-200 bg-white px-4 py-3 text-sm font-medium text-civic-700 transition-colors hover:bg-civic-50">{message(locale, "Browse by category", "வகை வாரியாகக் காண்க")}</Link>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {schemes.map((item) => <SchemeCard key={item.id} scheme={item} locale={locale} />)}
      </div>
    </main>
  );
}
