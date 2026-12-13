import Image from "next/image";
import { categoryPhotos } from "@/lib/category-photos";
import { message, type Locale } from "@/lib/i18n";

export default function CategoryPhoto({ category, locale, thumbnail = false }: {
  category: string;
  locale: Locale;
  thumbnail?: boolean;
}) {
  const photo = categoryPhotos[category];
  if (!photo) return null;

  const image = (
    <div className={`relative overflow-hidden bg-civic-100 ${thumbnail ? "h-20 w-24 shrink-0 rounded-lg" : "aspect-[2.4]"}`}>
      <Image
        src={`/images/categories/${photo.file}.jpg`}
        fill
        sizes={thumbnail ? "96px" : "(max-width: 367px) calc(100vw - 48px), 320px"}
        className="object-cover"
        alt=""
      />
    </div>
  );

  if (thumbnail) return image;

  return (
    <figure className="w-full max-w-80 overflow-hidden rounded-xl border border-civic-200 bg-civic-900 text-white">
      {image}
      <figcaption className="px-3 py-2 text-xs leading-relaxed">
        <span className="block font-semibold">{photo.place[locale]}</span>
        <span className="text-civic-100">
          <a className="underline underline-offset-2" href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(photo.source)}`}>{photo.author}</a>
          {" · "}
          {photo.license === "public-domain"
            ? message(locale, "Public domain", "பொதுக் களம்")
            : <a className="underline underline-offset-2" href={`https://creativecommons.org/licenses/${photo.license}/`}>{photo.license === "by-sa/3.0" ? "CC BY-SA 3.0" : "CC BY-SA 4.0"}</a>}
        </span>
      </figcaption>
    </figure>
  );
}
