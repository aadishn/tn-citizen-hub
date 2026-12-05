import Link from "next/link";
import { GraduationCap } from "lucide-react";
import type { Scheme } from "@/types/content";

export default function SchemeCard({ scheme }: { scheme: Scheme }) {
  return (
    <Link
      href={`/schemes/${scheme.slug}`}
      className="block h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-green-300 hover:shadow-md"
    >
      <div className="space-y-4">
        <GraduationCap size={24} className="text-green-700" aria-hidden="true" />
        <span className="inline-flex rounded-full bg-green-100 px-3 py-1 text-sm text-green-800">
          {scheme.category}
        </span>
        <h2 className="text-lg font-semibold tracking-tight">{scheme.name}</h2>
        <p className="text-base text-slate-600">{scheme.benefit}</p>
        <p className="text-sm text-slate-500">For {scheme.beneficiary}</p>
      </div>
    </Link>
  );
}
