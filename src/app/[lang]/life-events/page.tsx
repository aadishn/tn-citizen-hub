import type { Metadata } from "next";
import LifeEventCard from "@/components/LifeEventCard";
import { message } from "@/lib/i18n";
import { getLifeEvents, requireLocale } from "@/lib/localized-content";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = requireLocale((await params).lang);
  return { title: message(locale, "Life Events", "வாழ்க்கை நிகழ்வுகள்"), description: message(locale, "Discover government services and schemes based on life situations.", "வாழ்க்கைச் சூழ்நிலைகளுக்கு ஏற்ற அரசுச் சேவைகள் மற்றும் திட்டங்களைக் கண்டறியுங்கள்.") };
}

export default async function LifeEventsPage({ params }: PageProps) {
  const locale = requireLocale((await params).lang);
  return (
    <main className="ledger-guide mx-auto max-w-6xl px-6 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{message(locale, "Life Events", "வாழ்க்கை நிகழ்வுகள்")}</h1>
        <p className="mt-3 text-lg leading-relaxed text-slate-600">{message(locale, "Find services and benefits based on your situation rather than navigating government departments.", "அரசுத் துறைகளைத் தேடுவதற்குப் பதிலாக உங்கள் வாழ்க்கைச் சூழ்நிலைக்கு ஏற்ற சேவைகள் மற்றும் பயன்களைக் கண்டறியுங்கள்.")}</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {getLifeEvents(locale).map((lifeEvent) => <LifeEventCard key={lifeEvent.id} lifeEvent={lifeEvent} locale={locale} />)}
      </div>
    </main>
  );
}
