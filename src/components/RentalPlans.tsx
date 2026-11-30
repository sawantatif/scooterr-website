import Image from "next/image";
import { ArrowRight, BadgeCheck, ShieldCheck } from "lucide-react";
import { withBasePath } from "@/lib/site-paths";

const plans = [
  {
    name: "Scooterr Lite",
    category: "City Commuter",
    daily: "₹299",
    weekly: "₹1,800",
    monthly: "₹5,999",
    deposit: "₹2,000",
    popular: false,
  },
  {
    name: "Scooterr Pro",
    category: "Delivery Partner",
    daily: "₹399",
    weekly: "₹2,000",
    monthly: "₹7,999",
    deposit: "₹3,000",
    popular: true,
  },
];

const inclusions = ["GPS Enabled", "Fast Charging", "Roadside Support", "Insurance Included"];

function rentalLink(model: string) {
  const message = `Hi SCOOTERR, I'm interested in renting the ${model}. Please share the next steps.`;
  return `https://wa.me/919320225603?text=${encodeURIComponent(message)}`;
}

export default function RentalPlans() {
  return (
    <section
      id="rental-plans"
      className="relative overflow-hidden bg-[#F8FAFC] py-16 text-[#0F172A] sm:py-20 lg:py-24"
    >
      <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-emerald-200/30 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-orange-100/50 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D97706]">
            Simple rental plans
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-[#0F172A] sm:text-4xl">
            Pick your SCOOTERR
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-7">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`relative rounded-[1.65rem] border p-4 shadow-lg shadow-slate-900/5 sm:p-5 ${
                plan.popular
                  ? "border-[#075C35]/40 bg-white ring-1 ring-[#075C35]/10"
                  : "border-slate-200 bg-white"
              }`}
            >
              {plan.popular && (
                <span className="absolute right-6 top-6 z-10 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-[#C2410C]">
                  Most Popular
                </span>
              )}

              <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-50 to-[#F8FAFC] sm:h-44">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(16,185,129,0.12),transparent_58%)]" />
                <Image
                  src={withBasePath("/images/scooterr-branded-scooter-20261130-cutout.png")}
                  alt={`${plan.name} branded electric scooter`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="relative z-[1] object-contain px-5 py-2 drop-shadow-[0_12px_18px_rgba(15,23,42,0.2)]"
                />
              </div>

              <div className="px-1 pt-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D97706]">
                  {plan.category}
                </p>
                <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0F172A]">
                  {plan.name}
                </h3>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                {[
                  { label: "Daily", price: plan.daily },
                  { label: "Weekly", price: plan.weekly },
                  { label: "Monthly", price: plan.monthly },
                ].map((price) => (
                  <div
                    key={price.label}
                    className="rounded-2xl border border-emerald-100 bg-emerald-50/70 px-2 py-3 text-center"
                  >
                    <p className="text-[9px] font-bold uppercase tracking-wider text-slate-500">
                      {price.label}
                    </p>
                    <p className="mt-1 text-sm font-extrabold text-[#075C35] sm:text-base">
                      {price.price}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex items-center justify-between rounded-xl border border-orange-200 bg-orange-50 px-4 py-3">
                <span className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <ShieldCheck className="h-4 w-4 text-[#D97706]" />
                  Deposit
                </span>
                <span className="text-sm font-extrabold text-[#0F172A]">{plan.deposit}</span>
              </div>

              <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${plan.name} inclusions`}>
                {inclusions.map((inclusion) => (
                  <li
                    key={inclusion}
                    className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-2.5 py-1 text-[9px] font-medium text-slate-600"
                  >
                    <BadgeCheck aria-hidden="true" className="h-3 w-3 text-[#075C35]" />
                    {inclusion}
                  </li>
                ))}
              </ul>

              <a
                href={rentalLink(plan.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#075C35] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#053820] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-700/25"
              >
                Rent Now <ArrowRight className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
