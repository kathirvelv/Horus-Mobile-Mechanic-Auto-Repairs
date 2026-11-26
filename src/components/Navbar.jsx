import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, ShieldAlert, Menu, X, Clock, MapPin, Wrench } from 'lucide-react';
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
      <div className="bg-brand-navy text-white text-xs font-semibold py-2 px-4 border-b border-brand-navyLight/40">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-orange"></span>
            </span>
            <span className="font-bold tracking-wide text-brand-orangeLight uppercase text-[11px]">
              🚨 Triangle Mobile Patrol Active:
            </span>
            <span className="hidden sm:inline text-slate-200">
              Durham • RTP • Chapel Hill • Avg Response: 30-45 Mins
            </span>
          </div>

          <div className="flex items-center gap-4 text-slate-300">
            <div className="hidden md:flex items-center gap-1.5 text-[11px]">
              <Clock className="w-3.5 h-3.5 text-brand-orange" />
              <span>24/7 Roadside Emergency Breakdown</span>
            </div>
            <a 
              href={`tel:${BRAND.phoneRaw}`} 
              className="text-white hover:text-brand-orange font-bold flex items-center gap-1 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-brand-orange fill-brand-orange" />
              <span>{BRAND.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Logo variant="full" />

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-3.5 xl:gap-5 flex-shrink-0">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-xs xl:text-sm font-semibold whitespace-nowrap transition-colors duration-150 relative py-1 ${
                  isActive(link.path)
                    ? 'text-brand-orange font-bold'
                    : 'text-slate-700 hover:text-brand-navy'
                }`}
              >
                <span className="hidden xl:inline">{link.fullName || link.name}</span>
                <span className="xl:hidden">{link.name}</span>
                {isActive(link.path) && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-orange rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* Action Call Button */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              to="/dispatch"
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-brand-navy bg-slate-100 hover:bg-slate-200 rounded-lg border border-slate-200 transition-all"
            >
              <Wrench className="w-3.5 h-3.5 text-brand-orange" />
              Request Quote
            </Link>
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="inline-flex items-center gap-2 bg-brand-orange hover:bg-brand-orangeHover text-white px-4 py-2.5 rounded-lg font-bold text-sm shadow-md hover:shadow-glow-orange transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Phone className="w-4 h-4 fill-white animate-pulse-fast" />
              <span>Tap to Call: {BRAND.phone}</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="sm:hidden inline-flex items-center justify-center p-2 rounded-lg bg-brand-orange text-white shadow"
              aria-label="Call Mechanic"
            >
              <Phone className="w-5 h-5 fill-white" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:text-brand-navy hover:bg-slate-100 focus:outline-none"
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
                className={`block px-3 py-2.5 rounded-md text-base font-medium transition-colors ${
                  isActive(link.path)
                    ? 'bg-brand-orange/10 text-brand-orange font-bold'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-brand-navy'
                }`}
              >
                {link.name}
              </Link>
            ))}

            <div className="pt-4 border-t border-slate-200 space-y-3">
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="w-full flex items-center justify-center gap-2 bg-brand-orange text-white py-3 rounded-lg font-bold text-base shadow-md"
              >
                <Phone className="w-5 h-5 fill-white" />
                <span>Call Hotline: {BRAND.phone}</span>
              </a>
              <Link
                to="/dispatch"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 bg-brand-navy text-white py-2.5 rounded-lg font-semibold text-sm"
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
