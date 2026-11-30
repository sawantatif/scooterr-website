"use client";

import React, { useState } from "react";
import { Gauge, Fuel, Zap, TrendingUp, Leaf, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";
import { playTechClick } from "../utils/sound";

export default function CostCalculator() {
  const [dailyKm, setDailyKm] = useState<number>(85); // typical Mumbai delivery rider average

  const workingDays = 26; // days per month
  const monthlyKm = dailyKm * workingDays;
  
  const petrolMonthlyCost = Math.round(monthlyKm * 3.19);
  const scooterrMonthlyCost = Math.round(monthlyKm * 1.03);
  const monthlySavings = petrolMonthlyCost - scooterrMonthlyCost;
  const yearlySavings = monthlySavings * 12;

  const co2MonthlyKg = Math.round((monthlyKm * 0.072));
  const co2YearlyKg = co2MonthlyKg * 12;

  const monthlyHoursSaved = Math.round((monthlyKm / 75) * 3.5);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDailyKm(Number(e.target.value));
  };

  return (
    <section id="calculator" className="py-24 bg-slate-50 text-[#0F172A] border-t border-slate-200/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#075C35] text-xs font-bold uppercase tracking-wider">
            <TrendingUp className="w-3.5 h-3.5 text-[#075C35]" />
            <span>Interactive ROI & Savings Calculator</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#0F172A] tracking-tight">
            Stop Burning Profits on Petrol. <br />
            <span className="text-[#075C35]">Calculate Your Net Gains.</span>
          </h2>

        </div>

        {/* Interactive Calculator Container */}
        <div className="max-w-4xl mx-auto bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-xl">
          
          {/* Slider Header & Value */}
          <div className="space-y-4 mb-10 pb-8 border-b border-slate-100">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <label htmlFor="dailyKm" className="text-base font-bold text-[#0F172A] flex items-center gap-2">
                  <Gauge className="w-5 h-5 text-[#075C35]" />
                  <span>Your Estimated Daily Distance:</span>
                </label>
              </div>
              <div className="px-5 py-2 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                <span className="text-3xl font-black text-[#075C35]">{dailyKm}</span>
                <span className="text-xs text-slate-600 ml-1 font-semibold">km / day</span>
              </div>
            </div>

            {/* Slider */}
            <div className="pt-2">
              <input
                id="dailyKm"
                type="range"
                min="30"
                max="180"
                step="5"
                value={dailyKm}
                onChange={handleSliderChange}
                className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#075C35]"
              />
              <div className="flex justify-between text-[10px] sm:text-[11px] text-slate-500 font-mono mt-2 gap-1 overflow-x-auto">
                <span>30 km (Part-time)</span>
                <span className="hidden xs:inline sm:inline">85 km (Avg)</span>
                <span>140 km (Heavy)</span>
                <span>180 km (Max)</span>
              </div>
            </div>
          </div>

          {/* Comparison Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            
            {/* Old Petrol ICE Card */}
            <div className="p-6 rounded-2xl bg-rose-50/50 border border-rose-200 space-y-4 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-rose-700">
                  <Fuel className="w-5 h-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Traditional Petrol Scooter</span>
                </div>
                <span className="text-xs text-rose-700 font-mono font-bold">₹104/Litre</span>
              </div>

              <div>
                <span className="text-xs text-slate-500 block">Monthly Fuel & Maintenance Cost</span>
                <span className="text-3xl sm:text-4xl font-black text-rose-950 mt-1 block">
                  ₹{petrolMonthlyCost.toLocaleString("en-IN")}
                </span>
              </div>

              <div className="text-xs text-slate-600 space-y-1.5 pt-2 border-t border-rose-100">
                <p>• High running cost: ~₹3.19/km</p>
                <p>• Frequent oil changes & engine maintenance</p>
                <p>• Volatile fuel price swings</p>
              </div>
            </div>

            {/* SCOOTERR Smart EV Card */}
            <div className="p-6 rounded-2xl bg-emerald-50/70 border border-emerald-300 space-y-4 relative overflow-hidden shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[#075C35]">
                  <Zap className="w-5 h-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">SCOOTERR EV + Swapping</span>
                </div>
                <span className="text-xs text-[#075C35] font-mono font-bold">90s Fast Swap</span>
              </div>

              <div>
                <span className="text-xs text-slate-600 block">Monthly Swapping & Energy Cost</span>
                <span className="text-3xl sm:text-4xl font-black text-[#075C35] mt-1 block">
                  ₹{scooterrMonthlyCost.toLocaleString("en-IN")}
                </span>
              </div>

              <div className="text-xs text-slate-700 space-y-1.5 pt-2 border-t border-emerald-200">
                <p>• Ultra-low running cost: ~₹1.03/km</p>
                <p>• Zero battery replacement liability</p>
                <p>• Predictable, fixed subscription economics</p>
              </div>
            </div>

          </div>

          {/* Big Savings Banner */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#075C35] text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div>
              <span className="text-xs uppercase font-extrabold tracking-widest text-emerald-200 block">
                Estimated Net Extra Profit
              </span>
              <div className="flex items-baseline justify-center md:justify-start gap-2 mt-1">
                <span className="text-4xl sm:text-5xl font-black text-white">
                  +₹{monthlySavings.toLocaleString("en-IN")}
                </span>
                <span className="text-sm font-semibold text-emerald-200">/ month extra</span>
              </div>
              <span className="text-xs text-emerald-100 mt-1 block">
                That&apos;s over <strong className="text-white">₹{yearlySavings.toLocaleString("en-IN")}</strong> in extra earnings saved every year!
              </span>
            </div>

            <Link
              href="/waitlist"
              onClick={() => playTechClick(700, 0.08)}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-slate-100 text-[#075C35] font-black text-sm shadow-lg transition-all duration-200 hover:scale-105 shrink-0"
            >
              <span>Lock In Your Savings</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Secondary Eco & Time Stats */}
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
              <Leaf className="w-8 h-8 text-[#075C35] shrink-0" />
              <div>
                <span className="text-lg font-bold text-[#0F172A] block">{co2YearlyKg} kg</span>
                <span className="text-xs text-slate-500">CO₂ Tailpipe Emissions Saved / Year</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
              <Clock className="w-8 h-8 text-[#075C35] shrink-0" />
              <div>
                <span className="text-lg font-bold text-[#0F172A] block">~{monthlyHoursSaved} Hours</span>
                <span className="text-xs text-slate-500">Saved Monthly vs Slow Depot Charging</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
