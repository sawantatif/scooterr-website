# SCOOTERR — Farrrr...Se Nikal Jao ⚡
### Premium, Animated, Next-Generation EV Mobility & Battery Swapping Website

> **Brand Tagline:** *"Farrrr...Se Nikal Jao"*  
> **Headquarters Hub:** Shop No- 8, Andheri - Kurla Rd, Opp. Aishaa Banquet Hall, Near Petrol Pump, Mayfair Industrial Area, Safed Pul, Saki Naka, Mumbai, Maharashtra 400072, India  
> **Corporate Email:** info@ferryautomotive.in  
> **Corporate Phone:** +91 93202 25603  

---

## 🚀 Overview

**SCOOTERR** is Mumbai's premier electric mobility ecosystem, purpose-built for gig delivery riders, commercial fleets, and forward-looking urban commuters. Inspired by world-class EV technology startups and modern battery-swapping networks, SCOOTERR addresses Mumbai's challenging urban terrain with:

- **Commercial-Grade Electric Two-Wheelers:** Heavy-duty chassis, dual disc brakes, regenerative braking, and IP67 waterproof design.
- **90-Second Fast Battery Swapping:** Automated swapping stations eliminating 4-6 hour slow charging queues.
- **Rider Economic Empowerment:** Saves up to ₹8,000 – ₹12,000 monthly over petrol expenses.
- **Intelligent Fleet Telematics:** Live 4G state-of-charge tracking, anti-theft geofencing, and proactive maintenance.
- **B2B Fleet & Host Partnerships:** Complete turnkey fleet electrification and retail space monetization.

---

## 🎨 Creative Direction & Motion System

- **Hero Experience:** Directly inspired by the high-tech EV reference aesthetic with radiant emerald neon backdrops, matte dark scooter hardware, floating glassmorphic dock, right-side pagination indicators, and interactive clickable tech hotspots (Tires/Regen, Smart Cockpit, Safety Lumens, Dual Swappable Battery Bay).
- **Web Audio Feedback:** Subtle, futuristic synthesizers that produce tactile sound cues on button clicks and hotspot interactions (with a 1-click mute/unmute toggle in the navbar).
- **Interactive ROI Calculator:** Real-time comparison between petrol ICE costs (at ₹104/L Mumbai rates) and SCOOTERR battery swapping, highlighting direct monthly profits and CO₂ emissions offset.
- **B2B Partner Portal:** Direct intake system for commercial delivery fleets (Zomato, Swiggy, Zepto, Blinkit) and real estate station hosts.
- **Dedicated `/waitlist` Page:** Fully validated registration flow with spam protection (honeypots), Indian 10-digit mobile verification, instant `canvas-confetti` fireworks, and transactional email routing.

---

## 🎨 Brand Color Palette

| Color | Hex | Usage |
|---|---|---|
| **Dark Background** | `#071B12` | Primary cinematic page backdrop |
| **Dark Surface** | `#0B2418` | Frosted glass cards and container layers |
| **Forest Green** | `#075C35` | Gradients, brand badges, and depth layers |
| **Deep Green** | `#063B25` | Deep contrast card backgrounds and borders |
| **Electric Green** | `#16A05A` | Primary brand actions, accents, and glow effects |
| **Lime Accent** | `#B6F36B` | High-energy highlights, active states, and callout pins |
| **Off White** | `#F7FAF7` | Clean, high-legibility headings and labels |
| **Charcoal** | `#17221C` | Secondary tech pill backgrounds |

---

## 🛠️ Tech Stack

- **Framework:** Next.js (App Router, Turbopack)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4 with custom neon glow utilities
- **Motion:** Framer Motion
- **Icons:** Lucide React
- **Celebration:** Canvas Confetti
- **Email:** Resend API integration (to `info@ferryautomotive.in`)
- **Data Persistence:** Cloudflare Durable Objects for waitlist and partner submissions, plus transactional email alerts

---

## ⚡ Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run locally
Run the API Worker and website in separate terminals:
```bash
npm run worker:dev
npm run dev
```
Open [http://localhost:3000](http://localhost:3000). To test form email delivery, create `worker/.dev.vars` with your Resend key:
```env
RESEND_API_KEY=re_your_api_key_here
```

### 3. Build the static site
```bash
npm run build
```
The export is written to `out/`. The deployment workflow sets the GitHub Pages base path and API URL automatically.

## 🚀 GitHub Pages Deployment

The workflow at `.github/workflows/deploy.yml` deploys the static Next.js export to GitHub Pages on every push to `main`. It also deploys the form API to Cloudflare Workers because GitHub Pages cannot run Next.js POST route handlers.

1. In GitHub, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**.
2. Add these repository Actions secrets under **Settings → Secrets and variables → Actions**:
   - `CLOUDFLARE_API_TOKEN` — a Cloudflare API token with permission to deploy Workers.
   - `CLOUDFLARE_ACCOUNT_ID` — the Cloudflare account ID.
   - `RESEND_API_KEY` — the Resend key used for form notification emails.
3. Push to `main` or run **Deploy SCOOTERR to GitHub Pages** manually from the Actions tab.

The workflow builds for `https://sawantatif.github.io/scooterr-website`; update the base path and public URL in the workflow if the repository name or Pages URL changes. Do not commit credentials.

---

## 📂 Project Structure

```
scooterr/
├── worker/                    # Cloudflare Worker API and Durable Object storage
├── public/
│   ├── robots.txt
│   ├── sitemap.xml
│   └── images/                # High-res EV imagery & reference assets
│       ├── hero-scooter.png
│       ├── battery-swap-kiosk.jpg
│       ├── delivery-rider.jpg
│       ├── fleet-depot.jpg
│       └── battery-pack.jpg
├── src/
│   ├── app/
│   │   ├── waitlist/
│   │   │   └── page.tsx           # Dedicated /waitlist page with confetti
│   │   ├── globals.css            # Tailwind theme, glows, and animations
│   │   ├── layout.tsx             # SEO metadata, Open Graph, fonts
│   │   ├── page.tsx               # Flagship single-page experience
│   │   ├── robots.ts              # Robots configuration
│   │   └── sitemap.ts             # Static XML sitemap
│   ├── components/
│   │   ├── BrandLogo.tsx          # Animated SCOOTERR emblem & tagline
│   │   ├── Navbar.tsx             # Sticky blurred nav, audio toggle, mobile drawer
│   │   ├── Hero.tsx               # Flagship hero with interactive hotspots & dock
│   │   ├── BrandIntro.tsx         # "More Than Mobility. A Movement." narrative
│   │   ├── Solutions.tsx          # 5 confirmed business offerings with tabs
│   │   ├── HowItWorks.tsx         # 5-step interactive rider & swap journey
│   │   ├── CostCalculator.tsx     # Petrol vs EV interactive ROI slider
│   │   ├── WhyScooterr.tsx        # Commercial durability & value proposition
│   │   ├── EvExperience.tsx       # Hardware, kiosk, battery & depot showcase
│   │   ├── PartnerWithUs.tsx      # B2B fleet & space host enquiry form
│   │   ├── FinalCta.tsx           # High-energy closing banner
│   │   └── Footer.tsx             # Verified Mumbai address, phone, email, links
│   └── utils/
│       └── sound.ts               # Web Audio API futuristic sound synthesizer
├── .env.example
├── package.json
└── tsconfig.json
```

---

## 🌟 Verified Company Details

- **Company / Trade Name:** SCOOTERR (Ferry Automotive)
- **Official Email:** `info@ferryautomotive.in`
- **Phone:** `+91 93202 25603`
- **Registered Hub Address:** Shop No- 8, Andheri - Kurla Rd, Opp. Aishaa Banquet Hall, Near Petrol Pump, Mayfair Industrial Area, Safed Pul, Saki Naka, Mumbai, Maharashtra 400072, India
