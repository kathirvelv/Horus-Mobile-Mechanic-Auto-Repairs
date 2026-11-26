import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, ShieldAlert, Menu, X, Clock } from 'lucide-react';
import Logo from './Logo';
import { BRAND } from '../data/content';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', fullName: 'Services & Pricing', path: '/services' },
    { name: 'Dispatch', fullName: 'Instant Dispatch', path: '/dispatch' },
    { name: 'Service Areas', path: '/service-areas' },
    { name: 'About', fullName: 'About Us', path: '/about' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      {/* Top Emergency Dispatch Notification Bar */}
      <div className="bg-brand-navy text-white text-xs font-semibold py-1.5 px-4 border-b border-brand-navyLight/40">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <span className="flex h-2.5 w-2.5 relative flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-orange"></span>
            </span>
            <span className="font-bold tracking-wide text-brand-orangeLight uppercase text-[11px] flex-shrink-0">
              🚨 Active Patrol:
            </span>
            <span className="text-slate-200 truncate text-[11px] sm:text-xs">
              Durham • RTP • Chapel Hill • Avg Response: 30-45 Mins
            </span>
          </div>

          <div className="flex items-center gap-4 text-slate-300 flex-shrink-0">
            <div className="hidden lg:flex items-center gap-1.5 text-[11px]">
              <Clock className="w-3.5 h-3.5 text-brand-orange" />
              <span>24/7 Roadside Emergency Breakdown</span>
            </div>
            <a 
              href={`tel:${BRAND.phoneRaw}`} 
              className="text-white hover:text-brand-orange font-bold flex items-center gap-1.5 transition-colors text-xs sm:text-sm"
            >
              <Phone className="w-3.5 h-3.5 text-brand-orange fill-brand-orange flex-shrink-0" />
              <span className="tracking-wide font-black">{BRAND.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Logo on Left */}
          <div className="flex-shrink-0">
            <Logo variant="full" />
          </div>

          {/* Desktop Navigation Links (XL Screens 1280px+) */}
          <nav className="hidden xl:flex items-center gap-5 2xl:gap-7 flex-shrink-0">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-semibold whitespace-nowrap transition-colors duration-150 relative py-1.5 ${
                  isActive(link.path)
                    ? 'text-brand-orange font-bold'
                    : 'text-slate-700 hover:text-brand-navy'
                }`}
              >
                <span>{link.fullName || link.name}</span>
                {isActive(link.path) && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-orange rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* Compact Desktop Navigation Links (LG Screens 1024px - 1279px) */}
          <nav className="hidden lg:flex xl:hidden items-center gap-3.5 flex-shrink-0">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-xs font-semibold whitespace-nowrap transition-colors duration-150 relative py-1 ${
                  isActive(link.path)
                    ? 'text-brand-orange font-bold'
                    : 'text-slate-700 hover:text-brand-navy'
                }`}
              >
                <span>{link.name}</span>
                {isActive(link.path) && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-orange rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* Action Call Button on Right */}
          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="inline-flex items-center gap-2 bg-brand-orange hover:bg-brand-orangeHover text-white px-4 py-2.5 rounded-xl font-bold text-xs xl:text-sm shadow-md hover:shadow-glow-orange transition-all duration-200 transform hover:-translate-y-0.5 whitespace-nowrap"
            >
              <Phone className="w-4 h-4 fill-white animate-pulse-fast flex-shrink-0" />
              <span>Call Hotline: {BRAND.phone}</span>
            </a>
          </div>

          {/* Mobile Menu & Call Icons (< 1024px) */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="inline-flex items-center justify-center p-2.5 rounded-xl bg-brand-orange text-white shadow"
              aria-label="Call Mechanic"
            >
              <Phone className="w-5 h-5 fill-white" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-slate-700 hover:text-brand-navy hover:bg-slate-100 focus:outline-none transition-colors border border-slate-200"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white shadow-xl animate-in slide-in-from-top duration-200">
          <div className="px-4 pt-3 pb-6 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-xl text-base font-medium transition-colors ${
                  isActive(link.path)
                    ? 'bg-brand-orange/10 text-brand-orange font-bold'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-brand-navy'
                }`}
              >
                {link.fullName || link.name}
              </Link>
            ))}

            <div className="pt-4 border-t border-slate-200 space-y-3">
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="w-full flex items-center justify-center gap-2 bg-brand-orange text-white py-3 rounded-xl font-bold text-base shadow-md"
              >
                <Phone className="w-5 h-5 fill-white" />
                <span>Call Hotline: {BRAND.phone}</span>
              </a>
              <Link
                to="/dispatch"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 bg-brand-navy text-white py-2.5 rounded-xl font-semibold text-sm"
              >
                <ShieldAlert className="w-4 h-4 text-brand-orange" />
                <span>🚨 Instant Dispatch Intake Form</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
