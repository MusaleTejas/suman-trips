import React, { useState } from 'react';
import { MessageCircle, Phone, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/tripsData';
import { createWhatsAppUrl } from '../utils/whatsapp';

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <div className="fixed bottom-20 md:bottom-8 right-4 md:right-6 z-40 flex flex-col items-end gap-3">
      
      {/* Quick Tooltip Bubble (can be dismissed) */}
      {showTooltip && (
        <div className="hidden sm:flex items-center gap-2 bg-white px-3.5 py-2 rounded-2xl shadow-xl border border-gray-100 text-xs font-semibold text-gray-800 animate-bounce">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-ping"></span>
          <span>Chat directly with Vivek Katare</span>
          <button 
            onClick={() => setShowTooltip(false)}
            className="text-gray-400 hover:text-gray-600 ml-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Action Buttons Stack */}
      <div className="flex flex-col gap-2.5">
        
        {/* Floating Call Button (Desktop/Tablet) */}
        <a
          href={`tel:${BUSINESS_INFO.phone}`}
          className="hidden sm:flex w-12 h-12 rounded-full bg-brand-500 hover:bg-brand-600 text-brand-dark items-center justify-center shadow-lg hover:shadow-brand transition-all duration-200 hover:scale-110 active:scale-95 group"
          title={`Call ${BUSINESS_INFO.phoneFormatted}`}
          aria-label="Call Suman Trips"
        >
          <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform" />
        </a>

        {/* Floating WhatsApp Button */}
        <a
          href={createWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center shadow-2xl hover:shadow-green-500/50 transition-all duration-200 hover:scale-110 active:scale-95 group relative"
          title="Chat on WhatsApp"
          aria-label="Chat with Suman Trips on WhatsApp"
        >
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 border-2 border-white rounded-full"></span>
          <MessageCircle className="w-7 h-7 sm:w-8 sm:h-8 fill-white text-white group-hover:scale-110 transition-transform" />
        </a>

      </div>
    </div>
  );
}
