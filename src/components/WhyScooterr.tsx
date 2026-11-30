"use client";

import React from "react";
import { 
  Clock, 
  ShieldCheck, 
  TrendingUp, 
  Wrench, 
  Layers, 
  Smartphone,
  CheckCircle2
} from "lucide-react";

const ADVANTAGES = [
  {
    icon: Clock,
    title: "Zero Charging Wait",
    tag: "< 90s Swap",
  },
  {
    icon: TrendingUp,
    title: "Significant Cost Advantage",
    tag: "60-70% Savings",
  },
  {
    icon: ShieldCheck,
    title: "All-Terrain Durability",
    tag: "IP67 Rated",
  },
  {
    icon: Smartphone,
    title: "Intelligent Fleet Telematics",
    tag: "Real-Time 4G",
  },
  {
    icon: Wrench,
    title: "Hub Maintenance Network",
    tag: "Certified Care",
  },
  {
    icon: Layers,
    title: "Modular Battery Architecture",
    tag: "Modular Li-Ion",
  },
];

export default function WhyScooterr() {
  return (
    <section className="py-12 bg-white text-[#0F172A] border-t border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Compact Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#075C35] text-xs font-bold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-[#075C35]" />
            <span>The SCOOTERR Advantage</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-[#0F172A] tracking-tight">
            Engineered for High-Mileage Commercial Work.
          </h2>
        </div>

        {/* Short Head-Title Only Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {ADVANTAGES.map((adv, index) => {
            const Icon = adv.icon;
            return (
              <div
                key={index}
                className="group p-4 rounded-xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-[#10B981] transition-all duration-150 hover:shadow-sm flex flex-col items-center text-center justify-between gap-3"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center text-[#075C35] group-hover:bg-[#075C35] group-hover:text-white transition-colors shrink-0">
                  <Icon className="w-5 h-5" />
                </div>

                <div className="flex-1 flex flex-col justify-center">
                  <h3 className="text-xs sm:text-sm font-bold text-[#0F172A] leading-tight group-hover:text-[#075C35] transition-colors">
                    {adv.title}
                  </h3>
                </div>

                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-white text-emerald-800 border border-emerald-200 shrink-0">
                  {adv.tag}
                </span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
