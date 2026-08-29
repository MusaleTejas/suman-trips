import React from 'react';
import { CheckCircle2, MessageCircle, Calendar, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { SERVICES, BUSINESS_INFO } from '../data/tripsData';
import { createWhatsAppUrl } from '../utils/whatsapp';

export default function Services({ onOpenBooking }) {
  return (
    <div className="space-y-16 py-8 sm:py-12">
      
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3.5 py-1.5 rounded-full border border-brand-200">
          Tailored Travel Solutions
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-gray-950 mt-3 tracking-tight">
          Comprehensive Travel & Cab Services
        </h1>
        <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto mt-3">
          From local city trips and airport pickups to luxury outstation tours and wedding fleets, Suman Trips delivers comfort and punctuality.
        </p>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl overflow-hidden border-2 border-gray-100 hover:border-brand-400 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Image */}
                <div className="relative h-52 bg-gray-100 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-brand-500 text-brand-dark font-extrabold text-xs px-3 py-1 rounded-md shadow">
                    {service.title}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-sm text-amber-300 text-[11px] font-semibold px-2.5 py-1 rounded-full">
                    {service.idealFor}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-brand-600 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {service.fullDesc}
                  </p>

                  <div className="bg-amber-50/60 p-3.5 rounded-xl border border-amber-100">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-800 block mb-1.5">
                      Key Highlights:
                    </span>
                    <ul className="space-y-1.5 text-xs text-gray-700">
                      {service.highlights.map((hl, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-6 pt-0 flex items-center gap-2">
                <button
                  onClick={() => onOpenBooking({ tripType: service.title })}
                  className="flex-1 py-3 px-4 bg-brand-500 hover:bg-brand-600 text-brand-dark font-bold text-xs sm:text-sm rounded-xl transition-all shadow-sm text-center active:scale-95"
                >
                  Enquire Now
                </button>
                <a
                  href={createWhatsAppUrl(`Hello Suman Trips! I would like to book or inquire about *${service.title}*. Please share available vehicles, rates, and package details.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-green-50 hover:bg-green-100 text-green-700 rounded-xl border border-green-200 transition-colors"
                  title="WhatsApp Inquiry"
                >
                  <MessageCircle className="w-5 h-5 fill-green-600 text-green-600" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Custom Requirement Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-dark text-white rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden border-2 border-brand-500/40 shadow-xl">
          <div className="max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-bold uppercase text-brand-400 bg-brand-500/10 px-3 py-1 rounded-full border border-brand-500/20">
              Need a Custom Tour Package?
            </span>
            <h2 className="text-2xl sm:text-4xl font-black">
              Planning a Multi-Day Holiday in Maharashtra?
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              We specialize in custom itineraries for Ashtavinayak pilgrimages, Konkan beaches, Western Ghats road trips, and corporate team offsites. Let us know your schedule and budget.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <button
                onClick={() => onOpenBooking({ tripType: 'Customized Trip' })}
                className="px-6 py-3.5 bg-brand-500 hover:bg-brand-400 text-brand-dark font-extrabold text-sm rounded-xl transition-all"
              >
                Request Custom Plan
              </button>
              <a
                href={createWhatsAppUrl("Hello Vivek ji! I need a customized multi-day tour package in Maharashtra.")}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold text-sm rounded-xl border border-white/20 transition-all flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-green-400" />
                WhatsApp Itinerary Request
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
