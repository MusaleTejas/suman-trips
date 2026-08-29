import React from 'react';
import { CheckCircle2, MessageCircle, Calendar, Users, Briefcase, Wind, ShieldCheck, Fuel } from 'lucide-react';
import { VEHICLES, BUSINESS_INFO } from '../data/tripsData';
import { createVehicleWhatsAppMessage } from '../utils/whatsapp';
import TrustBadges from '../components/TrustBadges';

export default function Fleet({ onOpenBooking }) {
  return (
    <div className="space-y-16 py-8 sm:py-12">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3.5 py-1.5 rounded-full border border-brand-200">
          Our Maintained Fleet
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-gray-950 mt-3 tracking-tight">
          Clean, Air-Conditioned & Sanitized Cabs
        </h1>
        <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto mt-3">
          Choose from comfortable sedans and multi-utility vehicles inspected regularly for safety, mechanical reliability, and pristine interiors.
        </p>
      </section>

      {/* Fleet Showcase Detailed Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {VEHICLES.map((vehicle, idx) => (
          <div
            key={vehicle.id}
            className="bg-white rounded-3xl overflow-hidden border-2 border-gray-200 hover:border-brand-400 shadow-md hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Image Column */}
            <div className="lg:col-span-5 relative bg-gray-100 min-h-[260px] lg:min-h-full">
              <img
                src={vehicle.image}
                alt={vehicle.name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute top-4 left-4 bg-brand-500 text-brand-dark font-extrabold text-xs px-3.5 py-1.5 rounded-full shadow">
                {vehicle.seating}
              </div>
              <div className="absolute bottom-4 left-4 right-4 bg-black/75 backdrop-blur-sm text-white px-3.5 py-2 rounded-xl text-xs">
                <span className="text-brand-400 font-bold">Category:</span> {vehicle.type}
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-950">{vehicle.name}</h2>
                    <p className="text-xs sm:text-sm text-brand-700 font-semibold">{vehicle.rateIndicator}</p>
                  </div>
                  <span className="text-xs bg-green-50 text-green-700 font-bold px-3 py-1 rounded-full border border-green-200 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> 100% Sanitized
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {vehicle.shortDesc}
                </p>

                {/* Specs Box */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-amber-50/50 p-4 rounded-2xl border border-amber-100 text-xs">
                  <div>
                    <span className="text-gray-500 block">Capacity</span>
                    <strong className="text-gray-900">{vehicle.capacity}</strong>
                  </div>
                  <div>
                    <span className="text-gray-500 block">Luggage</span>
                    <strong className="text-gray-900">{vehicle.luggage}</strong>
                  </div>
                  <div>
                    <span className="text-gray-500 block">Climate</span>
                    <strong className="text-gray-900">{vehicle.ac.split('/')[0]}</strong>
                  </div>
                  <div>
                    <span className="text-gray-500 block">Fuel Type</span>
                    <strong className="text-gray-900">{vehicle.fuelType}</strong>
                  </div>
                </div>

                {/* Best Suited For */}
                <div className="text-xs text-gray-700 bg-gray-50 p-3 rounded-xl">
                  <strong className="text-gray-900">Ideal For:</strong> {vehicle.bestFor}
                </div>

                {/* Features List */}
                <div>
                  <span className="text-xs font-bold text-gray-900 block mb-2">Key Vehicle Amenities:</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-600">
                    {vehicle.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onOpenBooking({ vehiclePreference: vehicle.name })}
                  className="flex-1 min-w-[160px] py-3.5 px-6 bg-brand-500 hover:bg-brand-600 text-brand-dark font-extrabold text-sm rounded-xl transition-all shadow-md text-center"
                >
                  Book {vehicle.name}
                </button>

                <a
                  href={createVehicleWhatsAppMessage(vehicle.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 bg-green-50 hover:bg-green-100 text-green-700 font-bold text-sm rounded-xl border border-green-200 transition-colors flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 fill-green-600" />
                  <span>WhatsApp Quote</span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Trust Stats */}
      <TrustBadges />

    </div>
  );
}
