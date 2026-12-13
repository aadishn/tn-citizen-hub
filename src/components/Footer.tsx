import Link from "next/link";
import { type Locale, localizedHref, message } from "@/lib/i18n";

export default function Footer({ locale = "en" }: { locale?: Locale }) {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-8 md:flex-row md:justify-between md:gap-12">
        <div className="max-w-2xl">
          <p className="font-semibold text-slate-900">{message(locale, "TN Citizen Hub", "தமிழ்நாடு குடிமக்கள் வழிகாட்டி")}</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {message(locale, "An independent directory of government services and benefits, unaffiliated with the Government of Tamil Nadu. Confirm current eligibility, documents and application steps on the official portal linked in each guide.", "இது அரசுச் சேவைகள் மற்றும் பயன்களுக்கான சுயாதீன வழிகாட்டி; தமிழ்நாடு அரசுடன் தொடர்புடையது அல்ல. தற்போதைய தகுதி, ஆவணங்கள் மற்றும் விண்ணப்பிக்கும் வழிமுறைகளை ஒவ்வொரு வழிகாட்டியிலும் இணைக்கப்பட்டுள்ள அதிகாரப்பூர்வ இணையதளத்தில் உறுதிசெய்யவும்.")}
          </p>
        </div>
        <nav aria-label={message(locale, "Footer navigation", "அடிக்குறிப்பு வழிசெலுத்தல்")} className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-civic-700 md:shrink-0 md:flex-col md:gap-1">
          <Link href={localizedHref(locale, "/services/categories")} className="flex min-h-11 items-center hover:underline">{message(locale, "Service categories", "சேவை வகைகள்")}</Link>
          <Link href={localizedHref(locale, "/schemes/categories")} className="flex min-h-11 items-center hover:underline">{message(locale, "Scheme categories", "திட்ட வகைகள்")}</Link>
          <Link href={localizedHref(locale, "/search")} className="flex min-h-11 items-center hover:underline">{message(locale, "Search the directory", "வழிகாட்டியில் தேடுக")}</Link>
        </nav>
      </div>
    </footer>
  );
}
