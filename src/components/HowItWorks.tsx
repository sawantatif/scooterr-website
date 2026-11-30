"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { UserCheck, QrCode, BatteryMedium, Cpu, Wrench, ArrowRight, CheckCircle2 } from "lucide-react";
import { playTechClick } from "../utils/sound";
import Link from "next/link";

interface Step {
  stepNumber: string;
  title: string;
  subtitle: string;
  desc: string;
  icon: React.ElementType;
  badge: string;
  metric: string;
}

const STEPS: Step[] = [
  {
    stepNumber: "01",
    title: "Instant Digital Onboarding",
    subtitle: "Zero Paperwork. Fast Verification.",
    desc: "Sign up via the SCOOTERR portal or app with your driving license and basic KYC. Get approved same-day without burdensome vehicle financing or upfront battery purchase costs.",
    icon: UserCheck,
    badge: "5-Minute KYC",
    metric: "Paperless Approval",
  },
  {
    stepNumber: "02",
    title: "Collect Your SCOOTERR",
    subtitle: "Turnkey Commercial EV",
    desc: "Receive your purpose-built electric scooter from our Mumbai hub. Pre-configured with commercial luggage carrier, 4G IoT telematics, and a 100% charged lithium-ion pack.",
    icon: Cpu,
    badge: "Ready-to-Ride",
    metric: "Full Telemetry Active",
  },
  {
    stepNumber: "03",
    title: "Ride Smart with Live App Telemetry",
    subtitle: "Predictive Range & Station Finder",
    desc: "The smart cockpit and companion app track real-time battery percentage, nearby swap kiosk availability, earnings analytics, and automatic maintenance alerts.",
    icon: BatteryMedium,
    badge: "Real-Time GPS",
    metric: "Zero Range Anxiety",
  },
  {
    stepNumber: "04",
    title: "90-Second Rapid Battery Swap",
    subtitle: "Scan. Swap. Go.",
    desc: "When battery levels run low, pull up to any SCOOTERR swap station. Scan the dynamic cryptographic QR code, insert the depleted pack, and grab a fresh 100% charged battery in under 90 seconds.",
    icon: QrCode,
    badge: "< 90 Seconds",
    metric: "Zero Charging Wait",
  },
  {
    stepNumber: "05",
    title: "On-Location Maintenance Assistance",
    subtitle: "Support when your scooter needs attention",
    desc: "No need to worry about unexpected breakdowns. Get on-location maintenance and service assistance when your scooter needs attention, so you can focus on your deliveries.",
    icon: Wrench,
    badge: "On-Location Service",
    metric: "Rider Support",
  },
];

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState<number>(0); // Default on Step 01: Instant Digital Onboarding

  const handleStepClick = (index: number) => {
    setActiveStep(index);
    playTechClick(540 + index * 30, 0.05);
  };

  return (
    <section id="how-it-works" className="py-24 bg-white text-[#0F172A] border-t border-slate-200/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#075C35] text-xs font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
            <span>Seamless Customer Journey</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#0F172A] tracking-tight">
            How SCOOTERR Works. <br />
            <span className="text-[#075C35]">Built for Non-Stop Uptime.</span>
          </h2>

        </div>

        {/* Mobile Step Pills (Horizontally Scrollable) */}
        <div className="flex lg:hidden overflow-x-auto gap-2 pb-3 mb-6 -mx-4 px-4 scrollbar-none">
          {STEPS.map((s, index) => {
            const isSelected = activeStep === index;
            const Icon = s.icon;
            return (
              <button
                key={s.stepNumber}
                onClick={() => handleStepClick(index)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl whitespace-nowrap text-xs font-bold transition-all shrink-0 ${
                  isSelected
                    ? "bg-[#075C35] text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 border border-slate-200"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>Step {s.stepNumber}</span>
              </button>
            );
          })}
        </div>

        {/* Step Progress Line on Desktop */}
        <div className="hidden lg:grid grid-cols-5 gap-3 mb-10 relative">
          <div className="absolute top-7 left-10 right-10 h-0.5 bg-slate-200 -z-0"></div>

          {STEPS.map((s, index) => {
            const isSelected = activeStep === index;
            const Icon = s.icon;
            return (
              <button
                key={s.stepNumber}
                onClick={() => handleStepClick(index)}
                className="relative z-10 flex flex-col items-center text-center group cursor-pointer focus:outline-none"
              >
                {/* Step Circle */}
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-200 ${
                  isSelected
                    ? "bg-[#075C35] text-white shadow-lg shadow-[#075C35]/30 scale-105"
                    : "bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-900 group-hover:border-[#075C35]"
                }`}>
                  <Icon className="w-6 h-6" />
                </div>

                <span className={`text-[10px] font-mono uppercase tracking-wider mt-2.5 px-2 py-0.5 rounded-full transition-colors ${
                  isSelected ? "bg-emerald-100 text-[#075C35] font-bold" : "text-slate-400"
                }`}>
                  Step {s.stepNumber}
                </span>

                <h4 className={`text-xs font-bold mt-1 max-w-[130px] line-clamp-1 transition-colors ${
                  isSelected ? "text-[#0F172A]" : "text-slate-600"
                }`}>
                  {s.title}
                </h4>
              </button>
            );
          })}
        </div>

        {/* Active Step Detailed Card */}
        <div className="bg-slate-50 p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-md relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-3xl sm:text-4xl font-black font-mono text-[#075C35]">
                  {STEPS[activeStep].stepNumber}
                </span>
                <span className="text-xs px-3 py-1 rounded-full bg-emerald-100 text-[#075C35] font-bold">
                  {STEPS[activeStep].badge}
                </span>
                <span className="text-xs px-3 py-1 rounded-full bg-white text-slate-700 border border-slate-200 font-mono">
                  {STEPS[activeStep].metric}
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                  {STEPS[activeStep].title}
                </h3>
                <p className="text-sm font-bold text-[#075C35] mt-0.5">
                  {STEPS[activeStep].subtitle}
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                {STEPS[activeStep].desc}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href="/waitlist"
                  onClick={() => playTechClick(650, 0.08)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#075C35] hover:bg-[#053820] text-white font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-105"
                >
                  <span>Experience This with SCOOTERR</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <CheckCircle2 className="w-4 h-4 text-[#075C35]" />
                  <span>Available across Mumbai network</span>
                </div>
              </div>
            </div>

            {/* Visual Step Illustration / Graphic */}
            <div className="lg:col-span-4 flex flex-col justify-center items-center p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-20 h-20 rounded-2xl bg-emerald-100 flex items-center justify-center text-[#075C35] mb-3">
                {React.createElement(STEPS[activeStep].icon, { className: "w-10 h-10" })}
              </div>
              <span className="text-xs font-mono text-[#075C35] font-bold uppercase tracking-wider">
                Step {STEPS[activeStep].stepNumber} of 05
              </span>
              <p className="text-center text-xs text-slate-500 mt-1">
                Select steps above to view the full rider lifecycle.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
