import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";

import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "TN Citizen Hub",
  description:
    "An independent directory to discover Tamil Nadu government services, schemes and benefits, with links to official portals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${GeistSans.className} flex min-h-screen flex-col bg-slate-50 text-slate-900 antialiased`}>
        <a
          href="#main-content"
          className="skip-link fixed left-4 top-4 z-[100] rounded-lg bg-blue-700 px-4 py-3 font-medium text-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <div id="main-content" tabIndex={-1} className="w-full flex-1">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
