import React, { useState } from 'react';
import { Star, MessageSquare, Plus, CheckCircle2, ThumbsUp, Sparkles, User, MapPin, X, ShieldCheck } from 'lucide-react';
import { TESTIMONIALS, BUSINESS_INFO } from '../data/tripsData';
import { sanitizeInput, isSuspiciousPayload } from '../utils/security';

export default function Reviews() {
  const [reviewsList, setReviewsList] = useState(() => {
    const saved = localStorage.getItem('suman_trips_custom_reviews');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Sanitize stored items on read as defense in depth
        const sanitizedSaved = parsed.map(item => ({
          ...item,
          name: sanitizeInput(item.name, 60),
          location: sanitizeInput(item.location, 60),
          comment: sanitizeInput(item.comment, 300)
        }));
        return [...sanitizedSaved, ...TESTIMONIALS];
      } catch {
        return TESTIMONIALS;
      }
    }
    return TESTIMONIALS;
  });

  const [filterType, setFilterType] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newReview, setNewReview] = useState({
    name: '',
    location: '',
    rating: 5,
    tripType: 'Pune Darshan Tour',
    comment: ''
  });
  const [submittedMessage, setSubmittedMessage] = useState(false);

  const filterOptions = ['All', 'Family Trip', 'Pune Darshan', 'Airport', 'Outstation', 'Couple'];

  const filteredReviews = reviewsList.filter(rev => {
    if (filterType === 'All') return true;
    return rev.tripType.toLowerCase().includes(filterType.toLowerCase());
  });

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!newReview.name.trim() || !newReview.comment.trim()) return;

    // Security sanitization on review fields
    const sanitizedName = sanitizeInput(newReview.name, 60);
    const sanitizedLocation = sanitizeInput(newReview.location || 'Pune, MH', 60);
    const sanitizedComment = sanitizeInput(newReview.comment, 300);

    if (!sanitizedName || !sanitizedComment) return;
    if (isSuspiciousPayload(newReview.name) || isSuspiciousPayload(newReview.comment)) {
      alert("Invalid characters detected in review submission.");
      return;
    }

    const entry = {
      id: Date.now(),
      name: sanitizedName,
      location: sanitizedLocation,
      rating: Math.min(5, Math.max(1, Number(newReview.rating) || 5)),
      tripType: sanitizeInput(newReview.tripType, 50),
      comment: sanitizedComment,
      date: 'Just Now',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'
    };

    const customReviews = JSON.parse(localStorage.getItem('suman_trips_custom_reviews') || '[]');
    customReviews.unshift(entry);
    // Keep max 20 custom reviews
    localStorage.setItem('suman_trips_custom_reviews', JSON.stringify(customReviews.slice(0, 20)));

    setReviewsList([entry, ...reviewsList]);
    setSubmittedMessage(true);
    setTimeout(() => {
      setSubmittedMessage(false);
      setIsModalOpen(false);
      setNewReview({ name: '', location: '', rating: 5, tripType: 'Pune Darshan Tour', comment: '' });
    }, 2000);
  };

  return (
    <div className="space-y-12 py-8 sm:py-12">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3.5 py-1.5 rounded-full border border-brand-200">
          Customer Trust & Feedback
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-gray-950 mt-3 tracking-tight">
          Customer Stories & Reviews
        </h1>
        <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto mt-3">
          Read genuine experiences from travelers who explored Maharashtra with Suman Trips cabs and chauffeurs.
        </p>

        {/* Aggregate Rating Banner */}
        <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-6 bg-white p-4 sm:p-6 rounded-2xl border border-gray-200 shadow-md">
          <div className="flex items-center gap-3">
            <span className="text-4xl sm:text-5xl font-black text-gray-900">4.9</span>
            <div className="text-left">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-xs text-gray-500 font-semibold mt-0.5">Based on 150+ Happy Reviews</p>
            </div>
          </div>

          <div className="h-8 w-px bg-gray-200 hidden sm:block"></div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-brand-dark font-extrabold text-xs sm:text-sm rounded-xl shadow-sm transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Share Your Experience</span>
          </button>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {filterOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setFilterType(opt)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                filterType === opt
                  ? 'bg-brand-500 text-brand-dark shadow-sm'
                  : 'bg-white hover:bg-gray-100 text-gray-700 border border-gray-200'
              }`}
            >
              {opt === 'All' ? 'All Reviews' : `${opt} Reviews`}
            </button>
          ))}
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex text-amber-500">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] text-gray-400 font-medium">{item.date}</span>
                </div>

                <p className="text-xs sm:text-sm text-gray-700 italic leading-relaxed mb-6">
                  "{item.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center gap-3">
                <img
                  src={item.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80"}
                  alt={item.name}
                  className="w-11 h-11 rounded-full object-cover border border-amber-300 shadow-sm"
                />
                <div>
                  <h4 className="font-bold text-sm text-gray-900">{item.name}</h4>
                  <div className="flex items-center gap-1.5 text-[11px] text-brand-700 font-semibold">
                    <span>{item.tripType}</span>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-500 font-normal">{item.location}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Share Experience Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          />
          <div className="min-h-screen px-4 flex items-center justify-center relative">
            <div 
              className="relative bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-gray-100 animate-scale-up"
              onClick={e => e.stopPropagation()}
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-4">
                <span className="text-xs font-bold text-brand-600 uppercase">Your Feedback</span>
                <h3 className="text-xl font-bold text-gray-900">Share Your Suman Trips Experience</h3>
              </div>

              {submittedMessage ? (
                <div className="py-8 text-center text-green-600 space-y-2">
                  <CheckCircle2 className="w-12 h-12 mx-auto" />
                  <h4 className="text-lg font-bold">Thank you for your review!</h4>
                  <p className="text-xs text-gray-500">Your feedback helps us continuously improve.</p>
                </div>
              ) : (
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Anand Deshmukh"
                      value={newReview.name}
                      onChange={e => setNewReview({ ...newReview, name: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm rounded-lg border border-gray-300 focus:border-brand-500 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">City / Area</label>
                      <input
                        type="text"
                        placeholder="e.g. Pune, Mumbai"
                        value={newReview.location}
                        onChange={e => setNewReview({ ...newReview, location: e.target.value })}
                        className="w-full px-3.5 py-2 text-sm rounded-lg border border-gray-300 focus:border-brand-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Rating</label>
                      <select
                        value={newReview.rating}
                        onChange={e => setNewReview({ ...newReview, rating: Number(e.target.value) })}
                        className="w-full px-3.5 py-2 text-sm rounded-lg border border-gray-300 focus:border-brand-500 focus:outline-none bg-white"
                      >
                        <option value="5">⭐⭐⭐⭐⭐ (5 Stars)</option>
                        <option value="4">⭐⭐⭐⭐ (4 Stars)</option>
                        <option value="3">⭐⭐⭐ (3 Stars)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Trip Type</label>
                    <input
                      type="text"
                      placeholder="e.g. Family Trip to Lonavala, Airport Drop"
                      value={newReview.tripType}
                      onChange={e => setNewReview({ ...newReview, tripType: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm rounded-lg border border-gray-300 focus:border-brand-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Review Comments</label>
                    <textarea
                      rows="3"
                      required
                      placeholder="How was your car condition, driver behaviour, and overall journey?"
                      value={newReview.comment}
                      onChange={e => setNewReview({ ...newReview, comment: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm rounded-lg border border-gray-300 focus:border-brand-500 focus:outline-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-brand-500 hover:bg-brand-600 text-brand-dark font-extrabold text-sm rounded-xl shadow transition-all"
                  >
                    Submit Review
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
