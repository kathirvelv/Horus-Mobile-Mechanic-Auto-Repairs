import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, 
  ShieldAlert, 
  Wrench, 
  CheckCircle2, 
  ArrowRight, 
  Clock, 
  DollarSign, 
  ShieldCheck, 
  Car, 
  Zap, 
  Cpu, 
  Key, 
  HelpCircle,
  AlertTriangle,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import IntakeForm from '../components/IntakeForm';
import ReviewCarousel from '../components/ReviewCarousel';
import CoverageMap from '../components/CoverageMap';
import { BRAND, CORE_SERVICES, FAQS } from '../data/content';

export default function Home() {
  const serviceIcons = {
    diagnostics: Cpu,
    alternators: Zap,
    starters: Key,
    'brakes-ac': Wrench,
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* ========================================================
          1. HEADER & HERO SECTION (ABOVE THE FOLD)
          ======================================================== */}
      <section className="relative hero-gradient text-white pt-12 pb-20 sm:pb-28 overflow-hidden">
        {/* Subtle background circuit / grid pattern */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D9381E_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Rapid Dispatch Badge */}
            <div className="inline-flex items-center gap-2 bg-brand-orange/20 border border-brand-orange/40 text-brand-orangeLight px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6 animate-pulse-fast">
              <ShieldAlert className="w-4 h-4 text-brand-orange" />
              <span>High-Speed Mobile Dispatch • Durham | RTP | Chapel Hill</span>
            </div>

            {/* HERO MAIN HEADLINE */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.12] mb-6">
              Don’t Pay <span className="text-brand-orange underline decoration-brand-orange/50 decoration-wavy decoration-2">$150 for a Tow Truck</span>. <br className="hidden sm:inline" />
              We Bring the Repair Shop to You!
            </h1>

            {/* HERO SUBHEADLINE */}
            <p className="text-slate-200 text-lg sm:text-xl font-normal max-w-2xl mx-auto leading-relaxed mb-8">
              LD-77 Horus Mobile Mechanic delivers rapid, on-site auto repairs to your home, office, or roadside. Expert fixes without the garage wait or the towing hassle.
            </p>

            {/* CALL TO ACTIONS */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
              {/* PRIMARY EMERGENCY CTA BUTTON */}
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-brand-orange hover:bg-brand-orangeHover text-white px-8 py-4 rounded-xl font-black text-base uppercase tracking-wider shadow-glow-orange hover:shadow-glow-orange transition-all duration-200 transform hover:-translate-y-1 active:translate-y-0"
              >
                <Phone className="w-5 h-5 fill-white animate-bounce-gentle" />
                <span>🚨 ALERT: Click to Dispatch a Mobile Mechanic Now</span>
              </a>

              {/* SECONDARY CTA LINK */}
              <Link
                to="/dispatch"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-navyLight hover:bg-slate-700/80 text-white px-7 py-4 rounded-xl font-bold text-base border border-slate-600 transition-all"
              >
                <span>Book On-Site Service</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {/* SECONDARY CTA SCROLL LINK FROM DOC */}
            <p className="text-xs sm:text-sm text-slate-300">
              <a 
                href="#intake-form" 
                className="hover:text-brand-orange transition-colors inline-flex items-center gap-1 font-semibold underline underline-offset-4"
              >
                → Or scroll below to fill out our Instant Repair Intake Form
              </a>
            </p>

            {/* Quick Trust Highlights Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mt-12 pt-8 border-t border-slate-700/60 text-left">
              <div className="bg-slate-800/60 backdrop-blur rounded-xl p-3.5 border border-slate-700/50 flex flex-col justify-center min-h-[76px]">
                <span className="text-brand-orange font-black text-sm block">Save $150+</span>
                <span className="text-[11px] text-slate-300">Zero towing fees charged</span>
              </div>
              <div className="bg-slate-800/60 backdrop-blur rounded-xl p-3.5 border border-slate-700/50 flex flex-col justify-center min-h-[76px]">
                <span className="text-brand-orange font-black text-sm block">30 - 45 Min ETA</span>
                <span className="text-[11px] text-slate-300">Fast Triangle-wide response</span>
              </div>
              <div className="bg-slate-800/60 backdrop-blur rounded-xl p-3.5 border border-slate-700/50 flex flex-col justify-center min-h-[76px]">
                <span className="text-brand-orange font-black text-sm block">Upfront Pricing</span>
                <span className="text-[11px] text-slate-300">Know cost before wrench turns</span>
              </div>
              <div className="bg-slate-800/60 backdrop-blur rounded-xl p-3.5 border border-slate-700/50 flex flex-col justify-center min-h-[76px]">
                <span className="text-brand-orange font-black text-sm block">12-Mo Warranty</span>
                <span className="text-[11px] text-slate-300">Parts & labor backed 100%</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          HOW MOBILE DISPATCH WORKS (3 EASY STEPS)
          ======================================================== */}
      <section className="py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">
              Fast, Frictionless Process
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-brand-navy tracking-tight mt-1">
              How LD-77 Mobile Dispatch Works
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Skip the repair shop waiting lobby and the stress of a tow truck.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {/* Step 1 */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 relative card-hover-effect h-full flex flex-col justify-between">
              <div>
                <span className="text-4xl font-black text-slate-200 absolute top-4 right-4">01</span>
                <div className="w-12 h-12 rounded-xl bg-brand-orange/10 text-brand-orange flex items-center justify-center mb-4">
                  <Phone className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-brand-navy text-lg mb-2">1. Call or Transmit Symptoms</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Dial (919) 637-8833 or submit the instant intake form with your vehicle year, symptoms, and exact Triangle address.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 relative card-hover-effect h-full flex flex-col justify-between">
              <div>
                <span className="text-4xl font-black text-slate-200 absolute top-4 right-4">02</span>
                <div className="w-12 h-12 rounded-xl bg-brand-navy/10 text-brand-navy flex items-center justify-center mb-4">
                  <Car className="w-6 h-6 text-brand-navy" />
                </div>
                <h3 className="font-bold text-brand-navy text-lg mb-2">2. Mobile Rig Dispatched</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Our certified mechanic arrives at your driveway, office parking lot, or roadside in 30-45 mins with parts and tools on board.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 relative card-hover-effect h-full flex flex-col justify-between">
              <div>
                <span className="text-4xl font-black text-slate-200 absolute top-4 right-4">03</span>
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-brand-navy text-lg mb-2">3. Repaired On-Site & Back on Road</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Review computerized scan, approve upfront pricing, watch the repair in real time, and drive away with 12-month warranty peace of mind.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          3. TRANSPARENT MOBILE SERVICE PRICING & CAPABILITIES
          ======================================================== */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-orange bg-brand-orange/10 px-3 py-1 rounded-full">
              Mobile Capabilities & Upfront Rates
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-brand-navy tracking-tight mt-3">
              Upfront Rates. No Surprises. Professional Service.
            </h2>
            <p className="text-slate-600 text-base mt-2">
              We believe in complete transparency. Know exactly what you’re paying for before the wrench even turns.
            </p>
          </div>

          {/* Core Services Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CORE_SERVICES.slice(0, 4).map((service) => {
              const IconComp = serviceIcons[service.id] || Wrench;
              return (
                <div 
                  key={service.id}
                  className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-brand-navy text-brand-orange flex items-center justify-center shadow-sm">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <span className="bg-brand-orange/10 text-brand-orange text-xs font-bold px-3 py-1 rounded-full">
                        {service.badge}
                      </span>
                    </div>

                    <h3 className="text-xl font-black text-brand-navy mb-1">
                      {service.title}
                    </h3>
                    <p className="text-xs font-semibold text-brand-orange mb-3">
                      {service.tagline}
                    </p>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4">
                      {service.overview}
                    </p>

                    {/* Common symptoms bullet list */}
                    <div className="bg-slate-50 rounded-xl p-3.5 mb-4 border border-slate-100">
                      <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                        Typical Warning Signs:
                      </span>
                      <ul className="space-y-1">
                        {service.symptoms.slice(0, 3).map((symp, sIdx) => (
                          <li key={sIdx} className="text-xs text-slate-600 flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange flex-shrink-0" />
                            <span>{symp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Pricing Overview & CTA */}
                  <div className="border-t border-slate-100 pt-4 mt-2">
                    <div className="flex items-center justify-between text-xs mb-3">
                      <span className="text-slate-500 font-medium">Estimated On-Site Time:</span>
                      <span className="font-bold text-brand-navy flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-brand-orange" />
                        {service.estimatedTime}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-bold block">Pricing Strategy</span>
                        <span className="text-xs font-extrabold text-emerald-700">Flat Call-Out + Clear Quote</span>
                      </div>
                      <Link
                        to="/dispatch"
                        className="inline-flex items-center gap-1 text-xs font-bold bg-brand-navy hover:bg-brand-orange text-white px-3.5 py-2 rounded-lg transition-colors"
                      >
                        <span>Dispatch Mechanic</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-brand-navy hover:text-brand-orange transition-colors"
            >
              <span>View full list of mobile repairs & pricing guidelines</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================
          WHY CHOOSE HORUS: TRADITIONAL GARAGE VS MOBILE COMPARISON
          ======================================================== */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">
              The Smarter Way to Fix Your Car
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-brand-navy tracking-tight mt-2">
              Why Drivers Choose Horus Over Brick-and-Mortar Shops
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Compare the true cost and frustration of traditional towing vs having our mobile van roll to you.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden table-fixed min-w-[640px]">
              <thead className="bg-slate-100 text-slate-700 uppercase font-black tracking-wider text-[11px]">
                <tr>
                  <th className="w-[32%] p-4 sm:p-5 align-middle">Comparison Factor</th>
                  <th className="w-[34%] p-4 sm:p-5 bg-brand-navy text-white text-xs sm:text-sm font-black align-middle">
                    LD-77 Horus Mobile Mechanic
                  </th>
                  <th className="w-[34%] p-4 sm:p-5 text-slate-500 align-middle">Traditional Dealership / Shop</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                <tr>
                  <td className="p-4 sm:p-5 font-bold text-slate-900 align-middle">Towing Cost</td>
                  <td className="p-4 sm:p-5 font-black text-emerald-700 bg-brand-orange/5 align-middle">
                    $0 Tow Fee (We Come To You!)
                  </td>
                  <td className="p-4 sm:p-5 text-rose-600 align-middle">$120 - $175 Tow Truck Hookup</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-bold text-slate-900 align-middle">Wait & Downtime</td>
                  <td className="p-4 sm:p-5 font-black text-emerald-700 bg-brand-orange/5 align-middle">
                    30 - 45 Min Dispatch; Fixed Same Day
                  </td>
                  <td className="p-4 sm:p-5 text-slate-600 align-middle">2 to 4 Days In Backlog Queue</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-bold text-slate-900 align-middle">Where You Wait</td>
                  <td className="p-4 sm:p-5 font-black text-emerald-700 bg-brand-orange/5 align-middle">
                    Comfort of your couch, home desk, or office
                  </td>
                  <td className="p-4 sm:p-5 text-slate-600 align-middle">Noisy garage lobby with bad coffee</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-bold text-slate-900 align-middle">Transparency & Inspection</td>
                  <td className="p-4 sm:p-5 font-black text-emerald-700 bg-brand-orange/5 align-middle">
                    Watch the repair live in your driveway
                  </td>
                  <td className="p-4 sm:p-5 text-slate-600 align-middle">Hidden behind closed shop doors</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-bold text-slate-900 align-middle">Warranty Coverage</td>
                  <td className="p-4 sm:p-5 font-black text-emerald-700 bg-brand-orange/5 align-middle">
                    12-Month / 12,000-Mile Parts & Labor
                  </td>
                  <td className="p-4 sm:p-5 text-slate-600 align-middle">Varies (Often 30-90 days limited)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ========================================================
          2. ONLINE REPAIR DIAGNOSTIC INTAKE FORM (SECTION 2 EMBED)
          ======================================================== */}
      <section className="py-16 bg-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <IntakeForm />
        </div>
      </section>

      {/* ========================================================
          4. SERVICE AREA COVERAGE MAP (SECTION 4)
          ======================================================== */}
      <CoverageMap />

      {/* ========================================================
          5. GOOGLE 5-STAR CUSTOMER REVIEW CAROUSEL (SECTION 5)
          ======================================================== */}
      <ReviewCarousel />

      {/* ========================================================
          FREQUENTLY ASKED QUESTIONS (FAQ)
          ======================================================== */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">
              Got Questions?
            </span>
            <h2 className="text-3xl font-black text-brand-navy tracking-tight mt-1">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Everything you need to know about our Durham & Triangle mobile mechanic services.
            </p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <div 
                key={idx}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6"
              >
                <h3 className="font-bold text-brand-navy text-base flex items-start gap-2.5 mb-2">
                  <HelpCircle className="w-5 h-5 text-brand-orange flex-shrink-0 mt-0.5" />
                  <span>{faq.q}</span>
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm pl-7 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          EMERGENCY DISPATCH FINAL CALLOUT BANNER
          ======================================================== */}
      <section className="emergency-bar-shimmer py-12 px-4 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-4">
            <AlertTriangle className="w-4 h-4 fill-white" />
            <span>Vehicles Broken Down Right Now</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black mb-3">
            Stuck on the Roadside or at Work in RTP?
          </h2>
          <p className="text-white/90 text-sm sm:text-base max-w-xl mx-auto mb-6">
            Don't waste $150 on a tow truck or lose your day at a noisy garage. Call LD-77 Horus now for rapid on-site dispatch.
          </p>
          <a
            href={`tel:${BRAND.phoneRaw}`}
            className="inline-flex items-center gap-3 bg-brand-navy hover:bg-brand-navyDeep text-white px-8 py-4 rounded-xl font-black text-lg shadow-2xl transition-all transform hover:scale-105"
          >
            <Phone className="w-5 h-5 text-brand-orange fill-brand-orange" />
            <span>Call Hotline: {BRAND.phone}</span>
          </a>
        </div>
      </section>
    </div>
  );
}
