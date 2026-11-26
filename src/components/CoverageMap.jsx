import React, { useState } from 'react';
import { MapPin, Navigation, CheckCircle2, ShieldCheck, Clock, Search, AlertCircle } from 'lucide-react';
import { SERVICE_AREAS, BRAND } from '../data/content';

export default function CoverageMap() {
  const [zipInput, setZipInput] = useState('');
  const [zipResult, setZipResult] = useState(null);

  const allZips = SERVICE_AREAS.flatMap(a => a.zipCodes);

  const checkZip = (e) => {
    e.preventDefault();
    const clean = zipInput.trim();
    if (!clean) return;

    if (allZips.includes(clean)) {
      const area = SERVICE_AREAS.find(a => a.zipCodes.includes(clean));
      setZipResult({
        covered: true,
        region: area.region,
        eta: area.response,
        message: `Great news! Zip code ${clean} is directly inside our primary rapid dispatch zone.`
      });
    } else {
      setZipResult({
        covered: 'extended',
        region: 'Triangle Perimeter Service',
        eta: '45 - 60 Mins',
        message: `Zip code ${clean} is in our extended Triangle dispatch radius! Call ${BRAND.phone} to lock in exact technician ETA.`
      });
    }
  };

  return (
    <section id="service-areas" className="py-16 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 bg-brand-orange/10 text-brand-orange text-xs font-black uppercase px-3 py-1 rounded-full mb-3">
            <Navigation className="w-3.5 h-3.5" />
            <span>20-Mile Rapid Response Radius</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-navy tracking-tight">
            Proudly Serving the Triangle Area
          </h2>
          <p className="text-slate-600 text-base mt-3 leading-relaxed">
            You don’t have to drag your vehicle to a traditional brick-and-mortar garage. Our fully equipped mobile repair unit brings the shop directly to your driveway or commercial office complex across the following regions:
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          {/* Interactive Visual Map Representation */}
          <div className="lg:col-span-7 bg-slate-900 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-2xl border border-slate-800 flex flex-col justify-between">
            {/* Map Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Live Mobile Dispatch Radius • 20-Mile Coverage
                </span>
              </div>
              <span className="text-[11px] bg-brand-orange text-white px-2 py-0.5 rounded font-black">
                DURHAM EPICENTER
              </span>
            </div>

            {/* Visual SVG Map Graphic */}
            <div className="relative w-full aspect-[4/3] bg-gradient-to-b from-slate-950 to-brand-navyDeep rounded-2xl border border-slate-800 p-4 flex items-center justify-center overflow-hidden">
              <svg viewBox="0 0 600 450" className="w-full h-full">
                <defs>
                  {/* Grid pattern */}
                  <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#1E293B" strokeWidth="0.8" />
                  </pattern>
                  <radialGradient id="radiusGrad" cx="50%" cy="45%" r="50%">
                    <stop offset="0%" stopColor="#D9381E" stopOpacity="0.3" />
                    <stop offset="70%" stopColor="#1B365D" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#0B1728" stopOpacity="0.0" />
                  </radialGradient>
                </defs>

                {/* Grid lines */}
                <rect width="600" height="450" fill="url(#grid)" />

                {/* 20-Mile Radius Concentric Circles */}
                <circle cx="300" cy="200" r="170" fill="url(#radiusGrad)" stroke="#D9381E" strokeWidth="2" strokeDasharray="6 4" opacity="0.85" />
                <circle cx="300" cy="200" r="110" fill="none" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.5" />
                <circle cx="300" cy="200" r="50" fill="none" stroke="#38BDF8" strokeWidth="1" strokeDasharray="2 2" opacity="0.4" />

                {/* Highways / Corridors */}
                {/* I-40 Corridor (Diagonal across Triangle) */}
                <path d="M 80 320 Q 250 240 520 180" fill="none" stroke="#475569" strokeWidth="3.5" />
                <text x="140" y="300" fill="#94A3B8" fontSize="10" fontWeight="bold">I-40 CORRIDOR</text>

                {/* NC-147 Durham Freeway */}
                <path d="M 300 70 L 300 200 L 410 270" fill="none" stroke="#475569" strokeWidth="2.5" />
                <text x="310" y="110" fill="#94A3B8" fontSize="9" fontWeight="bold">NC-147 FREEWAY</text>

                {/* US-15/501 (Connecting Durham to Chapel Hill) */}
                <path d="M 300 200 L 160 250" fill="none" stroke="#64748B" strokeWidth="2.5" strokeDasharray="4 2" />
                <text x="190" y="220" fill="#94A3B8" fontSize="9" fontWeight="bold">15-501</text>

                {/* 1. Durham Epicenter (Center) */}
                <g transform="translate(300, 200)">
                  <circle cx="0" cy="0" r="16" fill="#D9381E" opacity="0.3" className="animate-ping" />
                  <circle cx="0" cy="0" r="10" fill="#D9381E" stroke="#FFFFFF" strokeWidth="2" />
                  <text x="14" y="-12" fill="#FFFFFF" fontWeight="900" fontSize="14" fontFamily="sans-serif">DURHAM, NC</text>
                  <text x="14" y="2" fill="#F97316" fontWeight="bold" fontSize="9" fontFamily="sans-serif">HQ & Central Ops</text>
                </g>

                {/* 2. Research Triangle Park (RTP) (South-East) */}
                <g transform="translate(420, 260)">
                  <circle cx="0" cy="0" r="8" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
                  <text x="12" y="-5" fill="#FFFFFF" fontWeight="800" fontSize="12" fontFamily="sans-serif">RTP</text>
                  <text x="12" y="8" fill="#94A3B8" fontWeight="600" fontSize="8" fontFamily="sans-serif">Corporate Parks</text>
                </g>

                {/* 3. Chapel Hill (South-West) */}
                <g transform="translate(150, 260)">
                  <circle cx="0" cy="0" r="8" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
                  <text x="-12" y="-6" fill="#FFFFFF" fontWeight="800" fontSize="12" textAnchor="end" fontFamily="sans-serif">CHAPEL HILL</text>
                  <text x="-12" y="8" fill="#94A3B8" fontWeight="600" fontSize="8" textAnchor="end" fontFamily="sans-serif">UNC &amp; Residential</text>
                </g>

                {/* Duke University (Near Durham) */}
                <g transform="translate(265, 175)">
                  <circle cx="0" cy="0" r="4" fill="#FBBF24" />
                  <text x="-8" y="-4" fill="#FBBF24" fontWeight="bold" fontSize="8" textAnchor="end">Duke Univ</text>
                </g>

                {/* Radius label */}
                <g transform="translate(430, 90)">
                  <rect x="-10" y="-10" width="115" height="24" rx="4" fill="#1B365D" stroke="#D9381E" strokeWidth="1" />
                  <text x="47" y="5" fill="#FFFFFF" fontWeight="bold" fontSize="9" textAnchor="middle">20-MILE RADIUS CIRCLE</text>
                </g>
              </svg>
            </div>

            {/* Bottom Status Ticker */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-brand-orange" />
                <span>Typical ETA: 30-45 minutes across Durham, RTP & Chapel Hill</span>
              </span>
              <span className="text-white font-bold">100% On-Site Mobile Van Unit</span>
            </div>
          </div>

          {/* Region Details Col */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            {SERVICE_AREAS.map((area, idx) => (
              <div 
                key={idx}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-5 hover:border-brand-orange/50 transition-all hover:shadow-md flex-1 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <h3 className="font-black text-brand-navy text-base sm:text-lg flex items-center gap-2 truncate">
                    <MapPin className="w-4 h-4 text-brand-orange flex-shrink-0" />
                    <span className="truncate">{area.region}</span>
                  </h3>
                  <span className="text-[10px] sm:text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded whitespace-nowrap flex-shrink-0">
                    {area.response}
                  </span>
                </div>
                <p className="text-slate-600 text-xs mb-3 leading-relaxed">
                  {area.description}
                </p>

                {/* Popular spots */}
                <div className="space-y-1">
                  {area.popularLocations.slice(0, 3).map((spot, sIdx) => (
                    <div key={sIdx} className="flex items-center gap-1.5 text-[11px] text-slate-700 font-medium">
                      <CheckCircle2 className="w-3 h-3 text-brand-orange flex-shrink-0" />
                      <span>{spot}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Zip Code Dispatch Checker */}
        <div className="bg-brand-navy rounded-2xl p-6 sm:p-8 text-white max-w-3xl mx-auto shadow-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Search className="w-5 h-5 text-brand-orange" />
                Instant Coverage & Dispatch Checker
              </h3>
              <p className="text-slate-300 text-xs mt-0.5">
                Enter your current North Carolina 5-digit zip code to verify immediate mobile patrol coverage.
              </p>
            </div>
          </div>

          <form onSubmit={checkZip} className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              maxLength={5}
              placeholder="Enter Zip Code (e.g., 27701, 27709, 27514)"
              value={zipInput}
              onChange={(e) => setZipInput(e.target.value)}
              className="flex-1 px-4 py-3 rounded-xl bg-white text-slate-800 text-sm font-semibold placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-orange"
            />
            <button
              type="submit"
              className="bg-brand-orange hover:bg-brand-orangeHover text-white px-6 py-3 rounded-xl font-bold text-sm shadow transition-all flex items-center justify-center gap-2"
            >
              <span>Check Dispatch Status</span>
            </button>
          </form>

          {zipResult && (
            <div className={`mt-4 p-4 rounded-xl text-xs flex items-start gap-3 animate-in fade-in ${
              zipResult.covered === true 
                ? 'bg-emerald-950/70 border border-emerald-500/50 text-emerald-200' 
                : 'bg-amber-950/70 border border-amber-500/50 text-amber-200'
            }`}>
              {zipResult.covered === true ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
              ) : (
                <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0" />
              )}
              <div>
                <p className="font-bold text-sm text-white mb-0.5">
                  {zipResult.region} • Estimated Arrival: {zipResult.eta}
                </p>
                <p>{zipResult.message}</p>
                <div className="mt-2">
                  <a
                    href={`tel:${BRAND.phoneRaw}`}
                    className="inline-flex items-center gap-1 font-bold text-white underline hover:text-brand-orange"
                  >
                    Tap to lock in dispatch: {BRAND.phone} →
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
