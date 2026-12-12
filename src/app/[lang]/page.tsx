import type { Metadata } from "next";
import Link from "next/link";
import { FileText, GraduationCap, Compass } from "lucide-react";
import SearchBar from "@/components/SearchBar";
import StatsSection from "@/components/StatsSection";
import FeaturedServices from "@/components/FeaturedServices";
import FeaturedSchemes from "@/components/FeaturedSchemes";
import { localizedHref, message } from "@/lib/i18n";
import { requireLocale } from "@/lib/localized-content";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = requireLocale((await params).lang);
  return {
    title: message(locale, "TN Citizen Hub", "தமிழ்நாடு குடிமக்கள் வழிகாட்டி"),
    description: message(locale, "Discover Tamil Nadu government services, schemes and benefits through an independent citizen guide.", "தமிழ்நாடு அரசுச் சேவைகள், திட்டங்கள் மற்றும் பயன்களை சுயாதீன குடிமக்கள் வழிகாட்டி மூலம் அறியுங்கள்."),
  };
}

export default async function HomePage({ params }: PageProps) {
  const locale = requireLocale((await params).lang);
  const discoveryPaths = [
    { href: "/services", Icon: FileText, color: "text-blue-600", title: message(locale, "Services", "சேவைகள்"), description: message(locale, "Certificates, taxes, utilities, identity and citizen services.", "சான்றிதழ்கள், வரிகள், அத்தியாவசியச் சேவைகள், அடையாள ஆவணங்கள் மற்றும் குடிமக்கள் சேவைகள்.") },
    { href: "/schemes", Icon: GraduationCap, color: "text-green-600", title: message(locale, "Schemes & Benefits", "திட்டங்கள் மற்றும் பயன்கள்"), description: message(locale, "Discover scholarships, subsidies and welfare programs.", "கல்வி உதவித்தொகைகள், மானியங்கள் மற்றும் நலத்திட்டங்களை அறியுங்கள்.") },
    { href: "/life-events", Icon: Compass, color: "text-purple-600", title: message(locale, "Life Events", "வாழ்க்கை நிகழ்வுகள்"), description: message(locale, "Find services based on your situation and goals.", "உங்கள் சூழ்நிலை மற்றும் தேவைகளுக்கு ஏற்ற சேவைகளைக் கண்டறியுங்கள்.") },
  ];

  return (
    <main>
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_35%)]" />
        <div className="relative mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-extrabold tracking-tight leading-snug md:text-6xl">{message(locale, "TN Citizen Hub", "தமிழ்நாடு குடிமக்கள் வழிகாட்டி")}</h1>
            <p className="mt-6 text-xl leading-relaxed text-blue-100">{message(locale, "Discover Tamil Nadu government services, schemes and benefits through a citizen-first experience.", "தமிழ்நாடு அரசுச் சேவைகள், திட்டங்கள் மற்றும் பயன்களை எளிதாகக் கண்டறியுங்கள்.")}</p>
            <SearchBar locale={locale} />
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href={localizedHref(locale, "/services")} className="rounded-xl bg-white px-6 py-3 font-medium text-blue-700 transition hover:bg-blue-50">{message(locale, "Explore Services", "சேவைகளை அறியுங்கள்")}</Link>
              <Link href={localizedHref(locale, "/schemes")} className="rounded-xl border border-blue-400 bg-blue-500 px-6 py-3 font-medium transition hover:bg-blue-400">{message(locale, "Discover Benefits", "பயன்களை அறியுங்கள்")}</Link>
            </div>
          </div>
        </div>
      </section>
      <StatsSection locale={locale} />
      <FeaturedServices locale={locale} />
      <FeaturedSchemes locale={locale} />
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="mb-8">
          <h2 className="text-3xl font-bold tracking-tight">{message(locale, "Ways to Explore", "கண்டறியும் வழிகள்")}</h2>
          <p className="mt-2 text-slate-600">{message(locale, "Choose how you want to discover services and benefits.", "சேவைகள் மற்றும் பயன்களைக் கண்டறிய உங்களுக்கு ஏற்ற வழியைத் தேர்ந்தெடுங்கள்.")}</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {discoveryPaths.map(({ href, Icon, color, title, description }) => (
            <Link key={href} href={localizedHref(locale, href)} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <Icon className={`${color} mb-4`} size={32} aria-hidden="true" />
              <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{description}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
