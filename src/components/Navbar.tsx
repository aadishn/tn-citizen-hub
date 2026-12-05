"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Landmark } from "lucide-react";

const links = [
  { href: "/services", label: "Services" },
  { href: "/schemes", label: "Schemes" },
  { href: "/life-events", label: "Life Events" },
  { href: "/search", label: "Search" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <Link
          href="/"
          className="flex min-h-11 w-fit shrink-0 items-center gap-2 text-xl font-bold text-blue-700"
        >
          <Landmark size={24} aria-hidden="true" />
          <span>TN Citizen Hub</span>
        </Link>

        <nav aria-label="Main navigation" className="grid grid-cols-2 gap-x-2 gap-y-1 text-sm font-medium sm:flex sm:flex-wrap sm:justify-end">
          {links.map(({ href, label }) => {
            const isCurrentPage = pathname === href;
            const isCurrentSection = isCurrentPage || pathname.startsWith(`${href}/`);

            return (
              <Link
                key={href}
                href={href}
                aria-current={isCurrentPage ? "page" : isCurrentSection ? "location" : undefined}
                className={`flex min-h-11 items-center rounded-lg px-3 transition-colors ${
                  isCurrentSection
                    ? "bg-blue-50 font-semibold text-blue-800"
                    : "text-slate-700 hover:bg-slate-100 hover:text-blue-700"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
