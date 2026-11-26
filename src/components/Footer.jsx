import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, ShieldCheck, Clock, CheckCircle2, Award, Globe } from 'lucide-react';
import Logo from './Logo';
import { BRAND } from '../data/content';

export default function Footer() {
  return (
    <footer className="bg-brand-navyDeep text-white border-t border-slate-800">
      {/* Upper Highlight Strip */}
      <div className="bg-brand-navy border-b border-brand-navyLight/30 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-brand-orange/20 text-brand-orange">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">
                12-Month / 12,000-Mile Parts & Labor Guarantee
              </h4>
              <p className="text-slate-300 text-xs">
                Every mobile repair is backed by certified technician workmanship and premium grade parts.
              </p>
            </div>
          </div>
          <a
            href={`tel:${BRAND.phoneRaw}`}
            className="inline-flex items-center gap-2 bg-brand-orange hover:bg-brand-orangeHover text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-lg transition-transform hover:scale-105"
          >
            <Phone className="w-4 h-4 fill-white" />
            <span>Emergency Dispatch: {BRAND.phone}</span>
          </a>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand Col */}
          <div className="space-y-4">
            <Logo variant="full" theme="dark" />
            <p className="text-slate-300 text-xs leading-relaxed">
              Durham's premier high-speed mobile auto repair unit. We eliminate the $150 tow truck charge by bringing certified ASE mechanics, diagnostic computers, and replacement parts directly to your home, workplace, or roadside.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-md bg-slate-800 hover:bg-brand-orange text-slate-300 hover:text-white transition-colors"
                aria-label="Facebook Page"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href="https://google.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-md bg-slate-800 hover:bg-brand-orange text-slate-300 hover:text-white transition-colors"
                aria-label="Google Business Profile"
              >
                <Globe className="w-4 h-4" />
              </a>
              <span className="text-[11px] text-slate-400 font-medium">Find us on Facebook & Google Business</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-l-2 border-brand-orange pl-2">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/" className="text-slate-300 hover:text-brand-orange transition-colors">Home & Dispatch</Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-300 hover:text-brand-orange transition-colors">Services & Pricing</Link>
              </li>
              <li>
                <Link to="/dispatch" className="text-slate-300 hover:text-brand-orange transition-colors">Instant Repair Intake Form</Link>
              </li>
              <li>
                <Link to="/service-areas" className="text-slate-300 hover:text-brand-orange transition-colors">Triangle Service Coverage</Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-300 hover:text-brand-orange transition-colors">About LD-77 Horus Rig</Link>
              </li>
              <li>
                <Link to="/reviews" className="text-slate-300 hover:text-brand-orange transition-colors">5-Star Customer Reviews</Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-300 hover:text-brand-orange transition-colors">Contact & Hours</Link>
              </li>
            </ul>
          </div>

          {/* Core Services */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-l-2 border-brand-orange pl-2">
              Mobile Core Services
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand-orange flex-shrink-0" />
                <span>Mobile Diagnostics & OBD2 Scan</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand-orange flex-shrink-0" />
                <span>Alternators & Charging Systems</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand-orange flex-shrink-0" />
                <span>Starters & Ignition Repairs</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand-orange flex-shrink-0" />
                <span>Brakes, Calipers & Rotors</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand-orange flex-shrink-0" />
                <span>AC Compressor Swaps & Recharging</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand-orange flex-shrink-0" />
                <span>Battery Delivery & Driveway Install</span>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-l-2 border-brand-orange pl-2">
              Dispatch Hotline
            </h4>
            <div className="bg-brand-navy/60 p-3.5 rounded-lg border border-slate-700/60">
              <p className="text-[11px] text-slate-400 font-semibold uppercase">Immediate Coordination</p>
              <a 
                href={`tel:${BRAND.phoneRaw}`} 
                className="text-lg font-black text-brand-orange hover:text-white transition-colors block mt-0.5"
              >
                {BRAND.phone}
              </a>
              <p className="text-[11px] text-slate-300 mt-1">Tap to speak with on-duty technician</p>
            </div>

            <div className="text-xs space-y-1.5 text-slate-300 pt-1">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-brand-orange flex-shrink-0 mt-0.5" />
                <span><strong>Areas:</strong> Durham | RTP | Chapel Hill</span>
              </p>
              <p className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-brand-orange flex-shrink-0 mt-0.5" />
                <span><strong>Service Hours:</strong> 7:00 AM - 9:00 PM Daily (24/7 Roadside Emergency)</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-8 border-t border-slate-800 text-xs text-slate-400 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© 2026 LD-77 Horus Mobile Auto Repairs. All Rights Reserved.</p>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Durham Mobile Auto Repair</span>
            <span>•</span>
            <span>horusmobilemechanic.com</span>
            <span>•</span>
            <span className="text-slate-500">For life-threatening road emergencies, call 911</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
