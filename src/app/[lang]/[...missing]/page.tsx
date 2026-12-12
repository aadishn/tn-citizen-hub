import { notFound } from "next/navigation";
import { requireLocale } from "@/lib/localized-content";

export default async function MissingPage({ params }: { params: Promise<{ lang: string }> }) {
  requireLocale((await params).lang);
  notFound();
}
