import services from "@/data/services.json";
import schemes from "@/data/schemes.json";
import lifeEvents from "@/data/life-events.json";

export default function StatsSection() {
  const portalCount = new Set(
    [...services, ...schemes].map((item) => new URL(item.officialPortal.url).hostname),
  ).size;
  const stats = [
    { label: "Services", value: services.length },
    { label: "Schemes", value: schemes.length },
    { label: "Life events", value: lifeEvents.length },
    { label: "Official portal domains", value: portalCount },
  ];

  return (
    <section aria-label="Directory at a glance" className="border-y border-slate-200 bg-white">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-10 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col text-center">
            <dt className="order-2 mt-2 text-slate-600">{stat.label}</dt>
            <dd className="text-3xl font-bold text-blue-600">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
