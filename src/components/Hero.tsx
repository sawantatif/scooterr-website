"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  Sparkles, 
  Zap, 
  ShieldCheck, 
  PackageCheck
} from "lucide-react";
import { playTechClick, playPowerHum } from "../utils/sound";
import { withBasePath } from "@/lib/site-paths";

const METRICS = [
  { value: "< 90s", label: "Rapid Battery Swap", sub: "Automated kiosk" },
  { value: "₹0", label: "Petrol Cost", sub: "100% electric savings" },
  { value: "99.4%", label: "Commercial Uptime", sub: "Continuous delivery" },
];

const HIGHLIGHTS = [
  { id: "battery", label: "90s Rapid Swap", desc: "Modular 60V Lithium pack", icon: Zap, x: "top-4 sm:top-6 left-2 sm:left-4" },
  { id: "cargo", label: "150 kg Cargo Carrier", desc: "Heavy-duty commercial rack", icon: PackageCheck, x: "bottom-10 sm:bottom-12 left-2 sm:left-6" },
  { id: "durability", label: "IP67 All-Weather", desc: "Monsoon & pothole ready", icon: ShieldCheck, x: "top-10 sm:top-14 right-2 sm:right-6" },
];

export default function Hero() {
  const [activeHighlight, setActiveHighlight] = useState<string | null>(null);

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] lg:min-h-screen bg-gradient-to-b from-[#F8FAFC] via-[#FFFFFF] to-[#F1F5F9] text-[#0F172A] pt-24 sm:pt-28 pb-14 sm:pb-13 overflow-hidden flex items-center"
    >
      {/* ── Subtle Light Ambient Glow & Grid ── */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Soft top-right emerald glow */}
        <div className="absolute top-[-10%] right-[10%] sm:right-[20%] w-[320px] sm:w-[520px] h-[320px] sm:h-[520px] rounded-full blur-[140px] bg-emerald-500/15 pointer-events-none" />
        {/* Soft bottom-left mint glow */}
        <div className="absolute bottom-[5%] left-[-5%] w-[260px] sm:w-[420px] h-[260px] sm:h-[420px] bg-emerald-100/50 rounded-full blur-[140px] pointer-events-none" />
        
        {/* Clean subtle dot grid */}
        <div
          className="absolute inset-0 opacity-[0.45]"
          style={{
            backgroundImage: "radial-gradient(rgba(7, 92, 53, 0.08) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* ── LEFT COLUMN: Clean Light Typography & CTAs ── */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6 text-center lg:text-left">
            
            {/* Live Badge */}
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#075C35] text-[11px] sm:text-xs font-bold tracking-wider uppercase mx-auto lg:mx-0 shadow-2xs"
            >
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              <span>Pan-India EV Mobility &amp; Battery Swapping</span>
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-1.5"
            >
              <h1 className="text-3xl sm:text-5xl xl:text-6xl font-black tracking-tight leading-[1.08] text-[#0F172A]">
                THE FUTURE <br />
                <span className="text-[#075C35]">
                  MOVES ELECTRIC.
                </span>
              </h1>
              
              <p className="text-base sm:text-xl font-bold text-[#FF7A45] italic tracking-wide">
                &ldquo;Farrrr...Se Nikal Jao&rdquo;
              </p>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xs sm:text-base text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0 font-normal"
            >
              No need to worry about unexpected breakdowns. Get{" "}
              <span className="font-bold text-[#D97706]">
                on-location maintenance and service assistance
              </span>{" "}
              when your scooter needs attention, so you can focus on your deliveries.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-2"
            >
              <Link
                href="/waitlist"
                onClick={() => playPowerHum()}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#075C35] hover:bg-[#053820] text-white font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-[1.02] active:scale-95"
              >
                <Sparkles className="w-4 h-4 text-emerald-200" />
                <span>Join Priority Waitlist</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="#partner"
                onClick={() => playTechClick(480, 0.05)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold text-xs sm:text-sm hover:border-[#075C35] transition-all shadow-2xs"
              >
                <span>Partner With Us</span>
              </a>
            </motion.div>

            {/* Key Metrics Grid */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-3 gap-2 sm:gap-4 pt-4 sm:pt-6 border-t border-slate-200 text-center sm:text-left"
            >
              {METRICS.map((m, i) => (
                <div key={i} className="space-y-0.5">
                  <div className="text-xl sm:text-3xl font-black text-[#075C35] tracking-tight">
                    {m.value}
                  </div>
                  <div className="text-[11px] sm:text-xs font-bold text-slate-800">
                    {m.label}
                  </div>
                  <div className="text-[10px] text-slate-500 hidden sm:block">
                    {m.sub}
                  </div>
                </div>
              ))}
            </motion.div>

          </div>

          {/* ── RIGHT COLUMN: Light & Clean Blended Scooter Visual ── */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center">
            
            {/* Soft Ambient Light Halo */}
            <div className="absolute w-[280px] sm:w-[420px] lg:w-[460px] h-[280px] sm:h-[420px] lg:h-[460px] rounded-full blur-[90px] sm:blur-[120px] bg-emerald-500/15 pointer-events-none" />

            {/* Subtle Clean Decorative Rings */}
            <div className="absolute w-[300px] sm:w-[440px] h-[300px] sm:h-[440px] rounded-full border border-emerald-500/15 pointer-events-none" />
            <div className="absolute w-[220px] sm:w-[320px] h-[220px] sm:h-[320px] rounded-full border border-emerald-400/20 pointer-events-none" />

            {/* Floating Vehicle Stage */}
            <div className="relative w-full max-w-[360px] sm:max-w-[480px] lg:max-w-[540px] aspect-[4/3] flex items-center justify-center">
              
              {/* Soft Light Ground Shadow */}
              <motion.div
                animate={{
                  scale: [1, 0.92, 1],
                  opacity: [0.35, 0.22, 0.35],
                }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-4 sm:bottom-6 w-3/4 h-8 bg-slate-900/25 rounded-full blur-xl pointer-events-none"
              />

              {/* Seamless Blended Scooter Graphic */}
              <motion.div
                animate={{
                  y: [-6, 6, -6],
                }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative w-full h-full flex items-center justify-center z-10 select-none"
              >
                <Image
                  src={withBasePath("/images/scooterr-branded-scooter-20261130-cutout.png")}
                  alt="SCOOTERR Commercial Electric Scooter"
                  fill
                  priority
                  sizes="(max-width: 640px) 340px, (max-width: 1024px) 480px, 540px"
                  className="object-contain drop-shadow-[0_15px_30px_rgba(15,23,42,0.18)] pointer-events-none"
                />

                {/* Interactive Floating Badge Pills (Clean Light Style) */}
                {HIGHLIGHTS.map((hl) => {
                  const Icon = hl.icon;
                  const isActive = activeHighlight === hl.id;
                  return (
                    <motion.button
                      key={hl.id}
                      type="button"
                      onClick={() => {
                        setActiveHighlight(isActive ? null : hl.id);
                        playTechClick(540, 0.04);
                      }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`absolute ${hl.x} z-20 flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-full text-left backdrop-blur-md border transition-all duration-200 cursor-pointer ${
                        isActive
                          ? "bg-[#075C35] border-[#075C35] text-white shadow-md shadow-[#075C35]/25"
                          : "bg-white/95 hover:bg-white border-slate-200 text-slate-800 shadow-sm hover:border-[#075C35]/40"
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                        isActive ? "bg-white/20 text-white" : "bg-emerald-100 text-[#075C35]"
                      }`}>
                        <Icon className="w-3 h-3" />
                      </div>
                      <div className="hidden sm:block">
                        <div className="text-[11px] font-bold leading-tight">{hl.label}</div>
                        <div className={`text-[9px] leading-tight ${isActive ? "text-emerald-100" : "text-slate-500"}`}>
                          {hl.desc}
                        </div>
                      </div>
                      <span className="sm:hidden text-[10px] font-bold">{hl.label}</span>
                    </motion.button>
                  );
                })}
              </motion.div>

            </div>

          </div>

        </div>
      </div>

      {/* Clean Light Bottom Scroll Hint */}
      <div className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 hidden flex-col items-center gap-1 opacity-50 transition-opacity pointer-events-none sm:flex hover:opacity-100">
        <span className="text-[9px] font-mono tracking-widest uppercase text-slate-500">Scroll</span>
        <div className="w-4 h-6 rounded-full border border-slate-300 flex items-start justify-center p-0.5">
          <div className="w-1 h-1.5 rounded-full bg-[#075C35] animate-bounce" />
        </div>
      </div>
    </section>
  );
}
