import Form from "next/form";
import { Search } from "lucide-react";
import { type Locale, localizedHref, message } from "@/lib/i18n";

interface SearchBarProps {
  initialQuery?: string;
  locale?: Locale;
}

export default function SearchBar({ initialQuery = "", locale = "en" }: SearchBarProps) {
  return (
    <Form action={localizedHref(locale, "/search")} role="search" aria-label={message(locale, "Search the directory", "வழிகாட்டியில் தேடுக")} className="mt-6 max-w-2xl">
      <label className="sr-only" htmlFor="directory-search">{message(locale, "Search services, schemes and life events", "சேவைகள், திட்டங்கள் மற்றும் வாழ்க்கை நிகழ்வுகளைத் தேடுக")}</label>
      <div className="flex flex-col gap-2 rounded-xl border border-slate-300 bg-white p-1.5 shadow-sm sm:flex-row">
        <div className="relative flex-1">
          <Search size={20} aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
          <input key={`${locale}-${initialQuery}`} id="directory-search" name="q" type="search" defaultValue={initialQuery} maxLength={200}
            placeholder={message(locale, "Try income proof or college fees", "வருமானச் சான்று அல்லது கல்லூரிக் கட்டணம்")}
            className="min-h-14 w-full rounded-lg bg-white py-3 pl-12 pr-4 text-base text-slate-900 placeholder:text-slate-500" />
        </div>
        <button type="submit" className="min-h-12 rounded-lg border border-civic-700 bg-civic-700 px-6 py-3 font-semibold text-white transition-colors hover:bg-civic-800">
          {message(locale, "Search", "தேடுக")}
        </button>
      </div>
    </Form>
  );
}
