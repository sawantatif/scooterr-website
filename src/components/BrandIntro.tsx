"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight, ShieldCheck, Zap } from "lucide-react";
import { playTechClick } from "../utils/sound";
import { withBasePath } from "@/lib/site-paths";

export default function BrandIntro() {
  const highlights = [
    {
      title: "Commercial-Grade Durability",
    },
    {
      title: "90-Second Fast Battery Swapping",
    },
    {
      title: "Maximum Rider Profitability",
    },
    {
      title: "Intelligent Fleet Telematics",
    },
  ];

  return (
    <section id="about" className="py-20 bg-white text-[#0F172A] border-t border-slate-200/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#075C35] text-xs font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-[#10B981]"></span>
            <span>Brand Mission</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-[#0F172A] tracking-tight">
            More Than Mobility. <span className="text-[#075C35]">A Movement.</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600">
            Redefining urban commercial transportation for India&apos;s delivery workforce and modern logistics fleets.
          </p>
        </div>

        {/* Split Screen Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Visual Column */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-lg">
              <div className="relative aspect-[4/3] w-full bg-slate-100">
                <Image
                  src={withBasePath("/images/delivery-rider-20261130.png")}
                  alt="SCOOTERR Commercial Delivery Rider"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-3 sm:p-4 bg-white border-t border-slate-100 flex flex-row items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#075C35] flex items-center justify-center text-white shrink-0">
                    <Zap className="w-4 h-4 fill-current" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-[#0F172A]">Commercial Mobility Ecosystem</h4>
                    <p className="text-[10px] sm:text-xs text-slate-500">Powering Last-Mile Gig Delivery Across India</p>
                  </div>
                </div>
                <span className="text-[10px] sm:text-xs font-mono font-bold text-[#075C35] px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 shrink-0">
                  Ready
                </span>
              </div>
            </div>
          </div>

          {/* Narrative & Pillars */}
          <div className="lg:col-span-6 space-y-5">
            <div className="space-y-2">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
                Accelerating India&apos;s Transition to Zero-Emission Delivery Fleets
              </h3>
            </div>

            {/* Key Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-emerald-300 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#075C35] shrink-0" />
                    <h4 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">{item.title}</h4>
                  </div>
                </div>
              ))}
            </div>

            {/* Action */}
            <div className="pt-2 flex items-center gap-4">
              <Link
                href="/waitlist"
                onClick={() => playTechClick(500, 0.05)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#075C35] hover:bg-[#053820] text-white font-bold text-xs sm:text-sm shadow-sm transition-all hover:scale-105"
              >
                <span>Join Our Network</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="#solutions"
                className="text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#075C35] flex items-center gap-1 transition-colors"
              >
                <span>View Solutions →</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
