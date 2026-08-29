import React from 'react';
import { Phone, MessageCircle, Mail, MapPin, Instagram, Clock, ShieldCheck, User, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/tripsData';
import { createWhatsAppUrl } from '../utils/whatsapp';
import QuickBookingForm from '../components/QuickBookingForm';

export default function Contact() {
  return (
    <div className="space-y-16 py-8 sm:py-12">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3.5 py-1.5 rounded-full border border-brand-200">
          Get in Touch
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-gray-950 mt-3 tracking-tight">
          Contact Suman Trips & Book Your Journey
        </h1>
        <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto mt-3">
          Have questions or ready to book? Reach out directly to Vivek Katare via Phone, WhatsApp, or the booking inquiry form below.
        </p>
      </section>

      {/* Main Content Grid: Info & Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Contact Cards & Info */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Action CTA Cards */}
            <div className="space-y-3">
              
              {/* Call Direct */}
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="p-5 bg-white rounded-2xl border-2 border-gray-100 hover:border-brand-500 shadow-sm hover:shadow-md transition-all flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center shrink-0 group-hover:bg-brand-500 group-hover:text-brand-dark transition-colors">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs text-gray-500 font-semibold block">Direct Phone Booking</span>
                  <strong className="text-base sm:text-lg text-gray-900">{BUSINESS_INFO.phoneFormatted}</strong>
                  <span className="text-[11px] text-green-600 font-bold block mt-0.5">● Available 24/7</span>
                </div>
              </a>

              {/* WhatsApp Direct */}
              <a
                href={createWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 bg-white rounded-2xl border-2 border-gray-100 hover:border-green-500 shadow-sm hover:shadow-md transition-all flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center shrink-0 group-hover:bg-green-500 group-hover:text-white transition-colors">
                  <MessageCircle className="w-6 h-6 fill-current" />
                </div>
                <div>
                  <span className="text-xs text-gray-500 font-semibold block">Instant WhatsApp Chat</span>
                  <strong className="text-base sm:text-lg text-gray-900">{BUSINESS_INFO.phoneFormatted}</strong>
                  <span className="text-[11px] text-brand-600 font-bold block mt-0.5">Instant Quote & Confirmation</span>
                </div>
              </a>

              {/* Email Direct */}
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="p-5 bg-white rounded-2xl border-2 border-gray-100 hover:border-brand-500 shadow-sm hover:shadow-md transition-all flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-gray-100 text-gray-700 flex items-center justify-center shrink-0 group-hover:bg-brand-500 group-hover:text-brand-dark transition-colors">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs text-gray-500 font-semibold block">Official Inquiries & Corporate</span>
                  <strong className="text-sm sm:text-base text-gray-900 break-all">{BUSINESS_INFO.email}</strong>
                  <span className="text-[11px] text-gray-500 font-medium block mt-0.5">GST Invoices on Request</span>
                </div>
              </a>

            </div>

            {/* Business Information Card */}
            <div className="bg-gradient-to-br from-amber-50 to-white rounded-2xl p-6 border border-amber-200 space-y-4">
              <h3 className="font-extrabold text-base text-gray-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-brand-600" />
                Official Business Credentials
              </h3>

              <div className="space-y-2.5 text-xs sm:text-sm text-gray-700">
                <div><strong>Business Name:</strong> SUMAN TRIPS (Suman Tours and Travels)</div>
                <div><strong>Proprietor:</strong> Vivek Parshuram Katare</div>
                <div><strong>Office Address:</strong> Kalubai Nagar, Wagholi, Pune, Maharashtra 412207</div>
                <div><strong>Service Area:</strong> Local Pune, PCMC, Pune Airport & All Maharashtra Outstation Routes</div>
                <div><strong>Instagram:</strong> <a href={BUSINESS_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-brand-700 font-bold underline">@suman_trips_7004</a></div>
              </div>
            </div>

            {/* Google Maps Location Preview Frame */}
            <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-md">
              <div className="p-3.5 bg-gray-50 border-b border-gray-100 flex items-center justify-between text-xs font-bold text-gray-800">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-brand-600 shrink-0" />
                  <span>Wagholi, Pune Office & Hub</span>
                </span>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-brand-700 hover:text-brand-800 font-extrabold underline flex items-center gap-1"
                >
                  Open in Google Maps ➔
                </a>
              </div>
              <div className="h-56 w-full bg-gray-100 relative">
                <iframe
                  title="Suman Tours and Travels Wagholi Pune Location"
                  src={BUSINESS_INFO.googleMapsEmbedUrl}
                  className="w-full h-full border-0"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
              <div className="p-3 bg-amber-50/70 border-t border-amber-200/80 flex items-center justify-between text-xs text-gray-700">
                <span className="text-[11px] text-gray-600">
                  📍 <strong>Kalubai Nagar, Wagholi, Pune</strong>
                </span>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 bg-brand-500 hover:bg-brand-600 text-brand-dark font-bold text-[11px] rounded-lg shadow-sm transition-all"
                >
                  Get Directions
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Complete Inquiry & Booking Engine */}
          <div className="lg:col-span-7">
            <QuickBookingForm />
          </div>

        </div>
      </section>

    </div>
  );
}
