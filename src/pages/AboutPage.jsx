import React from 'react';
import { ShieldCheck, Award, Wrench, CheckCircle2, Truck, Users, Clock, Phone } from 'lucide-react';
import Logo from '../components/Logo';
import { BRAND } from '../data/content';

export default function AboutPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-12">
      {/* Top Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-brand-navy rounded-3xl p-8 sm:p-14 text-white relative overflow-hidden shadow-xl">
          <div className="max-w-2xl">
            <span className="bg-brand-orange text-white text-xs font-black uppercase px-3 py-1 rounded-full mb-3 inline-block">
              The Story of Horus Mobile Mechanic
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-4">
              Precision Protection & High-Speed Mobile Mechanics
            </h1>
            <p className="text-slate-200 text-base leading-relaxed mb-6">
              Founded on the principle that honest, master-level auto repair should come to you—not the other way around. We built Horus to free Triangle drivers from exorbitant towing charges and days trapped in dealership waiting rooms.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-300">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-brand-orange" />
                ASE Certified Technicians
              </span>
              <span className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-brand-orange" />
                12-Month / 12,000-Mile Warranty
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Horus Meaning & Brand Identity */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-brand-navy rounded-2xl">
                <Logo variant="badge" theme="dark" />
              </div>
              <div>
                <h3 className="text-xl font-black text-brand-navy">The Horus Symbol of Precision</h3>
                <p className="text-xs text-brand-orange font-bold uppercase">Protection • Restoration • Uncompromising Vision</p>
              </div>
            </div>

            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              In ancient lore, the <strong>Eye of Horus</strong> stood as the universal beacon of wholeness, protection, and piercing clarity. We brought that ethos into modern automotive mechanics:
            </p>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand-orange flex-shrink-0 mt-0.5" />
                <span><strong>Accurate First-Time Diagnostics:</strong> We don't guess or throw parts at your car. Our computerized scans isolate the exact failure.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand-orange flex-shrink-0 mt-0.5" />
                <span><strong>Protective Upfront Pricing:</strong> You approve every dollar before any wrench turns. No shock shop bills.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand-orange flex-shrink-0 mt-0.5" />
                <span><strong>Driveway Care & Cleanliness:</strong> We use heavy protective ground tarps to ensure zero oil drips or grease stains on your property.</span>
              </li>
            </ul>
          </div>

          {/* Mobile Rig Details */}
          <div className="bg-brand-navyDeep rounded-3xl p-8 sm:p-10 text-white border border-slate-800 shadow-xl">
            <span className="text-xs font-black uppercase tracking-wider text-brand-orange">
              Inside The Mobile Unit
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white mt-1 mb-4">
              A Complete Workshop on Wheels
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
              Our custom outfitted Horus service vans carry heavy-duty industrial equipment designed to safely service your car anywhere:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700">
                <strong className="text-brand-orange block mb-1">OEM Diagnostic Tablets</strong>
                <p className="text-slate-300">Bidirectional CAN-bus computer scanners for Honda, Ford, Toyota, BMW, Chevy & more.</p>
              </div>
              <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700">
                <strong className="text-brand-orange block mb-1">Low-Profile Hydraulic Jacks</strong>
                <p className="text-slate-300">Heavy-duty aluminum race jacks and multi-ton safety stands for driveway pad & rotor swaps.</p>
              </div>
              <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700">
                <strong className="text-brand-orange block mb-1">On-Board Inverter Power</strong>
                <p className="text-slate-300">Quiet pure-sine electrical power for cordless impact wrenches and precision AC recovery machines.</p>
              </div>
              <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700">
                <strong className="text-brand-orange block mb-1">Emergency Parts Inventory</strong>
                <p className="text-slate-300">Stocked with common alternators, starters, serpentine belts, brake pads, and fresh AGM batteries.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Warranty & Guarantee */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 text-center shadow-sm max-w-4xl mx-auto">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Award className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-black text-brand-navy mb-2">
            Our 12-Month / 12,000-Mile Guarantee
          </h2>
          <p className="text-slate-600 text-sm max-w-2xl mx-auto leading-relaxed mb-6">
            We use exclusively high-tier OEM and certified aftermarket components. If any part or installation we perform fails within 12 months or 12,000 miles, our mobile mechanic returns directly to your vehicle to replace it free of charge.
          </p>
          <a
            href={`tel:${BRAND.phoneRaw}`}
            className="inline-flex items-center gap-2 bg-brand-orange hover:bg-brand-orangeHover text-white px-7 py-3 rounded-xl font-bold text-sm shadow-md transition-all"
          >
            <Phone className="w-4 h-4 fill-white" />
            <span>Speak with Horus Lead Mechanic: {BRAND.phone}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
