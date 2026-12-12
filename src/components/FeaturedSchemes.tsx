import Link from "next/link";
import { featuredSchemes } from "@/data/featured";
import { type Locale, localizedHref, message } from "@/lib/i18n";
import { getSchemes } from "@/lib/localized-content";

export default function FeaturedSchemes({ locale = "en" }: { locale?: Locale }) {
  const featured = getSchemes(locale).filter((item) => featuredSchemes.includes(item.id));
  return (
    <section className="mx-auto max-w-6xl px-6 pb-16">
      <div className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight">{message(locale, "Popular Schemes", "முக்கிய திட்டங்கள்")}</h2>
        <p className="mt-2 text-slate-600">{message(locale, "Explore government schemes and benefits.", "அரசுத் திட்டங்கள் மற்றும் பயன்களை அறியுங்கள்.")}</p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {featured.map((item) => (
          <Link key={item.id} href={localizedHref(locale, `/schemes/${item.slug}`)} className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:shadow-lg">
            <h3 className="font-semibold">{item.name}</h3>
            <p className="mt-2 text-base leading-relaxed text-slate-600">{item.benefit}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
