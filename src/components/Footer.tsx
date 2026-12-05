import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-8 md:flex-row md:justify-between md:gap-12">
        <div className="max-w-2xl">
          <p className="font-semibold text-slate-900">TN Citizen Hub</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            An independent directory of government services and benefits, unaffiliated with the Government of Tamil Nadu.
            Confirm current eligibility, documents and application steps on the official portal linked in each guide.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-blue-700 md:shrink-0 md:flex-col md:gap-1">
          <Link href="/services/categories" className="flex min-h-11 items-center hover:underline">Service categories</Link>
          <Link href="/schemes/categories" className="flex min-h-11 items-center hover:underline">Scheme categories</Link>
          <Link href="/search" className="flex min-h-11 items-center hover:underline">Search the directory</Link>
        </nav>
      </div>
    </footer>
  );
}
