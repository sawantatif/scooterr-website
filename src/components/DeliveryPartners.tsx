"use client";

import React from "react";

interface PartnerLogo {
  name: string;
  symbol: React.ReactNode;
  brandColor?: string;
}

export default function DeliveryPartners() {
  const row1: PartnerLogo[] = [
    {
      name: "swiggy",
      symbol: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#FC8019]" fill="currentColor">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
        </svg>
      ),
    },
    {
      name: "zomato",
      symbol: (
        <span className="font-black text-sm italic tracking-tighter text-[#E23744] px-1 bg-red-50 rounded">
          Z
        </span>
      ),
    },
    {
      name: "blinkit",
      symbol: (
        <span className="w-4 h-4 rounded-full bg-[#F8CB46] text-[#0C831F] flex items-center justify-center font-black text-[10px]">
          b
        </span>
      ),
    },
    {
      name: "amazon",
      symbol: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#FF9900]" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M3 17c4 3 14 3 18-2" strokeLinecap="round" />
          <path d="M19 14l2 1-1 2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
  ];

  const row2: PartnerLogo[] = [
    {
      name: "bigbasket",
      symbol: (
        <span className="w-4 h-4 rounded bg-[#E23744] text-white flex items-center justify-center font-bold text-[9px]">
          bb
        </span>
      ),
    },
    {
      name: "zepto",
      symbol: (
        <span className="w-4 h-4 rounded-full bg-[#7B2CBF] text-white flex items-center justify-center font-black text-[9px]">
          Z
        </span>
      ),
    },
    {
      name: "Flipkart",
      symbol: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#2874F0]" fill="currentColor">
          <path d="M6 2h12a2 2 0 012 2v16a2 2 0 01-2 2H6a2 2 0 01-2-2V4a2 2 0 012-2zm4 4v4h4V6h-4zm0 6v6h4v-6h-4z" />
        </svg>
      ),
    },
    {
      name: "PORTER",
      symbol: (
        <span className="w-4 h-4 rounded bg-[#0052CC] text-white flex items-center justify-center font-extrabold text-[9px]">
          P
        </span>
      ),
    },
  ];

  const row3: PartnerLogo[] = [
    {
      name: "shadowfax",
      symbol: (
        <span className="w-4 h-4 rounded-full bg-[#2B45A2] text-white flex items-center justify-center font-black text-[9px]">
          SF
        </span>
      ),
    },
    {
      name: "rapido",
      symbol: (
        <span className="w-4 h-4 rounded-full bg-[#FFE01B] text-slate-900 flex items-center justify-center font-black text-[9px]">
          R
        </span>
      ),
    },
    {
      name: "dunzo",
      symbol: (
        <span className="w-4 h-4 rounded bg-[#00B14F] text-white flex items-center justify-center font-black text-[9px]">
          D
        </span>
      ),
    },
    {
      name: "DELHIVERY",
      symbol: (
        <span className="w-4 h-4 rounded bg-[#E4002B] text-white flex items-center justify-center font-extrabold text-[9px]">
          D
        </span>
      ),
    },
  ];

  const allPartners = [...row1, ...row2, ...row3];

  return (
    <section className="py-8 sm:py-12 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Exact Layout matching reference image: Left title with vertical border, Right 3 rows with horizontal dividers */}
        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          
          {/* Left Column: Heading */}
          <div className="md:col-span-4 flex items-center justify-start md:pr-10 pb-6 md:pb-0 border-b md:border-b-0 md:border-r border-slate-200">
            <h3 className="text-xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight leading-snug">
              Trusted by our <br />
              customers &amp; <br className="hidden md:inline" />
              partners
            </h3>
          </div>

          {/* Company logos */}
          <div className="md:col-span-8 flex flex-col justify-center pt-2 md:pt-0 md:pl-10">
            <div className="md:hidden overflow-hidden border-b border-slate-200 py-5">
              <div className="animate-marquee gap-8">
                {Array.from({ length: 3 }, (_, copyIndex) => (
                  <div
                    key={copyIndex}
                    aria-hidden={copyIndex > 0}
                    className="flex shrink-0 items-center gap-8 pr-8"
                  >
                    {allPartners.map((item) => (
                      <div key={item.name} className="flex shrink-0 items-center gap-2 opacity-85">
                        {item.symbol}
                        <span className="text-sm font-bold tracking-tight text-slate-800">
                          {item.name}
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden md:block">
            {/* Row 1 */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-4 py-4 sm:py-5 border-b border-slate-200 items-center">
              {row1.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 hover:opacity-100 opacity-80 transition-opacity cursor-pointer group"
                >
                  <div className="shrink-0 transition-transform group-hover:scale-110">
                    {item.symbol}
                  </div>
                  <span className="text-sm font-bold text-slate-800 tracking-tight group-hover:text-[#075C35] transition-colors">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-4 py-4 sm:py-5 border-b border-slate-200 items-center">
              {row2.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 hover:opacity-100 opacity-80 transition-opacity cursor-pointer group"
                >
                  <div className="shrink-0 transition-transform group-hover:scale-110">
                    {item.symbol}
                  </div>
                  <span className="text-sm font-bold text-slate-800 tracking-tight group-hover:text-[#075C35] transition-colors">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>

            {/* Row 3 */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-4 pt-4 sm:pt-5 items-center">
              {row3.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 hover:opacity-100 opacity-80 transition-opacity cursor-pointer group"
                >
                  <div className="shrink-0 transition-transform group-hover:scale-110">
                    {item.symbol}
                  </div>
                  <span className="text-sm font-bold text-slate-800 tracking-tight group-hover:text-[#075C35] transition-colors">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
