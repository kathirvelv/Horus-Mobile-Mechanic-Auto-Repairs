import React from 'react';
import { Phone, ShieldAlert, Clock, AlertTriangle, ShieldCheck, MapPin } from 'lucide-react';
import IntakeForm from '../components/IntakeForm';
import { BRAND } from '../data/content';

export default function DispatchPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Emergency Alert Banner */}
        <div className="bg-amber-500 text-brand-navyDeep p-4 rounded-2xl mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-brand-navy text-white">
              <ShieldAlert className="w-6 h-6 text-brand-orange" />
            </div>
            <div>
              <h2 className="font-black text-sm uppercase tracking-wide">
                Immediate Roadside Breakdown Assistance
              </h2>
              <p className="text-xs text-brand-navy font-medium">
                Are you currently stuck in traffic or stranded on a highway shoulder?
              </p>
            </div>
          </div>
          <a
            href={`tel:${BRAND.phoneRaw}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-navy text-white hover:bg-slate-900 px-5 py-2.5 rounded-xl font-black text-xs uppercase shadow transition-all flex-shrink-0"
          >
            <Phone className="w-4 h-4 fill-white animate-pulse" />
            <span>1-Tap Emergency Call: {BRAND.phone}</span>
          </a>
        </div>

        {/* Safety Guidelines Card for Stranded Drivers */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm mb-8">
          <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2 mb-3">
            <AlertTriangle className="w-4 h-4 text-brand-orange" />
            <span>Roadside Safety Checklist While Awaiting Your Mobile Unit:</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-600">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <strong className="block text-brand-navy font-bold mb-1">1. Hazard Lights</strong>
              Turn hazard flashers on immediately to alert approaching traffic.
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <strong className="block text-brand-navy font-bold mb-1">2. Safe Positioning</strong>
              Remain inside vehicle with seatbelts fastened if on highway shoulder.
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <strong className="block text-brand-navy font-bold mb-1">3. Keep Phone Open</strong>
              Our technician will call you upon dispatch to confirm your exact GPS pin.
            </div>
          </div>
        </div>

        {/* The Diagnostic Intake Form */}
        <IntakeForm 
          title="Online Repair Diagnostic Intake Form"
          subtitle="Fill this out to transmit your symptoms and location directly to our mechanic on duty."
        />

        {/* Guarantee Seal */}
        <div className="mt-8 text-center text-xs text-slate-500 flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Every on-site dispatch is protected by our 12-Month / 12,000-Mile Parts & Labor Warranty.</span>
        </div>
      </div>
    </div>
  );
}
