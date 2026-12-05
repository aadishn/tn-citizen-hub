import Link from "next/link";
import { LifeEvent } from "@/types/content";
import {
  Compass,
  ArrowRight,
} from "lucide-react";

interface Props {
  lifeEvent: LifeEvent;
}

export default function LifeEventCard({
  lifeEvent,
}: Props) {
  return (
    <Link
      href={`/life-events/${lifeEvent.slug}`}
      className="block bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition"
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Compass
            size={24}
            className="text-purple-600"
          />

          <span className="text-xs text-slate-500">
            Life Event
          </span>
        </div>

        <h2 className="text-lg font-semibold tracking-tight">
          {lifeEvent.title}
        </h2>

        <p className="text-sm text-slate-600 leading-relaxed">
          {lifeEvent.description}
        </p>

        <div className="flex items-center justify-between text-sm text-slate-500">
          <span>
            {lifeEvent.services.length} Services •{" "}
            {lifeEvent.schemes.length} Schemes
          </span>

          <ArrowRight size={18} />
        </div>
      </div>
    </Link>
  );
}