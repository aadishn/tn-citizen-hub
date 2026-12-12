import Link from "next/link";
import { featuredServices } from "@/data/featured";
import { type Locale, localizedHref, message } from "@/lib/i18n";
import { getServices } from "@/lib/localized-content";

export default function FeaturedServices({ locale = "en" }: { locale?: Locale }) {
  const featured = getServices(locale).filter((item) => featuredServices.includes(item.id));
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight">{message(locale, "Popular Services", "முக்கிய சேவைகள்")}</h2>
        <p className="mt-2 text-slate-600">{message(locale, "A selection of services to help you get started.", "நீங்கள் தொடங்க உதவும் சில முக்கிய சேவைகள்.")}</p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {featured.map((item) => (
          <Link key={item.id} href={localizedHref(locale, `/services/${item.slug}`)} className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:shadow-lg">
            <h3 className="font-semibold">{item.name}</h3>
            <p className="mt-2 text-base leading-relaxed text-slate-600">{item.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
