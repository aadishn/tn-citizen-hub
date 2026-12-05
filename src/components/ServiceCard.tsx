import Link from "next/link";
import { FileText } from "lucide-react";
import type { Service } from "@/types/content";
import { getRoutingLabel } from "@/lib/routing";

const statusLabels: Record<Service["status"], string> = {
  verified: "Reviewed entry",
  partial: "Check requirements",
  deprecated: "Discontinued entry",
};

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="block h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <FileText size={24} className="text-blue-600" aria-hidden="true" />
          <span className="text-sm font-medium text-slate-600">
            {statusLabels[service.status]}
          </span>
        </div>
        <span className="inline-flex rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-800">
          {service.category}
        </span>
        <h2 className="text-lg font-semibold tracking-tight">{service.name}</h2>
        <p className="text-base text-slate-600">{service.description}</p>
        <p className="text-sm text-slate-500">
          {getRoutingLabel(service.routingType)}
        </p>
      </div>
    </Link>
  );
}
