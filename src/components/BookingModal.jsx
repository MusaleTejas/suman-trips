import React from 'react';
import { X, Sparkles } from 'lucide-react';
import QuickBookingForm from './QuickBookingForm';

export default function BookingModal({ isOpen, onClose, initialData = {} }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="min-h-screen px-4 py-8 flex items-center justify-center relative">
        <div 
          className="relative bg-white rounded-3xl max-w-2xl w-full p-2 sm:p-4 shadow-2xl z-10 border border-gray-100 animate-scale-up"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors"
            aria-label="Close booking modal"
          >
            <X className="w-5 h-5" />
          </button>

          <QuickBookingForm 
            initialData={initialData} 
            onSubmitted={() => {}} 
          />
        </div>
      </div>
    </div>
  );
}
