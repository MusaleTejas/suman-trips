import React from 'react';
import { Landmark, MapPin, Clock, Calendar, MessageCircle, CheckCircle2, Star, Sparkles, ChevronRight, ShieldCheck } from 'lucide-react';
import { PUNE_DARSHAN_LANDMARKS, BUSINESS_INFO } from '../data/tripsData';
import { createPuneDarshanWhatsAppMessage } from '../utils/whatsapp';

export default function PuneDarshan({ onOpenBooking }) {
  const itineraries = [
    {
      title: "Classic Full-Day Heritage & Temple Tour",
      duration: "8 to 10 Hours (Doorstep Pickup & Drop)",
      idealFor: "Tourists, Families, Visiting Relatives",
      coverage: "Shaniwar Wada ➔ Dagdusheth Ganpati ➔ Kelkar Museum ➔ Pataleshwar Caves ➔ Aga Khan Palace ➔ Sarasbaug / Parvati Hill",
      inclusions: ["Doorstep Home/Hotel Pickup", "Fuel, Toll & Driver Charges", "AC Sedan or MUV", "Flexible Lunch & Tea Stops"]
    },
    {
      title: "Fort & Nature Scenic Pune Tour",
      duration: "6 to 8 Hours",
      idealFor: "Nature Lovers, Trekkers, Youth Groups",
      coverage: "Sinhagad Fort (Kanda Bhaji & Pitla Bhakri) ➔ Khadakwasla Dam & Chowpatty ➔ Taljai Hill / Mulshi Backwaters",
      inclusions: ["Ghat Road Driving", "Sunset Viewpoint Stops", "Doorstep Pickup & Drop", "Clean Sanitized Vehicle"]
    }
  ];

  return (
    <div className="space-y-16 py-8 sm:py-12">
      
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3.5 py-1.5 rounded-full border border-brand-200">
          Official Sightseeing Partner
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-gray-950 mt-3 tracking-tight">
          Pune Darshan Sightseeing Packages
        </h1>
        <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto mt-3">
          Explore the cultural capital of Maharashtra. Discover historic Maratha forts, sacred temples, British-era palaces, and tranquil hills without traffic or parking stress.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => onOpenBooking({ tripType: 'Pune Darshan', destination: 'Pune Darshan Full Day' })}
            className="px-8 py-3.5 bg-brand-500 hover:bg-brand-600 text-brand-dark font-black text-sm rounded-xl shadow-lg shadow-brand-500/25 transition-all flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Pune Darshan Now</span>
          </button>

          <a
            href={createPuneDarshanWhatsAppMessage()}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 bg-green-50 hover:bg-green-100 text-green-700 font-bold text-sm rounded-xl border border-green-200 transition-all flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4 fill-green-600" />
            <span>WhatsApp Darshan Inquiry</span>
          </a>
        </div>
      </section>

      {/* Suggested Itineraries */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
            Suggested Pune Sightseeing Itineraries
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            Pick from our popular packages or create a custom list of landmarks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {itineraries.map((it, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 sm:p-8 border-2 border-brand-200 shadow-md flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-brand-800 bg-brand-100 px-3 py-1 rounded-full">
                    Package {idx + 1}
                  </span>
                  <span className="text-xs font-semibold text-gray-500">{it.duration}</span>
                </div>

                <h3 className="text-xl font-bold text-gray-900">{it.title}</h3>
                
                <div className="bg-gray-50 p-3.5 rounded-xl text-xs text-gray-700 space-y-2 border border-gray-100">
                  <div><strong>Route:</strong> {it.coverage}</div>
                  <div><strong>Ideal For:</strong> {it.idealFor}</div>
                </div>

                <div>
                  <span className="text-xs font-bold text-gray-900 block mb-1.5">Package Inclusions:</span>
                  <div className="grid grid-cols-2 gap-1.5 text-xs text-gray-600">
                    {it.inclusions.map((inc, i) => (
                      <div key={i} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-green-600 shrink-0" />
                        <span>{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-gray-100">
                <button
                  onClick={() => onOpenBooking({ tripType: 'Pune Darshan', destination: it.title })}
                  className="w-full py-3 bg-brand-500 hover:bg-brand-600 text-brand-dark font-bold text-sm rounded-xl transition-all shadow-sm"
                >
                  Book This Package
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 14 Featured Landmarks Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3 py-1 rounded-full border border-brand-200">
            Iconic Attractions
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-950 mt-2">
            14 Must-Visit Attractions in Pune
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            Choose which attractions you want to include in your personalized tour.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {PUNE_DARSHAN_LANDMARKS.map((landmark) => (
            <div
              key={landmark.id}
              className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:border-brand-400"
            >
              <div>
                <div className="relative h-44 bg-gray-100 overflow-hidden">
                  <img
                    src={landmark.image}
                    alt={landmark.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-2.5 left-2.5 bg-brand-500 text-brand-dark font-bold text-[10px] px-2 py-0.5 rounded shadow">
                    {landmark.category}
                  </span>
                </div>

                <div className="p-4 space-y-2">
                  <h3 className="font-bold text-base text-gray-900 group-hover:text-brand-600 transition-colors line-clamp-1">
                    {landmark.name}
                  </h3>
                  <div className="flex items-center gap-1 text-[11px] text-gray-500">
                    <Clock className="w-3 h-3 text-brand-600" />
                    <span>{landmark.timing}</span>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                    {landmark.description}
                  </p>
                </div>
              </div>

              <div className="p-4 pt-0">
                <button
                  onClick={() => onOpenBooking({ tripType: 'Pune Darshan', destination: `Pune Darshan - ${landmark.name}` })}
                  className="w-full py-2 bg-gray-100 hover:bg-brand-500 hover:text-brand-dark text-gray-800 font-bold text-xs rounded-lg transition-colors"
                >
                  Include in Tour
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
