"use client";

import React from "react";
import Link from "next/link";
import BrandLogo from "./BrandLogo";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { playTechClick } from "../utils/sound";

export default function Footer() {
  const quickLinks = [
    { name: "About", href: "/#about" },
    { name: "Solutions", href: "/#solutions" },
    { name: "How It Works", href: "/#how-it-works" },
    { name: "Savings", href: "/#calculator" },
    { name: "Partners", href: "/#partner" },
    { name: "Franchise", href: "/franchise" },
    { name: "Waitlist", href: "/waitlist" },
  ];

  return (
    <footer id="contact" className="bg-[#051910] text-slate-300 border-t border-[#075C35]/40 py-8 sm:py-12 relative overflow-hidden font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_auto_minmax(0,1fr)] items-center gap-x-8 gap-y-6 pb-6 sm:pb-8 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="space-y-2 min-w-0">
            <BrandLogo size="md" />
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Next-generation commercial EV mobility &amp; 90-second automated battery swapping ecosystem across India.
            </p>
          </div>

          {/* Quick Nav Links (Horizontal wrap, compact for mobile) */}
          <div className="flex flex-wrap lg:max-w-[250px] items-center gap-x-4 gap-y-2 text-xs font-medium">
            {quickLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => playTechClick(480, 0.04)}
                className="text-slate-300 hover:text-[#B6F36B] transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Quick Action Buttons (Call / Email / Waitlist) */}
          <div className="flex flex-wrap lg:justify-end items-center gap-2 sm:gap-2.5">
            <a
              href="tel:+919320225603"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/15 text-white text-xs font-mono transition-colors border border-white/15"
            >
              <Phone className="w-3.5 h-3.5 text-[#B6F36B]" />
              <span>+91 93202 25603</span>
            </a>

            <a
              href="mailto:info@ferryautomotive.in"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/15 text-white text-xs font-mono transition-colors border border-white/15"
            >
              <Mail className="w-3.5 h-3.5 text-[#B6F36B]" />
              <span>info@ferryautomotive.in</span>
            </a>

            <Link
              href="/waitlist"
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#075C35] hover:bg-[#10B981] text-white font-bold text-xs transition-all shadow-xs"
            >
              <span>Join Waitlist</span>
              <ArrowUpRight className="w-3 h-3 text-emerald-200" />
            </Link>
          </div>

        </div>

        {/* Bottom Bar: Address & Copyright (Short & Clean) */}
        <div className="pt-4 sm:pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-slate-400">
          <div className="flex items-start sm:items-center gap-1.5 text-slate-400 max-w-full">
            <MapPin className="w-3.5 h-3.5 text-[#B6F36B] shrink-0" />
            <span>Shop No-8, Andheri-Kurla Rd, Safed Pul, Saki Naka, Mumbai 400072</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span>&copy; 2026 SCOOTERR (Ferry Automotive)</span>
            <span>&bull;</span>
            <span className="text-[#F97316] font-semibold italic">Farrrr...Se Nikal Jao</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
