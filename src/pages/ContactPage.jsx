import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { BRAND } from '../data/content';

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="bg-brand-orange/10 text-brand-orange text-xs font-black uppercase px-3 py-1 rounded-full mb-3 inline-block">
            Direct Dispatch Line
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-brand-navy tracking-tight">
            Contact LD-77 Horus Mobile Dispatch
          </h1>
          <p className="text-slate-600 text-base mt-3">
            Have a question or need an on-site technician immediately? Reach our Durham dispatch coordinator directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto">
          {/* Contact Details Card */}
          <div className="lg:col-span-5 bg-brand-navy text-white rounded-3xl p-8 sm:p-10 shadow-xl flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-black mb-6 border-b border-brand-navyLight/50 pb-4">
                Rapid Contact Info
              </h2>

              <div className="space-y-6 text-sm">
                {/* Phone */}
                <div>
                  <span className="text-xs uppercase font-bold text-slate-400 block mb-1">
                    Emergency Dispatch Phone:
                  </span>
                  <a
                    href={`tel:${BRAND.phoneRaw}`}
                    className="text-2xl font-black text-brand-orange hover:text-white transition-colors flex items-center gap-2"
                  >
                    <Phone className="w-6 h-6 fill-brand-orange flex-shrink-0" />
                    <span>{BRAND.phone}</span>
                  </a>
                  <p className="text-xs text-slate-300 mt-1">1-tap instant connection to technician on duty</p>
                </div>

                {/* Service Areas */}
                <div>
                  <span className="text-xs uppercase font-bold text-slate-400 block mb-1">
                    Patrol & Service Areas:
                  </span>
                  <div className="flex items-start gap-2 text-slate-200">
                    <MapPin className="w-5 h-5 text-brand-orange flex-shrink-0 mt-0.5" />
                    <span><strong>Durham, NC</strong> • Research Triangle Park (RTP) • Chapel Hill, NC</span>
                  </div>
                </div>

                {/* Operating Hours */}
                <div>
                  <span className="text-xs uppercase font-bold text-slate-400 block mb-1">
                    Operating Hours:
                  </span>
                  <div className="flex items-start gap-2 text-slate-200">
                    <Clock className="w-5 h-5 text-brand-orange flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-white">24/7 Roadside Emergency Breakdown</p>
                      <p className="text-xs text-slate-300">7:00 AM – 9:00 PM Daily Scheduled Driveway Repairs</p>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div>
                  <span className="text-xs uppercase font-bold text-slate-400 block mb-1">
                    Email Inquiries:
                  </span>
                  <div className="flex items-center gap-2 text-slate-200 text-xs font-mono">
                    <Mail className="w-4 h-4 text-brand-orange" />
                    <span>{BRAND.email}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-brand-navyLight/50 text-xs text-slate-300 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0" />
              <span>Durham Mobile Auto Repair • Licensed & Fully Insured</span>
            </div>
          </div>

          {/* Quick Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm">
            <h2 className="text-2xl font-black text-brand-navy mb-2">Send a Message or Question</h2>
            <p className="text-xs text-slate-500 mb-6">
              For immediate roadside breakdown, call <strong>(919) 637-8833</strong>. For non-urgent inquiries, quote requests, or fleet service, message us below.
            </p>

            {sent ? (
              <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                <h4 className="text-xl font-black text-brand-navy mb-1">Message Received!</h4>
                <p className="text-xs text-slate-600 mb-4">
                  Our dispatch coordinator will respond to your phone or email shortly.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="text-xs font-bold text-brand-orange underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1 uppercase tracking-wider">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. David King"
                      className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-orange focus:border-brand-orange"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1 uppercase tracking-wider">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="(919) 000-0000"
                      className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-orange focus:border-brand-orange"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1 uppercase tracking-wider">
                    Vehicle Year, Make & Model
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 2017 Toyota RAV4"
                    className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-orange focus:border-brand-orange"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1 uppercase tracking-wider">
                    Your Question / Repair Needed *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us what you're experiencing with your vehicle or what service you require..."
                    className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-orange focus:border-brand-orange"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-orange hover:bg-brand-orangeHover text-white py-3.5 rounded-xl font-bold uppercase tracking-wider text-sm shadow transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmit Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
