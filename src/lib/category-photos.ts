import type { Locale } from "@/lib/i18n";

interface CategoryPhoto {
  file: string;
  place: Record<Locale, string>;
  source: string;
  author: string;
  license: "public-domain" | "by-sa/3.0" | "by-sa/4.0";
}

const photos = {
  certificates: {
    file: "madurai-collectorate",
    place: { en: "Madurai Collectorate", ta: "மதுரை மாவட்ட ஆட்சியர் அலுவலகம்" },
    source: "Maduraicollectorate.JPG",
    author: "Theni.M.Subramani",
    license: "public-domain",
  },
  taxes: {
    file: "coimbatore-town-hall",
    place: { en: "Town Hall, Coimbatore", ta: "நகர மண்டபம், கோயம்புத்தூர்" },
    source: "Town_Hall,_Coimbatore.jpg",
    author: "Arunram",
    license: "by-sa/3.0",
  },
  identity: {
    file: "ooty-post-office",
    place: { en: "Post office, Udhagamandalam", ta: "அஞ்சல் அலுவலகம், உதகமண்டலம்" },
    source: "India_Post_office_in_Ooty.jpg",
    author: "Subhashish Panigrahi",
    license: "by-sa/4.0",
  },
  "land-records": {
    file: "nilgiris-fields",
    place: { en: "Fields at Marlimund, the Nilgiris", ta: "மார்லிமண்ட் வயல்வெளிகள், நீலகிரி" },
    source: "Fields_Hazy_Mountains_Marlimund_Ooty_Nilgiris_Aug25_A7CR_07258.jpg",
    author: "Timothy A. Gonsalves",
    license: "by-sa/4.0",
  },
  education: {
    file: "nit-trichy",
    place: { en: "NIT Tiruchirappalli", ta: "தேசியத் தொழில்நுட்பக் கழகம், திருச்சிராப்பள்ளி" },
    source: "National_Institute_of_Technology,_Trichy.jpg",
    author: "Aruna",
    license: "by-sa/3.0",
  },
  "skill-development": {
    file: "vit-vellore",
    place: { en: "Vellore Institute of Technology", ta: "வேலூர் தொழில்நுட்பக் கழகம்" },
    source: "Main_administrative_building,_Vellore_Institute_of_Technology.jpg",
    author: "Yogesh ny",
    license: "by-sa/3.0",
  },
  agriculture: {
    file: "kanyakumari-paddy",
    place: { en: "Paddy fields, Kanyakumari district", ta: "நெல் வயல்கள், கன்னியாகுமரி மாவட்டம்" },
    source: "Paddy_fields_at_Kanyakumari_district.jpg",
    author: "Arunpnair 787",
    license: "by-sa/4.0",
  },
} satisfies Record<string, CategoryPhoto>;

export const categoryPhotos: Readonly<Partial<Record<string, CategoryPhoto>>> = {
  ...photos,
  employment: photos["skill-development"],
  "food-and-civil-supplies": photos.agriculture,
};
