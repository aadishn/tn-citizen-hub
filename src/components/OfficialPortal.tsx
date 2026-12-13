import { formatReviewDate, message, type Locale } from "@/lib/i18n";

interface Props {
  locale: Locale;
  portal: { name: string; url: string };
  reviewed: string;
  sourceUrl?: string;
  scheme?: boolean;
}

export default function OfficialPortal({ locale, portal, reviewed, sourceUrl, scheme = false }: Props) {
  return (
    <>
      <section aria-labelledby="portal-heading" className="mt-10 rounded-2xl border border-civic-800 bg-civic-900 p-6 text-white">
        <h2 id="portal-heading" className="text-xl font-semibold">{scheme
          ? message(locale, "Read the official scheme information", "திட்டத்தின் அதிகாரப்பூர்வத் தகவலைப் படிக்கவும்")
          : message(locale, "Continue on the official portal", "அதிகாரப்பூர்வ இணையதளத்தில் தொடரவும்")}</h2>
        <p className="mt-2 text-civic-100">{scheme
          ? message(locale, "Confirm current benefits, eligibility and how to apply with the department.", "தற்போதைய பயன்கள், தகுதி மற்றும் விண்ணப்பிக்கும் முறையைத் துறையிடம் உறுதிப்படுத்தவும்.")
          : message(locale, "Applications, fees and document submission are handled by the government portal.", "விண்ணப்பங்கள், கட்டணம் செலுத்துதல் மற்றும் ஆவணச் சமர்ப்பிப்பு அரசு இணையதளத்தில் நடைபெறும்.")}</p>
        <a href={portal.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex rounded-lg bg-gold px-5 py-3 font-bold text-civic-950 hover:bg-amber-200">
          {portal.name}<span className="sr-only"> {message(locale, "(opens in a new tab)", "(புதிய தாவலில் திறக்கும்)")}</span>
        </a>
        <p className="mt-3 break-words text-sm text-civic-100">{new URL(portal.url).hostname} · {message(locale, "Opens in a new tab", "புதிய தாவலில் திறக்கும்")}</p>
      </section>
      <p className="mt-6 text-sm text-slate-600">
        {message(locale, "Content reviewed: ", "உள்ளடக்க மதிப்பாய்வு: ")}<time dateTime={reviewed}>{formatReviewDate(reviewed, locale)}</time>.
        {" "}{message(locale, "Check the official portal for current details.", "தற்போதைய விவரங்களுக்கு அதிகாரப்பூர்வ இணையதளத்தைப் பார்க்கவும்.")}
      </p>
      {sourceUrl ? <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm text-civic-700 underline underline-offset-4">
        {message(locale, "Official source reference", "அதிகாரப்பூர்வ ஆதார இணைப்பு")}<span className="sr-only"> {message(locale, "(opens in a new tab)", "(புதிய தாவலில் திறக்கும்)")}</span>
      </a> : null}
    </>
  );
}
