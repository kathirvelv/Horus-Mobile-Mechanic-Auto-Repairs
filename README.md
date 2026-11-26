# 🚗 LD-77 Horus Mobile Mechanic Auto Repairs
### High-Speed Mobile Dispatch Multi-Page Web Application

A responsive, multi-page website built with **React**, **Vite**, **Tailwind CSS**, and **React Router**, custom-crafted for **LD-77 Horus Mobile Auto Repairs**.

> **"Don’t Pay $150 for a Tow Truck. We Bring the Repair Shop to You!"**  
> Serving **Durham, NC**, **Research Triangle Park (RTP)**, and **Chapel Hill, NC**.  
> **Dispatch Hotline:** [(919) 637-8833](tel:9196378833)

---

## 🌟 Brand & Design Identity

- **Primary Brand Color:** Deep Navy Blue (`#1B365D`) — Represents trust, reliability, and engineering precision.
- **Action / Accent Color:** Safety Orange / Red (`#D9381E`) — Represents speed, emergency visibility, and mechanical action.
- **Dark Accents:** `#0D1B2E` & `#0B1728`
- **Typography:** Inter (body) & Montserrat (headings & automotive badging)
- **Custom Logo:** A vector automotive emblem combining the **Eye of Horus** (ancient symbol of protection, acute vision, and restoration) with a mechanical gear/wrench core inside an aerodynamic shield with the **LD-77** racing badge. Available in vector SVG (`/public/logo.svg`, `/public/favicon.svg`) and dynamic React components (`<Logo />`).

---

## 📑 Multi-Page Structure & Features

| Route | Page | Key Features |
|---|---|---|
| `/` | **Home & Rapid Dispatch** | Hero with 1-tap call button, emergency dispatch badge, 3-step workflow, transparent pricing cards, comparison matrix (Save $150 Tow Fee), embedded intake form, 20-mile coverage map, review carousel, and FAQ. |
| `/services` | **Services & Pricing** | Detailed breakdown of Mobile Diagnostics & Computer Scan, Alternators & Charging, Starters & Ignition, Brakes & Rotors, AC Compressors, Battery Delivery, and Cooling Systems. Includes transparent pricing schedule. |
| `/dispatch` | **Instant Repair Intake Form** | Direct intake form matching Section 2 of copy: Vehicle year/make/model, location, multi-select symptom checklist with badges, urgency selector, and live confirmation ticket generator (`LD77-XXXX`). |
| `/service-areas` | **Triangle Service Coverage** | Detailed neighborhood breakdown of Durham, RTP corporate campuses, and Chapel Hill / UNC, interactive SVG 20-mile radius map, and interactive 5-digit zip code checker. |
| `/about` | **About LD-77 Horus Rig** | The story behind the brand, the Horus symbolism, inside our mobile van workshop (hydraulic jacks, CAN-bus scanners, inverter power), ASE certification, and 12-Month / 12,000-Mile Warranty. |
| `/reviews` | **5-Star Customer Reviews** | Testimonials from Marcus T. (RTP), Sarah L. (Chapel Hill), David K. (Durham), Elena R. (Duke), and Tyrone B. Filterable by repair type with a "Leave a Review" modal. |
| `/contact` | **Contact & Hotline** | Dispatch phone `(919) 637-8833`, hours (24/7 roadside emergency), direct messaging form, and service radius info. |

### 📱 Mobile-First Features:
- **Sticky Emergency Bottom Bar:** Visible on mobile screens with immediate **[📞 Call (919) 637-8833]** and **[🚨 Fast Dispatch Form]** buttons.
- **Responsive Drawer Navigation:** Smooth mobile drawer with 1-tap call button.
- **Fast Touch Targets & Geolocation Presets:** Quick select chips for locations like *"Home Driveway"*, *"RTP Office Deck"*, *"Duke Hospital"*, *"Chapel Hill / UNC"*, and *"I-40 Shoulder"*.

---

## 🛠️ Technology Stack

- **Framework:** React 19 + Vite 8
- **Routing:** React Router v7 (`react-router-dom`)
- **Styling:** Tailwind CSS + PostCSS + Autoprefixer
- **Icons:** Lucide React + custom inline vector graphics
- **Deployment:** Vercel configured via `vercel.json` with SPA rewrites

---

## 🚀 Local Development Setup

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Build production bundle
npm run build

# 4. Preview production build
npm run preview
```

---

## 🐙 Step-by-Step GitHub Push Guide

To push this repository to GitHub:

```bash
# 1. Initialize git and commit all files (if not already done)
git add .
git commit -m "feat: Initial commit of LD-77 Horus Mobile Mechanic multi-page React website"

# 2. Create a new repository on your GitHub account (e.g. named 'horus-mobile-mechanic')
# 3. Link your local repository to GitHub:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git

# 4. Push to main branch
git branch -M main
git push -u origin main
```

---

## 🔺 Vercel Deployment Guide

### Option A: Deploy via GitHub (Recommended)
1. Push your repository to GitHub following the instructions above.
2. Go to [vercel.com](https://vercel.com) and log in.
3. Click **"Add New Project"** and select **"Import Git Repository"**.
4. Choose your `horus-mobile-mechanic` repository.
5. Vercel automatically detects **Vite**:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
6. Click **Deploy**. Your website will be live with a free SSL certificate and CDN acceleration in under 60 seconds!

### Option B: Deploy via Vercel CLI
```bash
# Install Vercel CLI globally (if needed)
npm i -g vercel

# Run deployment
vercel

# Deploy to production domain
vercel --prod
```

### Note on `vercel.json`:
The repository includes a preconfigured `vercel.json` file ensuring that client-side routes (`/services`, `/dispatch`, `/service-areas`, etc.) resolve properly without 404 errors on direct browser refresh.

---

## 📄 License & Ownership
© 2026 LD-77 Horus Mobile Auto Repairs. All Rights Reserved.  
Durham, NC • Research Triangle Park (RTP) • Chapel Hill, NC
