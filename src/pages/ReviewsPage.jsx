import React, { useState } from 'react';
import { Star, ShieldCheck, CheckCircle, MessageSquare, PlusCircle, Filter } from 'lucide-react';
import { REVIEWS, BRAND } from '../data/content';

export default function ReviewsPage() {
  const [filter, setFilter] = useState('All');
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submittedReview, setSubmittedReview] = useState(false);

  const categories = ['All', 'Alternator', 'Brakes', 'Starter', 'Diagnostic', 'AC Compressor'];

  const filteredReviews = filter === 'All' 
    ? REVIEWS 
    : REVIEWS.filter(r => r.service.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      {/* Top Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-brand-navy rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl text-center">
          <span className="bg-brand-orange text-white text-xs font-black uppercase px-3 py-1 rounded-full mb-3 inline-block">
            Verified Customer Feedback
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-4">
            What Your Durham Neighbors Say
          </h1>
          <p className="text-slate-200 text-base max-w-2xl mx-auto leading-relaxed mb-6">
            Read verified feedback from real local drivers who bypassed the tow truck and got back on the road fast in Durham, RTP, and Chapel Hill.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <div className="flex items-center gap-1.5 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400" />
              ))}
              <span className="text-white font-black text-sm ml-1">4.98 / 5.0 Star Rating</span>
            </div>
            <button
              onClick={() => setShowSubmitModal(true)}
              className="inline-flex items-center gap-1.5 bg-brand-orange hover:bg-brand-orangeHover text-white px-4 py-2 rounded-xl text-xs font-bold shadow transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Leave a Review</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          <Filter className="w-4 h-4 text-slate-400 mr-1 flex-shrink-0" />
          <span className="text-xs font-bold text-slate-500 uppercase mr-2 flex-shrink-0">Filter by Service:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                filter === cat
                  ? 'bg-brand-navy text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((rev) => (
            <div key={rev.id} className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] font-bold bg-brand-orange/10 text-brand-orange px-2.5 py-0.5 rounded-full">
                    {rev.service}
                  </span>
                </div>

                <p className="text-slate-800 text-sm leading-relaxed italic mb-6">
                  "{rev.text}"
                </p>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-bold text-brand-navy text-sm">{rev.name}</h3>
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                  </div>
                  <span className="text-[11px] text-slate-500">{rev.location}</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Vehicle: <strong>{rev.vehicle}</strong>
                </p>
                {rev.savings && (
                  <p className="text-[11px] text-emerald-700 font-bold mt-1">
                    ✓ {rev.savings}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Submit Review Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative">
            <button
              onClick={() => setShowSubmitModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 text-lg font-bold"
            >
              ✕
            </button>

            {submittedReview ? (
              <div className="text-center py-6">
                <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
                <h3 className="text-xl font-black text-brand-navy mb-1">Thank You!</h3>
                <p className="text-xs text-slate-600 mb-4">
                  Your review has been submitted and will appear after verification.
                </p>
                <button
                  onClick={() => {
                    setSubmittedReview(false);
                    setShowSubmitModal(false);
                  }}
                  className="bg-brand-navy text-white text-xs font-bold px-4 py-2 rounded-xl"
                >
                  Close
                </button>
              </div>
            ) : (
              <div>
                <h3 className="text-xl font-black text-brand-navy mb-1">Submit Customer Feedback</h3>
                <p className="text-xs text-slate-500 mb-4">
                  Share your experience with LD-77 Horus Mobile Mechanic.
                </p>

                <form onSubmit={(e) => {
                  e.preventDefault();
                  setSubmittedReview(true);
                }} className="space-y-3 text-xs">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Your Name</label>
                    <input type="text" required placeholder="Marcus T." className="w-full p-2.5 border rounded-lg" />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Service Performed</label>
                    <input type="text" required placeholder="e.g. Starter Replacement" className="w-full p-2.5 border rounded-lg" />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Review</label>
                    <textarea required rows={3} placeholder="How was our on-site service?" className="w-full p-2.5 border rounded-lg" />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-brand-orange text-white py-3 rounded-xl font-bold uppercase tracking-wider text-xs shadow mt-2"
                  >
                    Submit Feedback
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
