import Link from "next/link";
import { FileText } from "lucide-react";
import type { Service } from "@/types/content";
import { getRoutingLabel } from "@/lib/routing";
import { type Locale, localizedHref, message } from "@/lib/i18n";
import { getCategoryLabel } from "@/lib/localized-content";

export default function ServiceCard({ service, locale = "en" }: { service: Service; locale?: Locale }) {
  const statusLabels: Record<Service["status"], string> = {
    verified: message(locale, "Reviewed entry", "மதிப்பாய்வு செய்யப்பட்ட பதிவு"),
    partial: message(locale, "Check requirements", "தேவைகளை உறுதிசெய்யவும்"),
    deprecated: message(locale, "Discontinued entry", "நிறுத்தப்பட்ட பதிவு"),
  };
  return (
    <Link href={localizedHref(locale, `/services/${service.slug}`)} className="block h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-civic-300 hover:shadow-md">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <FileText size={24} className="text-civic-600" aria-hidden="true" />
          <span className="text-sm font-medium text-slate-600">{statusLabels[service.status]}</span>
        </div>
        <span className="inline-flex rounded-full bg-civic-100 px-3 py-1 text-sm text-civic-800">{getCategoryLabel(locale, service.category)}</span>
        <h2 className="text-lg font-semibold tracking-tight">{service.name}</h2>
        <p className="text-base leading-relaxed text-slate-600">{service.description}</p>
        <p className="text-sm text-slate-500">{getRoutingLabel(service.routingType, locale)}</p>
      </div>
    </Link>
  );
}
