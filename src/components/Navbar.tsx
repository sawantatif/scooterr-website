"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import BrandLogo from "./BrandLogo";
import { Menu, X, ArrowUpRight, Volume2, VolumeX, Sparkles } from "lucide-react";
import { toggleSound, playTechClick } from "../utils/sound";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSoundToggle = () => {
    const state = toggleSound();
    setSoundOn(state);
    if (state) playTechClick(540, 0.08);
  };

  const navLinks = [
    { name: "About", href: "/#about" },
    { name: "Partners", href: "/#partners" },
    { name: "Solutions", href: "/#solutions" },
    { name: "How It Works", href: "/#how-it-works" },
    { name: "Savings", href: "/#calculator" },
    { name: "Contact", href: "/#contact" },
    { name: "Franchise", href: "/franchise" },
  ];

  const handleNavClick = () => {
    playTechClick(600, 0.05);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_2px_18px_rgba(15,23,42,0.06)] py-2.5"
            : "bg-white/92 backdrop-blur-sm py-1"
        }`}
      >
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-25 flex items-center justify-between gap-3">
          
          {/* Official Brand Logo */}
          <BrandLogo size="md" showScooter />

          {/* Clean Desktop Navigation (Light theme) */}
          <nav className="hidden lg:flex flex-none items-center gap-0.5 px-3 py-2 rounded-full bg-slate-100 border border-slate-300/80 shadow-[0_2px_8px_rgba(15,23,42,0.06)]">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={handleNavClick}
                className="px-2 py-1.5 text-[12px] xl:text-[14px] whitespace-nowrap font-medium text-slate-800 hover:text-[#075C35] hover:bg-slate-50 rounded-full transition-all duration-150"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right Action & Audio Toggle */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            {/* Audio Toggle */}
            <button
              onClick={handleSoundToggle}
              title={soundOn ? "Sound Effects ON (Click to Mute)" : "Sound Effects OFF (Click to Enable)"}
              className={`p-2 rounded-full border transition-all duration-150 ${
                soundOn
                  ? "bg-emerald-50 border-[#075C35] text-[#075C35]"
                  : "bg-white border-slate-200 text-slate-500 hover:text-slate-800 shadow-2xs"
              }`}
            >
              {soundOn ? <Volume2 className="w-4 h-4 text-[#075C35]" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Waitlist CTA button */}
            <Link
              href="/waitlist"
              onClick={() => playTechClick(720, 0.08)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#075C35] hover:bg-[#053820] text-white font-bold text-xs sm:text-sm shadow-xs transition-all duration-150 hover:scale-[1.02] active:scale-95 whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
              <span>Join Waitlist</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={handleSoundToggle}
              className={`p-2 rounded-full border transition-all ${
                soundOn
                  ? "bg-emerald-50 border-[#075C35] text-[#075C35]"
                  : "bg-white border-slate-200 text-slate-700 shadow-2xs"
              }`}
            >
              {soundOn ? <Volume2 className="w-4 h-4 text-[#075C35]" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-white border border-slate-200 text-slate-800 shadow-2xs focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white/98 backdrop-blur-2xl lg:hidden flex flex-col pt-24 px-6 pb-8 animate-fadeIn border-b border-slate-200">
          <div className="flex flex-col gap-2 flex-1 overflow-y-auto">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={handleNavClick}
                className="text-base font-bold text-slate-800 hover:text-[#075C35] py-3 border-b border-slate-100 flex items-center justify-between"
              >
                <span>{link.name}</span>
                <span className="text-xs text-[#075C35]">→</span>
              </Link>
            ))}
          </div>

          <div className="pt-6 border-t border-slate-200 flex flex-col gap-3">
            <Link
              href="/waitlist"
              onClick={() => {
                playTechClick(720, 0.08);
                setMobileMenuOpen(false);
              }}
              className="w-full text-center py-3.5 rounded-full bg-[#075C35] text-white font-bold text-sm shadow-md flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-emerald-300" />
              <span>Join Priority Waitlist</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <p className="text-center text-xs text-slate-500">
              SCOOTERR • Farrrr...Se Nikal Jao • info@ferryautomotive.in
            </p>
          </div>
        </div>
      )}
    </>
  );
}
