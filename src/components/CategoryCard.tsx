import Link from "next/link";

interface Props {
  name: string;
  count: number;
  href: string;
}

export default function CategoryCard({
  name,
  count,
  href,
}: Props) {
  return (
    <Link
      href={href}
      className="block bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition"
    >
      <h3 className="text-lg font-semibold tracking-tight">
        {name}
      </h3>

      <p className="mt-2 text-slate-600">
        {count} item(s)
      </p>
    </Link>
  );
}