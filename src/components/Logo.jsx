import React from 'react';
import { Link } from 'react-router-dom';

export default function Logo({ 
  variant = 'full', // 'full' | 'compact' | 'badge'
  theme = 'light', // 'light' (on white/light gray) | 'dark' (on navy/black)
  className = '' 
}) {
  const isDark = theme === 'dark';

  if (variant === 'badge') {
    return (
      <Link to="/" className={`inline-flex items-center gap-2 group ${className}`}>
        <div className="relative w-10 h-10 transition-transform duration-300 group-hover:scale-105">
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
            <defs>
              <linearGradient id="shieldGradB" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1B365D" />
                <stop offset="100%" stopColor="#0D1B2E" />
              </linearGradient>
              <linearGradient id="orangeGradB" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF5722" />
                <stop offset="100%" stopColor="#D9381E" />
              </linearGradient>
            </defs>
            <path d="M50 4 L88 18 C88 56 68 84 50 96 C32 84 12 56 12 18 Z" fill="url(#shieldGradB)" stroke="#3B82F6" strokeWidth="2.5"/>
            <path d="M50 8 L84 20 C84 54 66 79 50 90 C34 79 16 54 16 20 Z" fill="none" stroke="#D9381E" strokeWidth="1.5" strokeDasharray="3 2"/>
            
            <g transform="translate(0, 2)">
              <path d="M30 36 C42 28 62 28 74 36 C64 33 46 33 30 36 Z" fill="url(#orangeGradB)" />
              <path d="M26 48 C34 38 66 38 74 48 C66 58 34 58 26 48 Z" fill="#0D1B2E" stroke="#FFFFFF" strokeWidth="2.5"/>
              <circle cx="50" cy="48" r="7" fill="url(#orangeGradB)" stroke="#FFFFFF" strokeWidth="1.5"/>
              <circle cx="50" cy="48" r="3" fill="#FFFFFF"/>
              <path d="M47 55 L47 67 C47 70 53 70 53 67 L53 55" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M60 54 Q65 65 57 73 Q49 79 43 72" stroke="url(#orangeGradB)" strokeWidth="3" strokeLinecap="round" fill="none"/>
            </g>
            <rect x="34" y="80" width="32" height="11" rx="3" fill="#D9381E" />
            <text x="50" y="88.5" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="7.5" textAnchor="middle">LD-77</text>
          </svg>
        </div>
        <div className="flex flex-col">
          <span className={`font-black tracking-wider text-sm leading-tight ${isDark ? 'text-white' : 'text-brand-navy'}`}>
            HORUS
          </span>
          <span className="text-[10px] font-bold text-brand-orange uppercase tracking-wider">
            Mobile Auto
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link to="/" className={`inline-flex items-center gap-3 group ${className}`}>
      {/* Horus Shield Crest */}
      <div className="relative w-11 h-12 flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
          <defs>
            <linearGradient id="shieldGradComp" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1B365D" />
              <stop offset="100%" stopColor="#0B1728" />
            </linearGradient>
            <linearGradient id="orangeGradComp" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF5722" />
              <stop offset="100%" stopColor="#D9381E" />
            </linearGradient>
          </defs>
          <path d="M50 4 L88 18 C88 56 68 84 50 96 C32 84 12 56 12 18 Z" fill="url(#shieldGradComp)" stroke="#38BDF8" strokeWidth="2"/>
          <path d="M50 8 L84 20 C84 54 66 79 50 90 C34 79 16 54 16 20 Z" fill="none" stroke="#D9381E" strokeWidth="1.2" strokeDasharray="3 2" opacity="0.8"/>
          
          <g transform="translate(0, 2)">
            <path d="M30 36 C42 28 62 28 74 36 C64 33 46 33 30 36 Z" fill="url(#orangeGradComp)" />
            <path d="M26 48 C34 38 66 38 74 48 C66 58 34 58 26 48 Z" fill="#0D1B2E" stroke="#FFFFFF" strokeWidth="2.5"/>
            <circle cx="50" cy="48" r="7" fill="url(#orangeGradComp)" stroke="#FFFFFF" strokeWidth="1.5"/>
            <circle cx="50" cy="48" r="3" fill="#FFFFFF"/>
            <path d="M47 55 L47 67 C47 70 53 70 53 67 L53 55" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round"/>
            <path d="M60 54 Q65 65 57 73 Q49 79 43 72" stroke="url(#orangeGradComp)" strokeWidth="3" strokeLinecap="round" fill="none"/>
          </g>
          <rect x="34" y="80" width="32" height="11" rx="3" fill="#D9381E" />
          <text x="50" y="88.5" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="7.5" textAnchor="middle">LD-77</text>
        </svg>
      </div>

      {/* Typography */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5">
          <span className="bg-brand-orange text-white text-[10px] font-black px-1.5 py-0.5 rounded tracking-wider shadow-sm">
            LD-77
          </span>
          <span className={`font-black text-xl tracking-tight leading-none ${isDark ? 'text-white' : 'text-brand-navy'}`}>
            HORUS
          </span>
        </div>
        <span className="text-[11px] font-extrabold tracking-wider uppercase text-brand-orange leading-tight mt-0.5 whitespace-nowrap">
          Mobile Auto Repairs
        </span>
        <span className={`text-[9px] tracking-widest uppercase font-semibold whitespace-nowrap ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          Durham • RTP • Chapel Hill
        </span>
      </div>
    </Link>
  );
}
