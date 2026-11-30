"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Bike, 
  BatteryCharging, 
  ShoppingBag, 
  Building2, 
  ArrowRight, 
  Check, 
  Sparkles
} from "lucide-react";
import { playTechClick } from "../utils/sound";
import { withBasePath } from "@/lib/site-paths";

interface SolutionItem {
  id: string;
  title: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  icon: React.ElementType;
  image: string;
  stats: { label: string; value: string }[];
  features: string[];
}

const SOLUTIONS: SolutionItem[] = [
  {
    id: "two-wheeler",
    category: "Commercial Vehicles",
    title: "Electric Two-Wheeler Mobility",
    shortDesc: "High-endurance electric scooters engineered for continuous commercial duty in Indian urban road conditions.",
    fullDesc: "Designed from the ground up for high daily mileage, heavy payload stability, and weather-proof reliability. With heavy-duty dual-disc braking, IP67 waterproof components, and instant acceleration to maneuver through Mumbai's dense traffic.",
    icon: Bike,
    image: withBasePath("/images/scooterr-branded-scooter-20261130-cutout.png"),
    stats: [
      { label: "Daily Uptime", value: "99.4%" },
      { label: "IP Rating", value: "IP67 Waterproof" },
      { label: "Torque", value: "Instant 65 Nm" },
    ],
    features: [
      "Reinforced heavy-duty chassis and dual rear shock absorbers",
      "Puncture-resistant commercial tubeless tires",
      "Ergonomic seating engineered for 8-10 hour riding shifts",
      "Level 2 ADAS / IoT telemetry for fleet health",
    ],
  },
  {
    id: "battery-swap",
    category: "Infrastructure",
    title: "Battery Swapping & Charging Network",
    shortDesc: "Swap depleted batteries for 100% charged modular packs in under 90 seconds. Zero charging downtime.",
    fullDesc: "Our smart automated battery swapping stations eliminate the 4-6 hour wait required by standard plug-in EV chargers. Simply arrive, scan the secure dynamic QR code, swap your battery, and be back on the road in less time than it takes to fill petrol.",
    icon: BatteryCharging,
    image: withBasePath("/images/battery-swap-kiosk-20261130.png"),
    stats: [
      { label: "Swap Time", value: "< 90 Seconds" },
      { label: "Battery Chemistry", value: "Smart Li-Ion" },
      { label: "Station Auth", value: "Dynamic QR / RFID" },
    ],
    features: [
      "Dynamic QR code authentication for instant swap access",
      "Cloud-connected battery health monitoring and thermal cooling",
      "Pay-per-swap or flexible subscription models via mobile app",
      "Strategically mapped near delivery hubs and commercial corridors",
    ],
  },
  {
    id: "delivery-rider",
    category: "Rider Empowerment",
    title: "Delivery Rider Solutions",
    shortDesc: "Empowering gig economy riders with zero upfront battery ownership cost and higher monthly savings.",
    fullDesc: "Targeted specifically for food, grocery, and e-commerce delivery executives (Swiggy, Zomato, Blinkit, Amazon, BigBasket, Zepto). By separating the vehicle from the expensive battery cost, riders enjoy low daily operational costs, zero maintenance worries, and higher daily earnings.",
    icon: ShoppingBag,
    image: withBasePath("/images/delivery-rider-20261130.png"),
    stats: [
      { label: "Monthly Fuel Saved", value: "₹6,000 - ₹10,000+" },
      { label: "Battery Upfront Cost", value: "₹0 (As-a-Service)" },
      { label: "Onboarding Time", value: "Same-Day KYC" },
    ],
    features: [
      "Custom carrier racks compatible with all delivery bags and crates",
      "Emergency roadside assistance and quick battery rescue",
      "Seamless digital wallet for per-swap payments",
      "Dedicated rider support center at Saki Naka hub",
    ],
  },
  {
    id: "partnerships",
    category: "Ecosystem Growth",
    title: "Business & Ecosystem Partnerships",
    shortDesc: "Host battery swap stations, expand franchise mobility, or electrify your enterprise campus.",
    fullDesc: "Partner with SCOOTERR to deploy smart swapping kiosks at petrol pumps, parking facilities, retail stores, or commercial hubs. Monetize idle commercial floor space while accelerating clean energy mobility in Mumbai.",
    icon: Building2,
    image: withBasePath("/images/battery-pack.jpg?v=20261126"),
    stats: [
      { label: "Space Needed", value: "Just 15-20 sq ft" },
      { label: "Power Standard", value: "Commercial 3-Phase" },
      { label: "Revenue Share", value: "Recurring Monthly" },
    ],
    features: [
      "Compact plug-and-play kiosk footprint requiring minimal real estate",
      "Automated energy metering and transparent revenue tracking",
      "Turnkey installation, civil work, and electrical compliance",
      "Increased retail footfall from active daily delivery riders",
    ],
  },
];

export default function Solutions() {
  const [selectedId, setSelectedId] = useState<string>(SOLUTIONS[0].id);

  const activeSolution = SOLUTIONS.find((s) => s.id === selectedId) || SOLUTIONS[0];

  const handleTabChange = (id: string) => {
    setSelectedId(id);
    playTechClick(520, 0.06);
  };

  return (
    <section id="solutions" className="py-24 bg-slate-50 text-[#0F172A] border-t border-slate-200/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="space-y-3 max-w-none">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#075C35] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#075C35]" />
              <span>Confirmed Business Offerings</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#0F172A] tracking-tight">
              Integrated EV Solutions Built for
              <br className="hidden lg:block" />
              <span className="text-[#075C35] lg:whitespace-nowrap">Commercial Performance.</span>
            </h2>
          </div>
        </div>

        {/* Interactive Tab Navigation */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none mb-8 border-b border-slate-200">
          {SOLUTIONS.map((item) => {
            const Icon = item.icon;
            const isSelected = selectedId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabChange(item.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl whitespace-nowrap text-xs sm:text-sm font-bold transition-all duration-200 ${
                  isSelected
                    ? "bg-[#075C35] text-white shadow-md shadow-[#075C35]/20"
                    : "bg-white text-slate-700 hover:text-[#075C35] hover:bg-slate-100 border border-slate-200"
                }`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? "text-white" : "text-[#075C35]"}`} />
                <span>{item.title}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Solution Deep Dive Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSolution.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-xl"
          >
            {/* Visual Column */}
            <div className="lg:col-span-6 relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-slate-50">
                <Image
                  src={activeSolution.image}
                  alt={activeSolution.title}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 shadow-sm">
                  <span className="text-xs font-mono font-bold text-[#075C35]">{activeSolution.category}</span>
                </div>
              </div>

              {/* Verified Metrics Strip */}
              <div className="grid grid-cols-3 gap-3 mt-4">
                {activeSolution.stats.map((s, idx) => (
                  <div key={idx} className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-center">
                    <span className="text-[10px] uppercase tracking-wider text-slate-500 block">{s.label}</span>
                    <span className="text-xs sm:text-sm font-black text-[#075C35] mt-0.5 block">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Content & Features Column */}
            <div className="lg:col-span-6 space-y-5">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-widest text-[#075C35] font-bold">
                  {activeSolution.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                  {activeSolution.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {activeSolution.fullDesc}
                </p>
              </div>

              {/* Feature Checklist */}
              <div className="space-y-2.5 pt-1">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Key Capabilities
                </h4>
                {activeSolution.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5 text-[#075C35]">
                      <Check className="w-3 h-3 stroke-[2.5]" />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-700">{feat}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Link
                  href="/waitlist"
                  onClick={() => playTechClick(600, 0.06)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#075C35] hover:bg-[#053820] text-white font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-105"
                >
                  <span>Register for {activeSolution.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href="#contact"
                  className="text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#075C35] transition-colors"
                >
                  Speak with Mumbai Team →
                </a>
              </div>

            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
