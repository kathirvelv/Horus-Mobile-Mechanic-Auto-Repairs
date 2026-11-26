import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Wrench, 
  Cpu, 
  Zap, 
  Key, 
  BatteryCharging, 
  Droplet, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  ArrowRight, 
  Phone,
  Calculator,
  Search
} from 'lucide-react';
import { CORE_SERVICES, BRAND } from '../data/content';

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState('diagnostics');
  const [carType, setCarType] = useState('sedan');

  const iconMap = {
    diagnostics: Cpu,
    alternators: Zap,
    starters: Key,
    'brakes-ac': Wrench,
    batteries: BatteryCharging,
    'cooling-leaks': Droplet,
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      {/* Top Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-brand-navy rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl">
          <div className="max-w-2xl">
            <span className="bg-brand-orange text-white text-xs font-black uppercase px-3 py-1 rounded-full mb-3 inline-block">
              Full Mobile Service Catalog
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-4">
              Transparent Mobile Service Pricing & Capabilities
            </h1>
            <p className="text-slate-200 text-base leading-relaxed mb-6">
              Upfront rates. No surprises. Professional service. We believe in complete transparency—know exactly what you're paying for before the wrench even turns.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-slate-300">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-orange" />
                No Towing Charges
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-orange" />
                12-Mo/12,000-Mi Warranty
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-orange" />
                ASE Certified Master Mobile Techs
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {CORE_SERVICES.map((service) => {
            const IconComp = iconMap[service.id] || Wrench;
            return (
              <div 
                key={service.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-navy/10 text-brand-orange flex items-center justify-center">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full">
                      {service.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-brand-navy mb-1">{service.title}</h3>
                  <p className="text-xs font-bold text-brand-orange mb-3">{service.tagline}</p>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-5">
                    {service.overview}
                  </p>

                  {/* Service Features Checklist */}
                  <div className="border-t border-slate-100 pt-4 mb-4">
                    <span className="text-[11px] font-black uppercase tracking-wider text-slate-400 block mb-2">
                      What's Included:
                    </span>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {service.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand-orange flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer Time & CTA */}
                <div className="border-t border-slate-100 pt-4">
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="text-slate-500 font-semibold">Typical Service Time:</span>
                    <span className="font-bold text-brand-navy flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-brand-orange" />
                      {service.estimatedTime}
                    </span>
                  </div>
                  <Link
                    to="/dispatch"
                    className="w-full flex items-center justify-center gap-2 bg-brand-navy hover:bg-brand-orange text-white py-2.5 rounded-xl font-bold text-xs transition-colors"
                  >
                    <span>Request This Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pricing Strategy Explanation Table (From Doc) */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm mb-16">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">
              Transparent Schedule
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-brand-navy mt-1">
              Core Services & Pricing Architecture
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Exact overview of pricing strategies for our primary mechanical capabilities.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 text-slate-700 uppercase font-bold text-[11px]">
                <tr>
                  <th className="p-4 rounded-l-xl">Service Rendered</th>
                  <th className="p-4 rounded-r-xl">Pricing Strategy & Overview</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="p-4 font-bold text-brand-navy">Mobile Diagnostics & Computer Scan</td>
                  <td className="p-4 text-slate-600 leading-relaxed">
                    Flat call-out fee to travel to your exact location, run full computerized system scans, isolate the precise failure, and provide an exact repair quote.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-brand-navy">Alternators & Charging Systems</td>
                  <td className="p-4 text-slate-600 leading-relaxed">
                    On-site replacement of failing alternators if your vehicle dies while driving, stalls out, or displays a battery dashboard warning.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-brand-navy">Starters & Ignition Repairs</td>
                  <td className="p-4 text-slate-600 leading-relaxed">
                    Rapid mechanical replacement for vehicles that click or refuse to turn over while sitting at your residence or employee parking lot.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-brand-navy">Brakes & AC Compressors</td>
                  <td className="p-4 text-slate-600 leading-relaxed">
                    Full pad, rotor, caliper replacement right in your driveway, along with complete compressor swaps and AC system recharges to keep you cool.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* CTA Strip */}
        <div className="bg-brand-orange rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-black mb-2">Need a Custom Diagnostic or Immediate Quote?</h3>
          <p className="text-white/90 text-sm max-w-xl mx-auto mb-6">
            Speak directly with our on-duty mobile technician in Durham, RTP, or Chapel Hill.
          </p>
          <a
            href={`tel:${BRAND.phoneRaw}`}
            className="inline-flex items-center gap-2 bg-white text-brand-orange hover:bg-slate-100 px-6 py-3 rounded-xl font-bold text-base shadow-lg transition-all"
          >
            <Phone className="w-5 h-5 fill-brand-orange" />
            <span>Call (919) 637-8833</span>
          </a>
        </div>
      </div>
    </div>
  );
}
