import lifeEvents from "@/data/life-events.json";
import LifeEventCard from "@/components/LifeEventCard";
import { LifeEvent } from "@/types/content";

export const metadata = {
  title: "Life Events | TN Citizen Hub",
  description:
    "Discover government services and schemes based on life situations.",
};

export default function LifeEventsPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <div className="mb-10">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Life Events
        </h1>

        <p className="mt-3 text-slate-600 text-lg">
          Find services and benefits based on
          your situation rather than navigating
          government departments.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {(lifeEvents as LifeEvent[]).map(
          (lifeEvent) => (
            <LifeEventCard
              key={lifeEvent.id}
              lifeEvent={lifeEvent}
            />
          )
        )}
      </div>
    </main>
  );
}