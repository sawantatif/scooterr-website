const impactMetrics = [
  { value: "1,00,000+", label: "Rides Completed" },
  { value: "50,000+", label: "Happy Riders" },
  { value: "3,000+", label: "Active Scooters" },
  { value: "6", label: "Cities Served" },
];

export default function ImpactMetrics() {
  return (
    <section
      aria-label="SCOOTERR impact"
      className="bg-white px-4 pb-16 pt-2 sm:px-6 sm:pb-20 lg:px-8"
    >
      <div className="mx-auto max-w-6xl rounded-3xl border border-[#075C35]/15 bg-gradient-to-br from-[#071B12] to-[#0B2B1C] px-4 py-8 shadow-lg shadow-emerald-950/10 sm:px-7 sm:py-10 lg:px-10">
        <div className="grid grid-cols-2 gap-y-7 sm:grid-cols-4 sm:gap-4">
          {impactMetrics.map((metric) => (
            <div key={metric.label} className="text-center">
              <p className="text-3xl font-black tracking-tight text-[#F97316] sm:text-4xl lg:text-5xl">
                {metric.value}
              </p>
              <p className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-emerald-100/70 sm:text-[10px]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
