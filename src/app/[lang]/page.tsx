import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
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
    { href: "/services", Icon: FileText, color: "border-t-civic-700 bg-civic-50 text-civic-800", title: message(locale, "Services", "சேவைகள்"), description: message(locale, "Certificates, taxes, utilities, identity and citizen services.", "சான்றிதழ்கள், வரிகள், அத்தியாவசியச் சேவைகள், அடையாள ஆவணங்கள் மற்றும் குடிமக்கள் சேவைகள்.") },
    { href: "/schemes", Icon: GraduationCap, color: "border-t-gold bg-amber-50 text-amber-900", title: message(locale, "Schemes & Benefits", "திட்டங்கள் மற்றும் பயன்கள்"), description: message(locale, "Discover scholarships, subsidies and welfare programs.", "கல்வி உதவித்தொகைகள், மானியங்கள் மற்றும் நலத்திட்டங்களை அறியுங்கள்.") },
    { href: "/life-events", Icon: Compass, color: "border-t-terracotta bg-orange-50 text-terracotta", title: message(locale, "Life Events", "வாழ்க்கை நிகழ்வுகள்"), description: message(locale, "Find services based on your situation and goals.", "உங்கள் சூழ்நிலை மற்றும் தேவைகளுக்கு ஏற்ற சேவைகளைக் கண்டறியுங்கள்.") },
  ];

  return (
    <main>
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-6 pt-10 pb-8 md:grid-cols-[minmax(0,1fr)_minmax(0,320px)] md:gap-12 md:pt-14">
        <div>
          <p className="mb-3 text-sm font-extrabold text-terracotta">{message(locale, "Independent guide to Tamil Nadu public services", "தமிழ்நாடு அரசுச் சேவைகளுக்கான சுயாதீன வழிகாட்டி")}</p>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">{message(locale, "Find a service or scheme", "சேவை அல்லது திட்டத்தைக் கண்டறியுங்கள்")}</h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">{message(locale, "Look up a certificate, find support for college, or plan your next step.", "சான்றிதழ்களைத் தேடுங்கள், கல்லூரிப் படிப்புக்கான உதவிகளைக் கண்டறியுங்கள் அல்லது அடுத்த படியைத் திட்டமிடுங்கள்.")}</p>
          <SearchBar locale={locale} />
        </div>
        <figure className="overflow-hidden rounded-xl border border-civic-200 bg-civic-900 text-white">
          <Image src="/images/egmore-museum.jpg" width={960} height={720} sizes="(min-width: 768px) 320px, 100vw"
            className="aspect-[2.4] w-full object-cover object-[center_45%]"
            alt={message(locale, "The terracotta façade of the Government Museum in Egmore, Chennai", "சென்னை எழும்பூர் அரசு அருங்காட்சியகத்தின் செந்நிற முகப்பு")} />
          <figcaption className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-3 py-2 text-xs">
            <span>{message(locale, "Government Museum, Chennai", "அரசு அருங்காட்சியகம், சென்னை")}</span>
            <a className="text-civic-100 underline underline-offset-2" href="https://commons.wikimedia.org/wiki/File:Building_of_Chennai_Egmore_Museum.jpg">
              {message(locale, "Photo credit", "பட உதவி")}
            </a>
          </figcaption>
        </figure>
      </section>
      <section className="mx-auto max-w-6xl px-6 pb-10">
        <div className="mb-8">
          <h2 className="text-3xl font-bold tracking-tight">{message(locale, "Browse the guide", "கண்டறியும் வழிகள்")}</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {discoveryPaths.map(({ href, Icon, color, title, description }) => (
            <Link key={href} href={localizedHref(locale, href)} className={`rounded-xl border border-slate-200 border-t-4 p-5 transition hover:-translate-y-0.5 hover:shadow-md ${color}`}>
              <Icon className="mb-3" size={32} aria-hidden="true" />
              <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{description}</p>
            </Link>
          ))}
          <figure className="flex items-center overflow-hidden rounded-xl border border-civic-200 bg-[#08221b] lg:order-first">
            <Image
              src="/images/tnhub-portfolio-cover.jpg"
              width={1400}
              height={933}
              sizes="(min-width: 1152px) 260px, (min-width: 1024px) 24vw, (min-width: 640px) 46vw, calc(100vw - 48px)"
              className="h-auto w-full"
              alt={message(locale, "TN Citizen Hub portfolio illustration with a green map of Tamil Nadu, location pins and paper sheets", "தமிழ்நாட்டின் பச்சை வரைபடம், இடக் குறியீடுகள் மற்றும் காகிதத் தாள்களுடன் தமிழ்நாடு குடிமக்கள் வழிகாட்டியின் படைப்பு")}
            />
          </figure>
        </div>
      </section>
      <StatsSection locale={locale} />
      <FeaturedServices locale={locale} />
      <FeaturedSchemes locale={locale} />
    </main>
  );
}
