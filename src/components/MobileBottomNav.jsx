import React from 'react';
import { Phone, MessageCircle, Calendar } from 'lucide-react';
import { BUSINESS_INFO } from '../data/tripsData';
import { createWhatsAppUrl } from '../utils/whatsapp';

export default function MobileBottomNav({ onOpenBooking }) {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-2xl px-3 py-2">
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        
        {/* Call Now */}
        <a
          href={`tel:${BUSINESS_INFO.phone}`}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 transition-colors active:scale-95"
        >
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm text-brand-600 mb-1">
            <Phone className="w-4 h-4" />
          </div>
          <span className="text-[11px] font-bold tracking-tight text-gray-900">Call Now</span>
        </a>

        {/* WhatsApp Us */}
        <a
          href={createWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-green-500 hover:bg-green-600 text-white transition-colors active:scale-95 shadow-md shadow-green-500/20"
        >
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm text-green-600 mb-1">
            <MessageCircle className="w-4 h-4 fill-green-600 text-green-600" />
          </div>
          <span className="text-[11px] font-bold tracking-tight text-white">WhatsApp</span>
        </a>

        {/* Book Now */}
        <button
          onClick={() => onOpenBooking()}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-brand-500 hover:bg-brand-600 text-brand-dark transition-colors active:scale-95 shadow-md shadow-brand-500/25"
        >
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm text-brand-700 mb-1">
            <Calendar className="w-4 h-4" />
          </div>
          <span className="text-[11px] font-bold tracking-tight text-brand-950">Book Trip</span>
        </button>

      </div>
    </div>
  );
}
