import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, CheckCircle, ShieldCheck } from 'lucide-react';
import { REVIEWS } from '../data/content';

export default function ReviewCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const prevReview = () => {
    setCurrentIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setCurrentIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const activeReview = REVIEWS[currentIndex];

  return (
    <section className="py-16 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Verified Durham & Triangle Drivers</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-navy tracking-tight">
            What Your Durham Neighbors Say
          </h2>
          <p className="text-slate-600 text-base mt-2">
            Read verified feedback from real local drivers who bypassed the tow truck and got back on the road fast.
          </p>

          {/* Rating Summary Bar */}
          <div className="mt-4 flex items-center justify-center gap-3">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="font-black text-brand-navy text-sm">4.98 / 5.0 Rating</span>
            <span className="text-slate-400">•</span>
            <span className="text-xs text-slate-500 font-semibold">Over 240+ Mobile Roadside Calls</span>
          </div>
        </div>

        {/* Carousel Card Container */}
        <div 
          className="max-w-4xl mx-auto relative"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          {/* Main Active Testimonial Card */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-200 relative overflow-hidden transition-all duration-300">
            {/* Top decorative quote mark */}
            <Quote className="w-16 h-16 text-brand-orange/15 absolute right-6 top-6 pointer-events-none" />

            {/* Stars & Badge */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(activeReview.rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="bg-brand-orange/10 text-brand-orange font-bold text-xs px-3 py-1 rounded-full">
                {activeReview.service}
              </span>
            </div>

            {/* Review Body */}
            <p className="text-slate-800 text-lg sm:text-xl font-medium leading-relaxed italic mb-8">
              "{activeReview.text}"
            </p>

            {/* Reviewer Details & Savings */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-t border-slate-100 pt-6 gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-black text-brand-navy text-base">{activeReview.name}</h4>
                  <span className="text-xs text-slate-400">•</span>
                  <span className="text-xs text-slate-600 font-semibold">{activeReview.location}</span>
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Vehicle: <strong className="text-slate-700">{activeReview.vehicle}</strong> • {activeReview.date}
                </p>
              </div>

              {/* Verified Savings Tag */}
              {activeReview.savings && (
                <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 text-xs font-bold px-3 py-1.5 rounded-lg border border-emerald-200">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{activeReview.savings}</span>
                </div>
              )}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-6 px-2">
            {/* Dots */}
            <div className="flex items-center gap-2">
              {REVIEWS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    currentIndex === idx 
                      ? 'w-8 bg-brand-orange' 
                      : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                  }`}
                  aria-label={`Go to review ${idx + 1}`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex items-center gap-2">
              <button
                onClick={prevReview}
                className="p-3 rounded-full bg-white border border-slate-200 shadow-sm text-slate-700 hover:bg-brand-navy hover:text-white transition-all"
                aria-label="Previous review"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextReview}
                className="p-3 rounded-full bg-white border border-slate-200 shadow-sm text-slate-700 hover:bg-brand-navy hover:text-white transition-all"
                aria-label="Next review"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
