import services from "@/data/services.json";
import schemes from "@/data/schemes.json";
import lifeEvents from "@/data/life-events.json";
import { type Locale, message } from "@/lib/i18n";

export default function StatsSection({ locale = "en" }: { locale?: Locale }) {
  const portalCount = new Set([...services, ...schemes].map((item) => new URL(item.officialPortal.url).hostname)).size;
  const stats = [
    { label: message(locale, "Services", "சேவைகள்"), value: services.length },
    { label: message(locale, "Schemes", "திட்டங்கள்"), value: schemes.length },
    { label: message(locale, "Life events", "வாழ்க்கை நிகழ்வுகள்"), value: lifeEvents.length },
    { label: message(locale, "Official portal domains", "அதிகாரப்பூர்வ இணையதள முகவரிகள்"), value: portalCount },
  ];
  return (
    <section aria-label={message(locale, "Directory at a glance", "வழிகாட்டி ஒரு பார்வை")} className="border-y border-slate-200 bg-white">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-10 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col text-center">
            <dt className="order-2 mt-2 text-slate-600">{stat.label}</dt>
            <dd className="text-3xl font-bold text-civic-600">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
