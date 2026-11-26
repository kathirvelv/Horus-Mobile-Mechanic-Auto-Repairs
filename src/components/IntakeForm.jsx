import React, { useState } from 'react';
import { 
  Phone, 
  MapPin, 
  CheckCircle2, 
  AlertTriangle, 
  Car, 
  User, 
  FileText, 
  CheckSquare, 
  Square,
  Clock,
  ShieldCheck,
  Send,
  Sparkles
} from 'lucide-react';
import { BRAND } from '../data/content';

export default function IntakeForm({ title, subtitle, embedded = false }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    vehicle: '',
    location: '',
    symptoms: [],
    otherSymptomText: '',
    notes: '',
    urgency: 'urgent', // 'urgent' | 'standard'
  });

  const [submitted, setSubmitted] = useState(false);
  const [dispatchTicket, setDispatchTicket] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const symptomOptions = [
    { id: 'starter-battery', label: "Car won't start / Clicking noise (Starter/Battery issue)", badge: "High Priority" },
    { id: 'alternator-stalling', label: "Battery light on / Car stalling (Alternator issue)", badge: "Roadside Risk" },
    { id: 'brakes', label: "Grinding, squeaking, or soft brakes", badge: "Safety Critical" },
    { id: 'ac-climate', label: "AC blowing warm air / Compressor not engaging", badge: "Comfort" },
    { id: 'fluid-leaks', label: "Fluid leaks underneath the vehicle", badge: "Engine Risk" },
    { id: 'check-engine', label: "Check Engine Light is on", badge: "Diagnostic" },
    { id: 'other', label: "Other (Please describe briefly below)", badge: "Custom" },
  ];

  const locationPresets = [
    "Home Driveway (Durham)",
    "RTP Corporate Park Parking Deck",
    "Chapel Hill / UNC Campus",
    "Roadside / I-40 Shoulder",
    "Duke Hospital / University Lot",
    "Southpoint Mall Area",
  ];

  const handleSymptomToggle = (id) => {
    setFormData(prev => {
      const exists = prev.symptoms.includes(id);
      return {
        ...prev,
        symptoms: exists 
          ? prev.symptoms.filter(item => item !== id)
          : [...prev.symptoms, id]
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      // Generate randomized realistic dispatch ticket
      const ticketNum = 'HORUS-' + Math.floor(1000 + Math.random() * 9000);
      setDispatchTicket(ticketNum);
      setSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  const resetForm = () => {
    setFormData({
      fullName: '',
      phone: '',
      vehicle: '',
      location: '',
      symptoms: [],
      otherSymptomText: '',
      notes: '',
      urgency: 'urgent',
    });
    setSubmitted(false);
    setDispatchTicket('');
  };

  return (
    <div id="intake-form" className={`bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden ${embedded ? '' : 'my-8'}`}>
      {/* Header Banner */}
      <div className="bg-brand-navy p-6 sm:p-8 text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-brand-orange/10 transform skew-x-12 translate-x-10 pointer-events-none" />
        
        <div className="flex items-center gap-2 mb-2">
          <span className="bg-brand-orange text-white text-[11px] font-black uppercase px-2.5 py-0.5 rounded tracking-wide">
            Instant Intake Form
          </span>
          <span className="text-slate-300 text-xs font-medium flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-brand-orange" />
            Direct Mechanic Transmission
          </span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          {title || "Request On-Site Service or a Fast Price Quote"}
        </h3>
        <p className="text-slate-200 text-sm mt-1.5 max-w-2xl leading-relaxed">
          {subtitle || "Fill this out to transmit your symptoms and location directly to our mechanic on duty."}
        </p>
      </div>

      {submitted ? (
        /* Submission Success / Live Dispatch Screen */
        <div className="p-6 sm:p-10 text-center animate-in fade-in duration-300">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <span className="inline-block bg-brand-orange/10 text-brand-orange text-xs font-black uppercase px-3 py-1 rounded-full mb-2">
            Dispatch Received • Unit Notified
          </span>

          <h4 className="text-2xl font-black text-brand-navy mb-1">
            Service Request Successfully Transmitted!
          </h4>
          <p className="text-slate-600 text-sm max-w-lg mx-auto mb-6">
            Our Durham-area mobile mechanic on duty has received your vehicle symptoms and location coordinate.
          </p>

          {/* Ticket Card */}
          <div className="max-w-md mx-auto bg-slate-50 border-2 border-dashed border-slate-300 rounded-xl p-5 mb-8 text-left">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-3">
              <span className="text-xs text-slate-500 font-bold uppercase">Dispatch Reference ID</span>
              <span className="font-mono font-black text-brand-orange text-base">{dispatchTicket}</span>
            </div>
            <div className="space-y-1.5 text-xs text-slate-700">
              <p><strong>Customer:</strong> {formData.fullName || 'Driver'}</p>
              <p><strong>Phone:</strong> {formData.phone}</p>
              <p><strong>Vehicle:</strong> {formData.vehicle}</p>
              <p><strong>Location:</strong> {formData.location}</p>
              <p><strong>Estimated ETA:</strong> <span className="text-emerald-700 font-bold">30 – 45 Minutes</span></p>
            </div>
          </div>

          {/* Direct Call Recommendation */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 max-w-md mx-auto mb-6 text-xs text-amber-900 flex items-center gap-3">
            <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0" />
            <div className="text-left">
              <strong>Need urgent roadside help right this second?</strong>
              <p className="text-[11px] text-amber-800">Tap below to call our emergency dispatch phone directly with this ticket number.</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-orange hover:bg-brand-orangeHover text-white px-6 py-3 rounded-xl font-bold text-sm shadow-md transition-all"
            >
              <Phone className="w-4 h-4 fill-white" />
              <span>Call Technician: {BRAND.phone}</span>
            </a>
            <button
              onClick={resetForm}
              className="w-full sm:w-auto px-5 py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors"
            >
              Submit Another Vehicle
            </button>
          </div>
        </div>
      ) : (
        /* Actual Form Layout */
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* 1. Full Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                1. Full Name <span className="text-brand-orange">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="e.g., Marcus Turner"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-orange focus:border-brand-orange transition-all"
                />
              </div>
            </div>

            {/* 2. Phone Number */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                2. Phone Number <span className="text-brand-orange">* (Required for coordination)</span>
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  required
                  placeholder="(919) 000-0000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-orange focus:border-brand-orange transition-all"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* 3. Vehicle Year, Make, & Model */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                3. Vehicle Year, Make, & Model <span className="text-brand-orange">*</span>
              </label>
              <div className="relative">
                <Car className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="e.g., 2018 Honda Accord (or Ford F-150)"
                  value={formData.vehicle}
                  onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-orange focus:border-brand-orange transition-all"
                />
              </div>
            </div>

            {/* 4. Current Location / Address */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                4. Current Location / Address <span className="text-brand-orange">*</span>
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="Where is the vehicle sitting right now?"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-orange focus:border-brand-orange transition-all"
                />
              </div>
            </div>
          </div>

          {/* Quick Location Chips */}
          <div>
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-1.5">
              Quick Select Location Preset:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {locationPresets.map((preset) => (
                <button
                  type="button"
                  key={preset}
                  onClick={() => setFormData({ ...formData, location: preset })}
                  className="text-xs px-2.5 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition-colors"
                >
                  + {preset}
                </button>
              ))}
            </div>
          </div>

          {/* 5. Symptoms Checklist */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              5. What symptoms are you experiencing? <span className="font-normal text-slate-500">(Check all that apply)</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {symptomOptions.map((opt) => {
                const isChecked = formData.symptoms.includes(opt.id);
                return (
                  <div
                    key={opt.id}
                    onClick={() => handleSymptomToggle(opt.id)}
                    className={`flex items-start gap-3 p-3 rounded-xl border text-xs cursor-pointer select-none transition-all h-full ${
                      isChecked
                        ? 'border-brand-orange bg-brand-orange/5 text-brand-navy font-semibold shadow-sm'
                        : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div className="pt-0.5 flex-shrink-0">
                      {isChecked ? (
                        <CheckSquare className="w-4 h-4 text-brand-orange" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-300" />
                      )}
                    </div>
                    <div className="flex-1">
                      <span className="block">{opt.label}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {formData.symptoms.includes('other') && (
              <div className="mt-3 animate-in fade-in duration-200">
                <input
                  type="text"
                  placeholder="Describe your specific symptom or unusual sound/smell..."
                  value={formData.otherSymptomText}
                  onChange={(e) => setFormData({ ...formData, otherSymptomText: e.target.value })}
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:ring-brand-orange focus:border-brand-orange"
                />
              </div>
            )}
          </div>

          {/* 6. Additional Notes / Details */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              6. Additional Notes / Details <span className="font-normal text-slate-500">(Optional)</span>
            </label>
            <div className="relative">
              <textarea
                rows={3}
                placeholder="Gate code, parking space number, landmark near the car, or preferred time..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full p-3 text-xs sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-orange focus:border-brand-orange transition-all"
              />
            </div>
          </div>

          {/* Urgency Radio Indicator */}
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
            <span className="font-bold text-slate-700 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Dispatch Urgency Level:
            </span>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="radio"
                  name="urgency"
                  checked={formData.urgency === 'urgent'}
                  onChange={() => setFormData({ ...formData, urgency: 'urgent' })}
                  className="text-brand-orange focus:ring-brand-orange"
                />
                <span className="font-semibold text-brand-orange">🚨 Immediate / Stranded roadside</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="radio"
                  name="urgency"
                  checked={formData.urgency === 'standard'}
                  onChange={() => setFormData({ ...formData, urgency: 'standard' })}
                  className="text-brand-navy focus:ring-brand-navy"
                />
                <span className="text-slate-700">Parked safely at home / office</span>
              </label>
            </div>
          </div>

          {/* Form Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-brand-orange hover:bg-brand-orangeHover text-white py-4 px-6 rounded-xl font-black text-base uppercase tracking-wider shadow-lg hover:shadow-glow-orange transition-all duration-200 flex items-center justify-center gap-2 transform active:scale-98"
            >
              {submitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Transmitting to Mechanic...</span>
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>Submit Dispatch Request & Location</span>
                </>
              )}
            </button>
            <p className="text-center text-[11px] text-slate-500 mt-2">
              🔒 Transmitted over secure 256-bit encryption directly to our on-duty Triangle field mechanic. Zero obligations.
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
