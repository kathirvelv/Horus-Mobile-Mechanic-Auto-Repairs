import React from 'react';
import { MapPin, Navigation, Clock, ShieldCheck, CheckCircle2, Phone } from 'lucide-react';
import CoverageMap from '../components/CoverageMap';
import { SERVICE_AREAS, BRAND } from '../data/content';

export default function ServiceAreasPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-12">
      {/* Top Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-brand-navy rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl">
          <div className="max-w-2xl">
            <span className="bg-brand-orange text-white text-xs font-black uppercase px-3 py-1 rounded-full mb-3 inline-block">
              Triangle Area Coverage
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-4">
              Proudly Serving Durham, RTP, & Chapel Hill
            </h1>
            <p className="text-slate-200 text-base leading-relaxed mb-6">
              You don’t have to drag your vehicle to a traditional brick-and-mortar garage. Our fully equipped mobile repair unit brings the shop directly to your driveway or commercial office complex across the Triangle.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-300">
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-brand-orange" />
                Average Dispatch ETA: 30 - 45 Minutes
              </span>
              <span className="flex items-center gap-1.5">
                <Navigation className="w-4 h-4 text-brand-orange" />
                20-Mile Radius from Central Durham
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Coverage Map Component */}
      <CoverageMap />

      {/* Region Deep-Dives */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-black text-brand-navy tracking-tight">
            Detailed Neighborhood & Corridor Coverage
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            Where our mobile vans are actively deployed every single day.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICE_AREAS.map((area, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-brand-orange/10 text-brand-orange text-xs font-bold px-2.5 py-0.5 rounded">
                    {area.response}
                  </span>
                  <MapPin className="w-5 h-5 text-brand-orange" />
                </div>
                <h3 className="text-2xl font-black text-brand-navy mb-2">{area.region}</h3>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">{area.tag}</p>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
                  {area.description}
                </p>

                <div className="border-t border-slate-100 pt-3 mb-4">
                  <strong className="text-[11px] uppercase tracking-wider text-slate-400 block mb-2">
                    Key Dispatch Locations:
                  </strong>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {area.popularLocations.map((loc, lIdx) => (
                      <li key={lIdx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-orange flex-shrink-0 mt-0.5" />
                        <span>{loc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-3">
                <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                  Primary Serviced Zip Codes:
                </span>
                <div className="flex flex-wrap gap-1">
                  {area.zipCodes.map((zip) => (
                    <span key={zip} className="bg-slate-100 text-slate-700 text-[10px] font-mono px-2 py-0.5 rounded">
                      {zip}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Emergency Callout */}
        <div className="mt-14 bg-brand-navy rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-black mb-2">Need a Mechanic Dispatched to Your Location Now?</h3>
          <p className="text-slate-300 text-sm max-w-xl mx-auto mb-6">
            Our Durham dispatcher is standing by to coordinate immediate mobile service.
          </p>
          <a
            href={`tel:${BRAND.phoneRaw}`}
            className="inline-flex items-center gap-2 bg-brand-orange hover:bg-brand-orangeHover text-white px-7 py-3 rounded-xl font-bold text-base shadow-lg transition-transform hover:scale-105"
          >
            <Phone className="w-4 h-4 fill-white" />
            <span>Call Hotline: {BRAND.phone}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
