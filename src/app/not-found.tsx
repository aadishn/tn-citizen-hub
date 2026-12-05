import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20">
      <p className="text-sm font-semibold text-blue-700">Page not found</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight">Let’s help you find your way</h1>
      <p className="mt-4 text-lg leading-relaxed text-slate-600">
        This page is unavailable. Search the directory or browse services and benefits to find what you need.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/search" className="rounded-xl bg-blue-700 px-5 py-3 font-medium text-white hover:bg-blue-800">Search the directory</Link>
        <Link href="/" className="rounded-xl border border-slate-300 bg-white px-5 py-3 font-medium text-slate-700 hover:bg-slate-100">Return home</Link>
      </div>
    </main>
  );
}
