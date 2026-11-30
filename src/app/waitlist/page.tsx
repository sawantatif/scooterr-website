"use client";

import React, { useState } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import BrandLogo from "@/components/BrandLogo";
import { 
  Sparkles, 
  ArrowLeft, 
  CheckCircle2, 
  AlertCircle, 
  ShieldCheck, 
  Zap, 
  Clock
} from "lucide-react";
import { playPowerHum, playTechClick } from "@/utils/sound";
import { apiUrl } from "@/lib/site-paths";

export default function WaitlistPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    city: "Mumbai",
    category: "Delivery Rider (Swiggy/Zomato/Blinkit/Zepto)",
    fleetSize: "",
    notes: "",
    honeypot: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [confirmedId, setConfirmedId] = useState("");
  const [isDuplicate, setIsDuplicate] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const triggerCelebration = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#075C35", "#10B981", "#1E293B", "#FFFFFF"],
      });
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ["#075C35", "#10B981"],
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ["#075C35", "#10B981"],
        });
      }, 250);
    } catch {
      // safe fallback
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      setErrorMessage("Please enter your full name (at least 2 letters).");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    const digitsOnly = formData.phone.replace(/\D/g, "");
    const cleanPhone = digitsOnly.startsWith("91") && digitsOnly.length === 12 ? digitsOnly.slice(2) : digitsOnly;
    if (cleanPhone.length !== 10) {
      setErrorMessage("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    setStatus("loading");
    playTechClick(500, 0.08);

    try {
      const res = await fetch(apiUrl("/api/waitlist"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          phone: cleanPhone,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setConfirmedId(data.id || `SCT-${Date.now().toString().slice(-6)}`);
        setIsDuplicate(!!data.duplicate);
        triggerCelebration();
        playPowerHum();
      } else {
        setStatus("error");
        setErrorMessage(data.message || "Failed to submit waitlist registration. Please retry.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network error occurred. Please try again or reach us at info@ferryautomotive.in");
    }
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0F172A] selection:bg-[#075C35] selection:text-white flex flex-col justify-between relative overflow-hidden py-8 sm:py-12">
      {/* Subtle ambient lighting */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-50 rounded-full blur-[140px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-slate-200/50 rounded-full blur-[160px] pointer-events-none -z-10"></div>
      <div className="absolute inset-0 bg-clean-grid opacity-60 pointer-events-none -z-10"></div>

      {/* Top Header */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full flex items-center justify-between mb-8 sm:mb-12">
        <BrandLogo size="md" />

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#075C35] transition-colors shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Homepage</span>
        </Link>
      </div>

      {/* Main Waitlist Body */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 w-full flex-1 flex items-center justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center w-full">
          
          {/* Left Column: Vision & Benefits */}
          <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#075C35] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#075C35]" />
              <span>Priority Access Program</span>
            </div>

            <h1 className="text-3xl sm:text-4xl xl:text-5xl font-black text-[#0F172A] tracking-tight leading-tight">
              Your Electric Journey <br />
              <span className="text-[#075C35]">Starts Here.</span>
            </h1>

            {/* Value bullets */}
            <div className="space-y-3 pt-2 text-left">
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <Clock className="w-5 h-5 text-[#075C35] shrink-0" />
                <span className="text-xs text-slate-700">
                  <strong>Zero Charging Wait:</strong> 90-second automated battery swaps across Mumbai.
                </span>
              </div>
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <Zap className="w-5 h-5 text-[#075C35] shrink-0" />
                <span className="text-xs text-slate-700">
                  <strong>Heavy Fuel Savings:</strong> Save up to ₹8,000 - ₹12,000 monthly compared to petrol.
                </span>
              </div>
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <ShieldCheck className="w-5 h-5 text-[#075C35] shrink-0" />
                <span className="text-xs text-slate-700">
                  <strong>Zero Battery Liability:</strong> Battery-as-a-service with 100% replacement warranty.
                </span>
              </div>
            </div>

          </div>

          {/* Right Column: Waitlist Registration Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-xl relative overflow-hidden">
              
              {status === "success" ? (
                <div className="py-12 text-center space-y-6">
                  <div className="w-20 h-20 rounded-full bg-emerald-100 border-2 border-[#075C35] flex items-center justify-center text-[#075C35] mx-auto shadow-md">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#075C35]">
                      Registration Confirmed
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black text-[#0F172A]">
                      {isDuplicate ? "Welcome Back to SCOOTERR!" : "You're on the Priority List!"}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                      Thank you for joining SCOOTERR — Farrrr...Se Nikal Jao. A confirmation dispatch has been logged and sent to <strong>info@ferryautomotive.in</strong>.
                    </p>
                  </div>

                  {/* Confirmation Badge */}
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 inline-block max-w-sm w-full">
                    <span className="text-[10px] uppercase text-slate-500 font-mono block">Your Registration ID</span>
                    <span className="text-2xl font-black text-[#075C35] font-mono tracking-widest block mt-0.5">
                      {confirmedId}
                    </span>
                    <span className="text-[11px] text-slate-600 mt-1 block">
                      Category: {formData.category.split("(")[0]}
                    </span>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <Link
                      href="/"
                      className="px-6 py-3 rounded-full bg-[#075C35] hover:bg-[#053820] text-white font-bold text-xs sm:text-sm transition-all shadow-md"
                    >
                      Return to Homepage
                    </Link>
                    <button
                      onClick={() => {
                        setStatus("idle");
                        setFormData({
                          fullName: "",
                          email: "",
                          phone: "",
                          city: "Mumbai",
                          category: "Delivery Rider (Swiggy/Zomato/Blinkit/Zepto)",
                          fleetSize: "",
                          notes: "",
                          honeypot: "",
                        });
                      }}
                      className="px-5 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-xs sm:text-sm text-slate-700 font-bold transition-colors"
                    >
                      Register Another User
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-[#0F172A]">
                      Join the SCOOTERR Waitlist
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Fill out your details to get priority rollout updates in Mumbai.
                    </p>
                  </div>

                  {/* Honeypot field (hidden from real users for spam bots) */}
                  <div className="hidden">
                    <label>Do not fill this</label>
                    <input
                      type="text"
                      name="honeypot"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.honeypot}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Full Name */}
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      placeholder="e.g. Sameer Khan"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-[#075C35] transition-colors"
                    />
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="sameer@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-[#075C35] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">
                        Mobile Number (India) *
                      </label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-500 font-semibold">
                          +91
                        </span>
                        <input
                          type="tel"
                          name="phone"
                          required
                          maxLength={10}
                          placeholder="9320225603"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm font-mono focus:outline-none focus:border-[#075C35] transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  {/* City & Category */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">
                        Primary City *
                      </label>
                      <select
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-[#075C35] transition-colors"
                      >
                        <option value="Mumbai">Mumbai (Central / Western / Harbour)</option>
                        <option value="Navi Mumbai">Navi Mumbai</option>
                        <option value="Thane">Thane & Kalyan</option>
                        <option value="Pune">Pune</option>
                        <option value="Delhi NCR">Delhi NCR</option>
                        <option value="Bengaluru">Bengaluru</option>
                        <option value="Hyderabad">Hyderabad</option>
                        <option value="Other">Other City in India</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">
                        I am interested as a *
                      </label>
                      <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-[#075C35] transition-colors"
                      >
                        <option value="Delivery Rider (Swiggy/Zomato/Blinkit/Zepto)">
                          Delivery Rider (Gig Economy)
                        </option>
                        <option value="Commercial Fleet Manager">
                          Commercial Fleet Manager (3PL / B2B)
                        </option>
                        <option value="Battery Swapping Station Host">
                          Host Battery Swapping Station (Property Owner)
                        </option>
                        <option value="Individual Commuter">
                          Individual Daily Commuter
                        </option>
                        <option value="EV Ecosystem Partner">
                          EV Hardware / Charging Partner
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* Optional Fleet / Notes */}
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">
                      Estimated Fleet Size / Specific Notes (Optional)
                    </label>
                    <input
                      type="text"
                      name="fleetSize"
                      placeholder="e.g. Interested in 10 scooters for last-mile grocery delivery"
                      value={formData.fleetSize}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-[#075C35] transition-colors"
                    />
                  </div>

                  {/* Error Notification */}
                  {errorMessage && (
                    <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 flex items-center gap-2.5 text-red-700 text-xs">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full py-4 rounded-full bg-[#075C35] hover:bg-[#053820] text-white font-black text-sm sm:text-base shadow-lg shadow-[#075C35]/20 hover:scale-[1.01] active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {status === "loading" ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        <span>Confirming Registration...</span>
                      </span>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 text-emerald-300" />
                        <span>Claim Priority Waitlist Spot</span>
                      </>
                    )}
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>
      </div>

      {/* Footer Info */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full text-center text-xs text-slate-500 pt-8 mt-4 border-t border-slate-200">
        SCOOTERR • Farrrr...Se Nikal Jao • Shop No- 8, Andheri - Kurla Rd, Safed Pul, Saki Naka, Mumbai 400072 • +91 93202 25603
      </div>
    </main>
  );
}
