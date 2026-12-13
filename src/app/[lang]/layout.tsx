import type { Metadata } from "next";
import { Manrope, Noto_Sans_Tamil, Noto_Serif_Tamil, Source_Serif_4 } from "next/font/google";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { locales, message } from "@/lib/i18n";
import { requireLocale } from "@/lib/localized-content";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const tamilSans = Noto_Sans_Tamil({ subsets: ["tamil"], variable: "--font-tamil-sans", display: "swap" });
const sourceSerif = Source_Serif_4({ subsets: ["latin"], variable: "--font-source-serif", display: "swap", preload: false });
const tamilSerif = Noto_Serif_Tamil({ subsets: ["tamil"], variable: "--font-tamil-serif", display: "swap", preload: false });

type LayoutProps = { children: React.ReactNode; params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
  const locale = requireLocale((await params).lang);
  return {
    title: message(locale, "TN Citizen Hub", "தமிழ்நாடு குடிமக்கள் வழிகாட்டி"),
    description: message(locale,
      "An independent directory to discover Tamil Nadu government services, schemes and benefits, with links to official portals.",
      "தமிழ்நாடு அரசுச் சேவைகள், திட்டங்கள் மற்றும் பயன்களை அதிகாரப்பூர்வ இணையதள இணைப்புகளுடன் அறிய உதவும் சுயாதீன வழிகாட்டி."),
    icons: { icon: "/icon.svg" },
  };
}

export default async function RootLayout({ children, params }: LayoutProps) {
  const locale = requireLocale((await params).lang);
  return (
    <html lang={locale} className={`${manrope.variable} ${tamilSans.variable} ${sourceSerif.variable} ${tamilSerif.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <a href="#main-content" className="skip-link fixed left-4 top-4 z-[100] rounded-lg bg-gold px-4 py-3 font-bold text-civic-950">
          {message(locale, "Skip to main content", "முதன்மை உள்ளடக்கத்திற்குச் செல்க")}
        </a>
        <Navbar locale={locale} />
        <div id="main-content" tabIndex={-1} className="w-full flex-1">{children}</div>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
