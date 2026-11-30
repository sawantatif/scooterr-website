"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Zap, ShieldCheck } from "lucide-react";
import { playPowerHum, playTechClick } from "../utils/sound";

export default function FinalCta() {
  return (
    <section className="py-24 bg-[#075C35] text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#053820] rounded-full blur-2xl pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
        
        {/* Top Tagline Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20">
          <Zap className="w-4 h-4 text-emerald-300" />
          <span className="text-xs sm:text-sm font-bold tracking-widest text-emerald-100 uppercase">
            Farrrr...Se Nikal Jao.
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
          Ready to Move Electric? <br />
          <span className="text-emerald-200">Your Next-Gen Journey Starts Here.</span>
        </h2>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full max-w-md mx-auto sm:max-w-none pt-3">
          <Link
            href="/waitlist"
            onClick={() => playPowerHum()}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 sm:py-4 rounded-full bg-white hover:bg-slate-100 text-[#075C35] font-black text-xs sm:text-sm shadow-xl transition-all duration-200 hover:scale-105 active:scale-95"
          >
            <Sparkles className="w-4 h-4 text-[#075C35]" />
            <span>Join the SCOOTERR Waitlist</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <a
            href="#partner"
            onClick={() => playTechClick(500, 0.05)}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-4 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/30 font-bold text-xs sm:text-sm transition-all"
          >
            <span>Become a B2B Partner</span>
            <ArrowRight className="w-4 h-4 text-emerald-200" />
          </a>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-xs text-emerald-100">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-300" />
            <span>Priority Fleet Allocation</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-emerald-300" />
            <span>Early Access Subscription Rates</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-300"></span>
            <span>Mumbai Hub Direct Onboarding</span>
          </div>
        </div>

      </div>
    </section>
  );
}
