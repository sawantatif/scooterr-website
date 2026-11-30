"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Truck, 
  Store, 
  Handshake, 
  Send, 
  CheckCircle2, 
  AlertCircle,
  ArrowRight
} from "lucide-react";
import { playTechClick, playPowerHum } from "../utils/sound";
import { apiUrl } from "@/lib/site-paths";

export default function PartnerWithUs() {
  const [partnerType, setPartnerType] = useState<"fleet" | "business">("fleet");

  const [formData, setFormData] = useState({
    companyName: "",
    contactPerson: "",
    email: "",
    phone: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePartnerTypeChange = (type: "fleet" | "business") => {
    setPartnerType(type);
    playTechClick(540, 0.04);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch(apiUrl("/api/partner"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          partnerType,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setStatus("success");
        playPowerHum();
      } else {
        setStatus("error");
        setErrorMessage(data.message || "Something went wrong. Please check your details.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please try again or reach us at info@ferryautomotive.in");
    }
  };

  return (
    <section id="partner" className="py-16 sm:py-24 bg-white text-[#0F172A] border-t border-slate-200/80 relative overflow-hidden">
      {/* Background glow accents */}
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-emerald-50/50 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-10 w-[300px] h-[300px] bg-slate-100 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#075C35] text-[11px] sm:text-xs font-bold uppercase tracking-widest">
            <Handshake className="w-3.5 h-3.5 text-[#075C35]" />
            <span>Commercial B2B Partnerships</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0F172A] tracking-tight">
            Partner With <span className="text-[#075C35]">SCOOTERR</span>
          </h2>
          <Link
            href="/franchise"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#075C35] hover:text-[#053820]"
          >
            Explore franchise opportunities <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Why Partner & 2 Distinct Tracks */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-black text-[#0F172A] tracking-tight">
                Two Purpose-Built Partnership Tracks
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Choose the program tailored to your commercial infrastructure or delivery fleet requirements:
              </p>
            </div>

            {/* Track 1: Fleet Partner */}
            <div 
              onClick={() => handlePartnerTypeChange("fleet")}
              className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                partnerType === "fleet"
                  ? "bg-emerald-50/70 border-[#075C35] shadow-md ring-1 ring-[#075C35]/20"
                  : "bg-slate-50 border-slate-200 hover:border-slate-300"
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  partnerType === "fleet" ? "bg-[#075C35] text-white" : "bg-emerald-100 text-[#075C35]"
                }`}>
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-[#0F172A]">
                    1. Delivery &amp; Fleet Partners
                  </h4>
                  <span className="text-[10px] font-mono font-bold text-[#075C35] uppercase tracking-wider">
                    For 3PLs, Gig Fleets &amp; Logistics
                  </span>
                </div>
              </div>
            </div>

            {/* Track 2: Business & Host Partner */}
            <div 
              onClick={() => handlePartnerTypeChange("business")}
              className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                partnerType === "business"
                  ? "bg-emerald-50/70 border-[#075C35] shadow-md ring-1 ring-[#075C35]/20"
                  : "bg-slate-50 border-slate-200 hover:border-slate-300"
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  partnerType === "business" ? "bg-[#075C35] text-white" : "bg-emerald-100 text-[#075C35]"
                }`}>
                  <Store className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-[#0F172A]">
                    2. Business &amp; Station Host Partners
                  </h4>
                  <span className="text-[10px] font-mono font-bold text-[#075C35] uppercase tracking-wider">
                    For Space Owners &amp; Retail Hosts
                  </span>
                </div>
              </div>
            </div>

            {/* Direct Contact Card */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200 text-xs text-slate-600 space-y-1 shadow-xs">
              <div className="font-bold text-[#0F172A] text-xs">Direct Corporate Desk:</div>
              <div>Phone: <strong className="text-slate-900">+91 93202 25603</strong></div>
              <div>Email: <strong className="text-[#075C35]">info@ferryautomotive.in</strong></div>
              <div className="text-[11px] text-slate-500 pt-1">
                Shop No- 8, Andheri-Kurla Rd, Safed Pul, Saki Naka, Mumbai 400072
              </div>
            </div>

          </div>

          {/* Right Column: Tailored Partnership Enquiry Form */}
          <div className="lg:col-span-7 bg-[#F8FAFC] p-5 sm:p-8 rounded-3xl border border-slate-200 shadow-sm relative">
            
            {/* Top Switcher Tabs */}
            <div className="mb-6 pb-5 border-b border-slate-200/80">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-2">
                Select Partnership Track
              </div>
              
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-200/70 rounded-2xl">
                <button
                  type="button"
                  onClick={() => handlePartnerTypeChange("fleet")}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                    partnerType === "fleet"
                      ? "bg-white text-[#075C35] shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Truck className="w-4 h-4" />
                  <span>Fleet Partner</span>
                </button>

                <button
                  type="button"
                  onClick={() => handlePartnerTypeChange("business")}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                    partnerType === "business"
                      ? "bg-white text-[#075C35] shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Store className="w-4 h-4" />
                  <span>Business &amp; Space</span>
                </button>
              </div>
            </div>

            {/* Form State Success */}
            {status === "success" ? (
              <div className="py-10 text-center space-y-4 animate-in fade-in duration-300">
                <div className="w-14 h-14 rounded-full bg-emerald-100 border-2 border-[#075C35] flex items-center justify-center text-[#075C35] mx-auto shadow-md">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                
                <div className="space-y-1">
                  <h4 className="text-xl sm:text-2xl font-black text-[#0F172A]">
                    Enquiry received!
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong>{formData.contactPerson}</strong>. We will contact you soon.
                  </p>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={() => {
                      setStatus("idle");
                      setFormData({
                        companyName: "",
                        contactPerson: "",
                        email: "",
                        phone: "",
                      });
                    }}
                    className="px-5 py-2.5 rounded-full bg-[#075C35] hover:bg-[#053820] text-white text-xs font-bold transition-all shadow-sm"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Row 1: Company Name & Contact Person */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-600 block mb-1">
                      Organization / Company *
                    </label>
                    <input
                      type="text"
                      name="companyName"
                      required
                      placeholder={partnerType === "fleet" ? "e.g., QuickDash Logistics" : "e.g., Mayfair Retail Hub"}
                      value={formData.companyName}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-xs font-medium focus:outline-none focus:border-[#075C35] focus:ring-2 focus:ring-[#075C35]/15 transition-all"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-600 block mb-1">
                      Contact Person Name *
                    </label>
                    <input
                      type="text"
                      name="contactPerson"
                      required
                      placeholder="e.g., Rajesh Sharma"
                      value={formData.contactPerson}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-xs font-medium focus:outline-none focus:border-[#075C35] focus:ring-2 focus:ring-[#075C35]/15 transition-all"
                    />
                  </div>
                </div>

                {/* Row 2: Work Email & Phone Number */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-600 block mb-1">
                      Business Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="rajesh@company.in"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-xs font-medium focus:outline-none focus:border-[#075C35] focus:ring-2 focus:ring-[#075C35]/15 transition-all"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-600 block mb-1">
                      Mobile Number (+91) *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="98202 25603"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-xs font-medium focus:outline-none focus:border-[#075C35] focus:ring-2 focus:ring-[#075C35]/15 transition-all"
                    />
                  </div>
                </div>

                {status === "error" && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 flex items-center gap-2 text-red-700 text-xs">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full py-3.5 rounded-xl bg-[#075C35] hover:bg-[#053820] text-white font-extrabold text-xs sm:text-sm tracking-wide shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50 hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                >
                  {status === "loading" ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Submitting...</span>
                    </span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Enquiry</span>
                    </>
                  )}
                </button>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
