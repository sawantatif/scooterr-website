"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { withBasePath } from "@/lib/site-paths";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  showScooter?: boolean;
}

export default function BrandLogo({ className = "", size = "md", showScooter = false }: BrandLogoProps) {
  const isLarge = size === "lg";
  const isSmall = size === "sm";

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-4 sm:gap-5 group transition-opacity hover:opacity-95 shrink-0 ${className}`}
    >
      <div className={`shrink-0 flex flex-col items-center justify-center transition-transform duration-200 group-hover:scale-105 ${
        isLarge ? "w-24" : isSmall ? "w-12" : "w-12 sm:w-16"
      }`}>
        <div className={`relative ${isLarge ? "h-16 w-16" : isSmall ? "h-8 w-8" : "h-8 w-8 sm:h-11 sm:w-11"}`}>
          <Image
            src={withBasePath("/images/scooterr-emblem.png")}
            alt="FERR-E"
            fill
            sizes="(max-width: 639px) 32px, 44px"
            className="object-contain"
            priority
          />
        </div>
        <span className={`font-black leading-none tracking-[-0.06em] text-[#075C35] ${
          isLarge ? "text-xl" : isSmall ? "text-[9px]" : "text-[9px] sm:text-[20px]"
        }`}>
          FERR-E
        </span>
      </div>
      <span aria-hidden="true" className={`h-10 sm:h-14 border-l border-slate-300 ${
        isLarge ? "h-20" : isSmall ? "h-10" : ""
      }`} />
      {showScooter && (
        <div className="relative h-[68px] w-[78px] shrink-0 sm:h-24 sm:w-[110px] lg:h-[90px] lg:w-[110px]">
          <Image
            src={withBasePath("/images/scooterr-navbar-vertical.png")}
            alt="SCOOTERR — Farrrr...Se Nikal Jao"
            fill
            sizes="(max-width: 639px) 78px, (max-width: 1023px) 110px, 110px"
            className="object-contain"
            priority
          />
        </div>
      )}
      {!showScooter && (
        <span className={`font-black leading-none tracking-tight text-[#FF7A45] ${
          isLarge ? "text-5xl" : isSmall ? "text-xl" : "text-[22px] sm:text-[34px]"
        }`}>
          SCOOTERR
        </span>
      )}
    </Link>
  );
}
