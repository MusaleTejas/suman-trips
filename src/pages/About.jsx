import React from 'react';
import { ShieldCheck, HeartHandshake, Award, Phone, MessageCircle, MapPin, Mail, CheckCircle2, User, Star, Clock } from 'lucide-react';
import { BUSINESS_INFO, WHY_CHOOSE_US } from '../data/tripsData';
import { createWhatsAppUrl } from '../utils/whatsapp';
import TrustBadges from '../components/TrustBadges';

export default function About({ onOpenBooking }) {
  return (
    <div className="space-y-16 py-8 sm:py-12">
      
      {/* 1. Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3.5 py-1.5 rounded-full border border-brand-200">
          About SUMAN TRIPS
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-gray-950 mt-3 tracking-tight">
          Your Trusted Journey Partner in Pune & Maharashtra
        </h1>
        <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto mt-3">
          Dedicated to delivering safe, comfortable, and personalized travel experiences with genuine Maharashtrian hospitality.
        </p>
      </section>

      {/* 2. Story & Founder Profile */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Story Text */}
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
              Making Your Journey Memorable
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              <strong>SUMAN TRIPS</strong> is a dedicated Pune-based travel and cab service founded by <strong>Vivek Parshuram Katare</strong> with a clear vision: to provide travelers, families, tourists, and corporate professionals with safe, reliable, and hassle-free transportation.
            </p>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              Starting with local city travel and Pune Darshan tours, Suman Trips has expanded into a full-scale travel operator covering scenic Western Ghats getaways (Lonavala, Mahabaleshwar, Tamhini Ghat, Malshej Ghat), coastal Konkan tours, airport transfers, and long-distance outstation journeys across Maharashtra and Goa.
            </p>

            <div className="space-y-2 pt-2">
              <h3 className="text-base font-bold text-gray-900">Our Core Focus Areas:</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-gray-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                  <span>Comfortable & Smooth Journeys</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                  <span>Safe & Verified Drivers</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                  <span>Reliable On-Time Pickups</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                  <span>Expert Local Sightseeing Guidance</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                  <span>Transparent Upfront Pricing</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                  <span>Customized Itineraries</span>
                </div>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-3">
              <button
                onClick={() => onOpenBooking()}
                className="px-6 py-3 bg-brand-500 hover:bg-brand-600 text-brand-dark font-bold text-sm rounded-xl shadow-md transition-all"
              >
                Plan a Trip with Us
              </button>
              <a
                href={createWhatsAppUrl("Hello Vivek ji! I would like to know more about Suman Trips packages.")}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 bg-green-50 hover:bg-green-100 text-green-700 font-bold text-sm rounded-xl border border-green-200 flex items-center gap-2 transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-green-600" />
                Chat with Vivek Katare
              </a>
            </div>
          </div>

          {/* Founder Profile Card */}
          <div className="lg:col-span-5">
            <div className="bg-gradient-to-br from-amber-500/10 via-brand-50 to-white rounded-3xl p-6 sm:p-8 border-2 border-brand-400 shadow-xl space-y-6">
              
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-white p-1 flex items-center justify-center shadow-md border border-amber-200 overflow-hidden shrink-0">
                  <img 
                    src={BUSINESS_INFO.logo} 
                    alt="SUMAN TRIPS" 
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <span className="text-xs font-bold text-brand-800 uppercase tracking-wider">Founder & Proprietor</span>
                  <h3 className="text-xl font-black text-gray-900">{BUSINESS_INFO.owner}</h3>
                  <p className="text-xs text-gray-500">SUMAN TRIPS • Pune, Maharashtra</p>
                </div>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-gray-700 border-t border-gray-200/80 pt-4">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-brand-600 shrink-0" />
                  <span><strong>Direct Line:</strong> {BUSINESS_INFO.phoneFormatted}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-brand-600 shrink-0" />
                  <span><strong>Official Email:</strong> {BUSINESS_INFO.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-brand-600 shrink-0" />
                  <span><strong>Headquarters:</strong> {BUSINESS_INFO.location}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-brand-600 shrink-0" />
                  <span><strong>Operations:</strong> 24 Hours / 7 Days a Week</span>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-amber-200 text-xs text-gray-600 leading-relaxed shadow-sm">
                <div className="flex items-center gap-1 text-amber-500 font-bold mb-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>Founder's Message</span>
                </div>
                "At Suman Trips, we treat every customer like family. Whether you need an early morning airport cab or a 4-day Western Ghats road trip, our promise is clean cars, honest pricing, and punctuality every single time."
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 3. Trust Stats */}
      <TrustBadges />

      {/* 4. Why Choose Us Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
            Our Service Principles
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mt-2">
            Why thousands of travelers in Pune count on Suman Trips for their daily rides and dream holidays.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => (
            <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-2">
              <div className="w-10 h-10 rounded-lg bg-brand-100 text-brand-700 flex items-center justify-center font-bold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-gray-900">{item.title}</h3>
              <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
