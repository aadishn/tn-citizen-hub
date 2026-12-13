import Image from "next/image";
import { message, type Locale } from "@/lib/i18n";

interface GuidePhoto {
  file: string;
  width: number;
  height: number;
  caption: [string, string];
  alt: [string, string];
  author: string;
  source: string;
  license: "BY 4.0" | "BY-SA 4.0" | "BY-SA 3.0";
  licensePath: string;
}

const photos: Readonly<Record<string, GuidePhoto>> = {
  "going-to-college": {
    file: "guindy-campus.jpg", width: 720, height: 540,
    caption: ["College of Engineering, Guindy", "கிண்டி பொறியியல் கல்லூரி"],
    alt: ["Main building at the College of Engineering campus in Guindy, Chennai", "சென்னை கிண்டி பொறியியல் கல்லூரி வளாகத்தின் முதன்மைக் கட்டிடம்"],
    author: "N. Vivekananthamoorthy",
    source: "College_of_Engineering,_Gunndy,_Chennai,_India.jpg",
    license: "BY 4.0", licensePath: "by/4.0",
  },
  "starting-first-job": {
    file: "tidel-park.jpg", width: 720, height: 405,
    caption: ["TIDEL Park, Chennai", "டைடல் பூங்கா, சென்னை"],
    alt: ["TIDEL Park and nearby office buildings seen from Thiruvanmiyur station", "திருவான்மியூர் நிலையத்திலிருந்து தெரியும் டைடல் பூங்காவும் அருகிலுள்ள அலுவலகக் கட்டிடங்களும்"],
    author: "Shanmugamp7",
    source: "Tidel_park,_Chennai.jpg",
    license: "BY-SA 4.0", licensePath: "by-sa/4.0",
  },
  "buying-property": {
    file: "chennai-housing.jpg", width: 720, height: 405,
    caption: ["Residential buildings, Chennai", "குடியிருப்புக் கட்டிடங்கள், சென்னை"],
    alt: ["Apartment buildings in a residential development in Chennai", "சென்னையில் உள்ள ஒரு குடியிருப்பு வளாகத்தின் அடுக்குமாடிக் கட்டிடங்கள்"],
    author: "Ajayy99",
    source: "Dlf_garden_city.jpg",
    license: "BY-SA 3.0", licensePath: "by-sa/3.0",
  },
};

export default function LifeEventPhoto({ slug, locale }: { slug: string; locale: Locale }) {
  const photo = photos[slug];
  if (!photo) return null;
  return (
    <figure className="w-full max-w-80 overflow-hidden rounded-xl border border-civic-200 bg-civic-900 text-white">
      <Image
        src={`/images/${photo.file}`}
        width={photo.width}
        height={photo.height}
        sizes="(max-width: 367px) calc(100vw - 48px), 320px"
        alt={message(locale, ...photo.alt)}
        className="aspect-[2.4] w-full object-cover"
      />
      <figcaption className="px-3 py-2 text-xs leading-relaxed">
        <span className="block font-semibold">{message(locale, ...photo.caption)}</span>
        <span className="text-civic-100">
          <a className="underline underline-offset-2" href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(photo.source)}`}>{photo.author}</a>
          {" · "}
          <a className="underline underline-offset-2" href={`https://creativecommons.org/licenses/${photo.licensePath}/`}>CC {photo.license}</a>
        </span>
      </figcaption>
    </figure>
  );
}
