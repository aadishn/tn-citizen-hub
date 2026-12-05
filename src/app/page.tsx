import Link from "next/link";
import {
  FileText,
  GraduationCap,
  Compass,
} from "lucide-react";

import SearchBar from "@/components/SearchBar";
import StatsSection from "@/components/StatsSection";
import FeaturedServices from "@/components/FeaturedServices";
import FeaturedSchemes from "@/components/FeaturedSchemes";

export default function HomePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_35%)]" />

        <div className="relative max-w-6xl mx-auto px-6 py-24">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-none">
              TN Citizen Hub
            </h1>

            <p className="mt-6 text-xl text-blue-100 leading-relaxed">
              Discover Tamil Nadu Government
              Services, Schemes and Benefits
              through a citizen-first
              experience.
            </p>

            <SearchBar />

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/services"
                className="bg-white text-blue-700 px-6 py-3 rounded-xl font-medium hover:bg-blue-50 transition"
              >
                Explore Services
              </Link>

              <Link
                href="/schemes"
                className="bg-blue-500 px-6 py-3 rounded-xl font-medium hover:bg-blue-400 transition border border-blue-400"
              >
                Discover Benefits
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <StatsSection />

      {/* Featured Services */}
      <FeaturedServices />

      {/* Featured Schemes */}
      <FeaturedSchemes />

      {/* Discovery Paths */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="mb-8">
          <h2 className="text-3xl font-bold tracking-tight">
            Explore by Category
          </h2>

          <p className="mt-2 text-slate-600">
            Choose how you want to discover
            services and benefits.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Link
            href="/services"
            className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition border border-slate-200"
          >
            <FileText
              className="text-blue-600 mb-4"
              size={32}
            />

            <h2 className="text-xl font-semibold tracking-tight">
              Services
            </h2>

            <p className="mt-2 text-slate-600 leading-relaxed">
              Certificates, taxes,
              utilities, identity and
              citizen services.
            </p>
          </Link>

          <Link
            href="/schemes"
            className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition border border-slate-200"
          >
            <GraduationCap
              className="text-green-600 mb-4"
              size={32}
            />

            <h2 className="text-xl font-semibold tracking-tight">
              Schemes & Benefits
            </h2>

            <p className="mt-2 text-slate-600 leading-relaxed">
              Discover scholarships,
              subsidies and welfare
              programs.
            </p>
          </Link>

          <Link
            href="/life-events"
            className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition border border-slate-200"
          >
            <Compass
              className="text-purple-600 mb-4"
              size={32}
            />

            <h2 className="text-xl font-semibold tracking-tight">
              Life Events
            </h2>

            <p className="mt-2 text-slate-600 leading-relaxed">
              Find services based on
              situations and goals rather
              than departments.
            </p>
          </Link>
        </div>
      </section>
    </main>
  );
}