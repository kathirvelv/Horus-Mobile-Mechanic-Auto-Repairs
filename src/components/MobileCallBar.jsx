import React from 'react';
import { Phone, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND } from '../data/content';

export default function MobileCallBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-300 shadow-[0_-4px_20px_rgba(0,0,0,0.15)] md:hidden px-3 py-2">
      <div className="grid grid-cols-2 gap-2">
        {/* Direct One-Tap Phone Call */}
        <a
          href={`tel:${BRAND.phoneRaw}`}
          className="flex items-center justify-center gap-2 bg-brand-orange hover:bg-brand-orangeHover text-white py-3 px-2 rounded-xl font-extrabold text-sm shadow-md active:scale-95 transition-all"
        >
          <Phone className="w-4 h-4 fill-white animate-bounce-gentle flex-shrink-0" />
          <span className="truncate">Call (919) 637-8833</span>
        </a>

        {/* Rapid Dispatch Form Link */}
        <Link
          to="/dispatch"
          className="flex items-center justify-center gap-1.5 bg-brand-navy hover:bg-brand-navyLight text-white py-3 px-2 rounded-xl font-bold text-xs shadow-md active:scale-95 transition-all"
        >
          <ShieldAlert className="w-4 h-4 text-brand-orange flex-shrink-0" />
          <span className="truncate">Fast Dispatch Form</span>
        </Link>
      </div>
    </div>
  );
}
