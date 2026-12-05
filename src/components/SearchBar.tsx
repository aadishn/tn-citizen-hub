import Form from "next/form";
import { Search } from "lucide-react";

interface SearchBarProps {
  initialQuery?: string;
}

export default function SearchBar({ initialQuery = "" }: SearchBarProps) {
  return (
    <Form action="/search" role="search" aria-label="Search the directory" className="mt-8 max-w-2xl">
      <label className="sr-only" htmlFor="directory-search">Search services, schemes and life events</label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search size={20} aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            key={initialQuery}
            id="directory-search"
            name="q"
            type="search"
            defaultValue={initialQuery}
            maxLength={200}
            placeholder="Try income proof or college fees"
            className="min-h-14 w-full rounded-xl border border-slate-300 bg-white py-4 pl-12 pr-4 text-base text-slate-900 shadow-sm placeholder:text-slate-500"
          />
        </div>
        <button type="submit" className="min-h-14 rounded-xl border border-blue-700 bg-blue-700 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-800">
          Search
        </button>
      </div>
    </Form>
  );
}
