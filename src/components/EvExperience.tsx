"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import { playTechClick } from "../utils/sound";
import { withBasePath } from "@/lib/site-paths";

interface ShowcaseItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  category: string;
  specs: { label: string; value: string }[];
  description: string;
}

const SHOWCASE: ShowcaseItem[] = [
  {
    id: "battery",
    category: "Proprietary Power",
    title: "Modular Swappable Battery Pack",
    subtitle: "High-density lithium chemistry with intelligent state-of-charge tracking",
    image: withBasePath("/images/battery-pack.jpg?v=20261126"),
    specs: [
      { label: "Chemistry", value: "Lithium-Ion NMC" },
      { label: "Nominal Voltage", value: "60V Swappable" },
      { label: "Thermal Protection", value: "Active Thermal Cutoff" },
      { label: "Water Resistance", value: "IP67 Immersion Proof" },
    ],
    description: "Built with rugged magnesium alloy encasement and ergonomic knurled aluminum handle for effortless single-handed swaps. Features onboard BMS communicating telemetry continuously to the cloud.",
  },
  {
    id: "station",
    category: "Smart Infrastructure",
    title: "Automated Battery Swapping Kiosk",
    subtitle: "Under 90-second automated pack exchange with cryptographic QR authentication",
    image: withBasePath("/images/battery-swap-kiosk-20261130.png"),
    specs: [
      { label: "Swap Duration", value: "< 90 Seconds" },
      { label: "Authentication", value: "Dynamic App QR" },
      { label: "Charging Speed", value: "Regulated Fast Charge" },
      { label: "Grid Interface", value: "3-Phase Industrial" },
    ],
    description: "Intelligent battery vaults that regulate charging currents, cool cells during temperature spikes, and automatically dispense the highest state-of-charge battery available.",
  },
  {
    id: "rider",
    category: "Gig Mobility",
    title: "Commercial Delivery Ergonomics",
    subtitle: "Tuned for 8-12 hour daily shifts across Mumbai traffic corridors",
    image: withBasePath("/images/delivery-rider-20261130.png"),
    specs: [
      { label: "Payload Capacity", value: "150 kg Tested" },
      { label: "Seat Comfort", value: "High-Density Foam" },
      { label: "Carrier Mount", value: "Universal Bag Rack" },
      { label: "Lighting", value: "360° Safety Lumens" },
    ],
    description: "Designed for commercial delivery professionals. Balanced weight distribution ensures stability even with heavy food and grocery crates, while high ground clearance tackles potholes effortlessly.",
  },
  {
    id: "fleet",
    category: "Enterprise Fleet",
    title: "High-Capacity Fleet Hub Depot",
    subtitle: "Centralized fleet staging, diagnostics, and overnight balancing",
    image: withBasePath("/images/fleet-depot-20261130.png"),
    specs: [
      { label: "Fleet Capacity", value: "Scalable Depots" },
      { label: "Remote Diagnostics", value: "Continuous 4G" },
      { label: "Servicing SLA", value: "Under 2 Hours" },
      { label: "Uptime Metric", value: "99.4% Verified" },
    ],
    description: "Our centralized mobility hub in Saki Naka acts as the operational nerve center, offering rapid swap support, preventative diagnostics, and overnight charging balancing for high-volume B2B fleets.",
  },
];

export default function EvExperience() {
  const [selectedItem, setSelectedItem] = useState<ShowcaseItem>(SHOWCASE[0]);

  const handleSelect = (item: ShowcaseItem) => {
    setSelectedItem(item);
    playTechClick(550, 0.05);
  };

  return (
    <section id="experience" className="hidden lg:block py-24 bg-slate-50 text-[#0F172A] border-t border-slate-200/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#075C35] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#075C35]" />
            <span>Hardware & Ecosystem Showcase</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#0F172A] tracking-tight">
            The EV Experience. <br />
            <span className="text-[#075C35]">Precision Engineering for Real Roads.</span>
          </h2>

          <p className="text-base text-slate-600">
            Take an inside look at the technology powering SCOOTERR&apos;s electric mobility revolution.
          </p>
        </div>

        {/* Interactive Selector Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 mb-8">
          {SHOWCASE.map((item) => {
            const isSelected = selectedItem.id === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item)}
                className={`p-3 sm:p-4 rounded-xl sm:rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "bg-[#075C35] border-[#075C35] shadow-md text-white"
                    : "bg-white border-slate-200 text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/20"
                }`}
              >
                <span className={`text-[9px] sm:text-[10px] font-mono uppercase tracking-wider block ${
                  isSelected ? "text-emerald-200 font-bold" : "text-[#075C35]"
                }`}>
                  {item.category}
                </span>
                <h4 className={`text-xs sm:text-sm font-extrabold mt-1 line-clamp-1 ${
                  isSelected ? "text-white" : "text-[#0F172A]"
                }`}>
                  {item.title}
                </h4>
              </button>
            );
          })}
        </div>

        {/* Selected Showcase Feature Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedItem.id}
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-xl"
          >
            {/* Image Showcase */}
            <div className="lg:col-span-7 relative">
              <div className="relative aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-slate-100 group">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 border border-slate-200 shadow-sm">
                  <span className="text-xs font-mono font-bold text-[#075C35]">{selectedItem.category}</span>
                </div>
              </div>
            </div>

            {/* Spec Breakdown */}
            <div className="lg:col-span-5 space-y-5">
              <div className="space-y-1.5">
                <span className="text-xs font-mono uppercase tracking-widest text-[#075C35] font-bold">
                  Engineering Profile
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                  {selectedItem.title}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-[#075C35]">
                  {selectedItem.subtitle}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">
                  {selectedItem.description}
                </p>
              </div>

              {/* Technical Spec Matrix */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <h5 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Verified Technical Specs
                </h5>
                <div className="grid grid-cols-2 gap-2">
                  {selectedItem.specs.map((sp, idx) => (
                    <div key={idx} className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      <span className="text-[10px] uppercase text-slate-500 block">{sp.label}</span>
                      <span className="text-xs font-bold text-[#075C35] block mt-0.5">{sp.value}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
