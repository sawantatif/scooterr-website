import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import WhatsAppButton from "@/components/WhatsAppButton";
import { siteUrl, withBasePath } from "@/lib/site-paths";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#075C35",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "SCOOTERR — Farrrr...Se Nikal Jao | Electric Mobility & Battery Swapping Mumbai",
  description:
    "Mumbai's next-generation electric mobility ecosystem. High-uptime commercial electric two-wheelers, 90-second automated battery swapping, and turnkey fleet telematics for delivery riders.",
  keywords: [
    "SCOOTERR",
    "Farrrr Se Nikal Jao",
    "Electric Mobility Mumbai",
    "Battery Swapping India",
    "Swiggy Zomato EV Scooter",
    "Blinkit Zepto Delivery EV",
    "Saki Naka EV Hub",
    "Commercial Electric Two Wheeler",
  ],
  authors: [{ name: "SCOOTERR (Ferry Automotive)" }],
  openGraph: {
    title: "SCOOTERR — Farrrr...Se Nikal Jao | Electric Mobility & Battery Swapping",
    description:
      "Smarter mobility. Faster journeys. A cleaner tomorrow. Purpose-built commercial EVs with 90-second rapid battery swapping in Mumbai.",
    url: siteUrl,
    siteName: "SCOOTERR",
    images: [
      {
        url: withBasePath("/images/scooterr-branded-scooter-20261130-cutout.png"),
        width: 1200,
        height: 630,
        alt: "SCOOTERR Commercial Electric Scooter",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SCOOTERR — Farrrr...Se Nikal Jao",
    description: "Next-generation electric mobility & battery swapping ecosystem in Mumbai.",
    images: [withBasePath("/images/scooterr-branded-scooter-20261130-cutout.png")],
  },
  icons: {
    icon: withBasePath("/images/scooterr-emblem.png"),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth antialiased bg-[#F8FAFC]`}
    >
      <body className="min-h-screen bg-[#F8FAFC] text-[#0F172A] overflow-x-hidden">
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
