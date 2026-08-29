import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, MessageCircle, Calendar, MapPin, ShieldCheck, Star, Users, 
  ArrowRight, Sparkles, ChevronRight, CheckCircle2, Award, Clock,
  Car, Compass, Plane, Heart, Landmark, Plus, Minus, Instagram
} from 'lucide-react';
import { 
  BUSINESS_INFO, SERVICES, DESTINATIONS, 
  VEHICLES, WHY_CHOOSE_US, TESTIMONIALS, FAQS, INSTAGRAM_POSTS, PUNE_DARSHAN_LANDMARKS 
} from '../data/tripsData';
import { 
  createWhatsAppUrl, createDestinationWhatsAppMessage, 
  createVehicleWhatsAppMessage, createPuneDarshanWhatsAppMessage 
} from '../utils/whatsapp';
import QuickBookingForm from '../components/QuickBookingForm';
import TrustBadges from '../components/TrustBadges';
import InstagramEmbedFrame from '../components/InstagramEmbedFrame';

export default function Home({ onOpenBooking }) {
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="space-y-16 sm:space-y-24">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-white pt-6 sm:pt-10 pb-12 sm:pb-20">
        {/* Background Scenic Road & Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1506015391300-4802dc74de2e?auto=format&fit=crop&w=1920&q=80"
            alt="Scenic Maharashtra Western Ghats road with white car"
            className="w-full h-full object-cover object-center opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/70"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-amber-50/40 via-transparent to-white"></div>
        </div>

        {/* Background Subtle Patterns */}
        <div className="absolute inset-0 bg-hero-pattern opacity-40 pointer-events-none z-0"></div>
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-brand-200/30 blur-3xl pointer-events-none z-0"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Hero Copy & Brand Message */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              {/* Trust Tag */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-300/80 text-brand-900 text-xs sm:text-sm font-bold shadow-sm">
                <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
                <span>Pune's Top Rated Cab & Tour Partner</span>
                <span className="text-gray-400">|</span>
                <span className="flex items-center text-amber-700 font-semibold">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500 mr-1" />
                  4.9/5 Rating
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-gray-950 tracking-tight leading-[1.15]">
                Explore Pune & Beyond with <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-brand-500 to-yellow-500">Suman Trips</span>
              </h1>

              {/* Subheading */}
              <p className="text-base sm:text-xl text-gray-700 font-medium max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Comfortable, Safe & Memorable Journeys for Every Destination. Pune Darshan, Western Ghats, Outstation Cabs & Airport Transfers with Verified Drivers.
              </p>

              {/* CTA Action Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
                <button
                  onClick={() => onOpenBooking({ tripType: 'Pune Darshan' })}
                  className="px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl bg-brand-500 hover:bg-brand-600 text-brand-dark font-extrabold text-sm sm:text-base shadow-lg shadow-brand-500/25 hover:shadow-brand transition-all duration-200 active:scale-95 flex items-center gap-2"
                >
                  <Calendar className="w-5 h-5 text-brand-950" />
                  <span>Book Your Trip</span>
                </button>

                <a
                  href={createWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 sm:px-6 py-3.5 sm:py-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm sm:text-base shadow-md hover:shadow-green-500/25 transition-all duration-200 active:scale-95 flex items-center gap-2"
                >
                  <MessageCircle className="w-5 h-5 fill-white text-white" />
                  <span>WhatsApp Us</span>
                </a>

                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="px-5 sm:px-6 py-3.5 sm:py-4 rounded-xl bg-white hover:bg-gray-50 text-gray-800 font-bold text-sm sm:text-base border-2 border-gray-200 shadow-sm transition-all duration-200 flex items-center gap-2"
                >
                  <Phone className="w-5 h-5 text-brand-600" />
                  <span>Call Now</span>
                </a>
              </div>

              {/* Key Bullet Points */}
              <div className="pt-4 grid grid-cols-3 gap-2 border-t border-gray-200/80 text-xs sm:text-sm font-semibold text-gray-700">
                <div className="flex items-center gap-1.5 justify-center lg:justify-start">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                  <span>Swift, Ertiga & Innova</span>
                </div>
                <div className="flex items-center gap-1.5 justify-center lg:justify-start">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                  <span>24/7 Pune Availability</span>
                </div>
                <div className="flex items-center gap-1.5 justify-center lg:justify-start">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                  <span>Zero Hidden Fees</span>
                </div>
              </div>

            </div>

            {/* Right Column: Hero Quick Booking Form Card */}
            <div className="lg:col-span-5">
              <div className="relative">
                {/* Decorative Badge */}
                <div className="absolute -top-3 -right-3 z-10 hidden sm:flex items-center gap-1 bg-brand-dark text-white px-3 py-1 rounded-full text-xs font-bold shadow-md border border-brand-400">
                  <Sparkles className="w-3.5 h-3.5 text-brand-400" />
                  <span>Instant Confirmation</span>
                </div>
                <QuickBookingForm />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 2. TRUST STATS STRIP */}
      <TrustBadges />

      {/* 3. SERVICES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3 py-1 rounded-full border border-brand-200">
            Our Travel Solutions
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-950 mt-2">
            Complete Cab & Tour Services for Every Journey
          </h2>
          <p className="text-sm sm:text-base text-gray-600 mt-2">
            Whether it is local Pune city commuting, wedding guest logistics, or memorable outstation holidays, we have the ideal vehicle and chauffeur for you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.slice(0, 6).map((service) => (
            <div 
              key={service.id}
              className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:border-brand-400"
            >
              <div>
                <div className="relative h-44 rounded-xl overflow-hidden mb-5 bg-gray-100">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-brand-500 text-brand-dark font-bold text-xs px-2.5 py-1 rounded-md shadow-sm">
                    {service.title}
                  </div>
                </div>

                <h3 className="text-lg font-bold text-gray-900 group-hover:text-brand-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
                  {service.shortDesc}
                </p>

                <ul className="mt-4 space-y-1.5 text-xs text-gray-700">
                  {service.highlights.slice(0, 2).map((hl, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 mt-5 border-t border-gray-100 flex items-center gap-2">
                <button
                  onClick={() => onOpenBooking({ tripType: service.title })}
                  className="flex-1 py-2 px-3 bg-brand-500 hover:bg-brand-600 text-brand-dark font-bold text-xs rounded-lg transition-colors shadow-sm text-center"
                >
                  Enquire Now
                </button>
                <a
                  href={createWhatsAppUrl(`Hello Suman Trips! I want to enquire about *${service.title}*. Please share pricing and details.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-green-50 hover:bg-green-100 text-green-700 rounded-lg border border-green-200 transition-colors"
                  title="WhatsApp Inquiry"
                >
                  <MessageCircle className="w-4 h-4 fill-green-600 text-green-600" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-900 hover:bg-black text-white font-bold text-sm shadow-md transition-all group"
          >
            <span>View All 10+ Travel Services</span>
            <ArrowRight className="w-4 h-4 text-brand-400 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* 4. POPULAR DESTINATIONS SHOWCASE */}
      <section className="bg-amber-50/40 py-16 border-y border-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-100 px-3 py-1 rounded-full">
                Popular Roadtrips & Getaways
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-950 mt-2">
                Trending Destinations from Pune
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Scenic Ghats, Hill Stations, Coastal Beaches & Weekend Escapes.
              </p>
            </div>
            <Link
              to="/destinations"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 hover:text-brand-900"
            >
              Explore all destinations <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DESTINATIONS.slice(0, 4).map((dest) => (
              <div
                key={dest.id}
                className="bg-white rounded-2xl overflow-hidden border border-gray-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                  <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 text-[11px] font-bold px-2.5 py-1 rounded-full shadow">
                    {dest.category}
                  </span>
                  <div className="absolute bottom-3 left-3 text-white">
                    <h3 className="font-bold text-base sm:text-lg">{dest.name}</h3>
                    <p className="text-xs text-amber-300 font-medium">{dest.distance}</p>
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <p className="text-xs text-gray-600 line-clamp-2">
                    {dest.description}
                  </p>

                  <div className="pt-2 border-t border-gray-100 flex items-center gap-2">
                    <button
                      onClick={() => onOpenBooking({ destination: dest.name, tripType: 'Outstation Trip' })}
                      className="flex-1 py-2 px-3 bg-brand-500 hover:bg-brand-600 text-brand-dark font-bold text-xs rounded-lg transition-colors"
                    >
                      Enquire Now
                    </button>
                    <a
                      href={createDestinationWhatsAppMessage(dest.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-green-50 hover:bg-green-100 text-green-700 rounded-lg border border-green-200"
                      title="WhatsApp Inquiry"
                    >
                      <MessageCircle className="w-4 h-4 fill-green-600 text-green-600" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. PUNE DARSHAN SPECIAL HIGHLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-gray-900 via-brand-dark to-gray-900 rounded-3xl p-6 sm:p-10 text-white relative overflow-hidden shadow-2xl border-2 border-brand-500/40">
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 border border-brand-500/30 text-xs font-bold">
                <Landmark className="w-3.5 h-3.5 text-brand-400" />
                <span>Special 1-Day Heritage Tour</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                Pune Darshan: Discover the Soul of Pune City
              </h2>

              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                Experience Shaniwar Wada, Dagdusheth Ganpati, Aga Khan Palace, Sinhagad Fort, Parvati Hill, and 10+ iconic landmarks with doorstep pickup, expert drivers, and zero parking hassle.
              </p>

              {/* Landmark quick badges */}
              <div className="flex flex-wrap gap-2 pt-2">
                {["Shaniwar Wada", "Dagdusheth Ganpati", "Aga Khan Palace", "Sinhagad Fort", "Kelkar Museum", "Khadakwasla Dam"].map((site, i) => (
                  <span key={i} className="text-xs bg-white/10 px-2.5 py-1 rounded-md text-gray-200 border border-white/10">
                    ✓ {site}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-4">
                <button
                  onClick={() => onOpenBooking({ tripType: 'Pune Darshan', destination: 'Pune Darshan (Full Day Tour)' })}
                  className="px-6 py-3.5 rounded-xl bg-brand-500 hover:bg-brand-400 text-brand-dark font-extrabold text-sm shadow-lg shadow-brand-500/30 transition-all flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Pune Darshan Now</span>
                </button>

                <Link
                  to="/pune-darshan"
                  className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition-all flex items-center gap-1.5"
                >
                  <span>View All 14 Landmarks</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              {PUNE_DARSHAN_LANDMARKS.slice(0, 4).map((landmark) => (
                <div key={landmark.id} className="relative rounded-xl overflow-hidden group h-32 sm:h-36">
                  <img
                    src={landmark.image}
                    alt={landmark.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                  <div className="absolute bottom-2 left-2 right-2 text-white">
                    <p className="text-xs font-bold line-clamp-1">{landmark.name}</p>
                    <p className="text-[10px] text-brand-300">{landmark.category}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* 6. OUR FLEET SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3 py-1 rounded-full border border-brand-200">
            Verified Vehicles
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-950 mt-2">
            Our Premium & Sanitized Fleet
          </h2>
          <p className="text-sm sm:text-base text-gray-600 mt-2">
            Choose from well-maintained, air-conditioned sedans and MUVs tailored for comfort, luggage space, and ghat road stability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {VEHICLES.map((v) => (
            <div
              key={v.id}
              className="bg-white rounded-2xl overflow-hidden border-2 border-gray-100 hover:border-brand-500 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-52 bg-gray-100 overflow-hidden">
                  <img
                    src={v.image}
                    alt={v.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-brand-500 text-brand-dark font-extrabold text-xs px-3 py-1 rounded-full shadow">
                    {v.seating}
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 bg-black/60 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg text-xs font-medium">
                    {v.rateIndicator}
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{v.name}</h3>
                    <p className="text-xs text-brand-700 font-semibold">{v.type}</p>
                  </div>

                  <p className="text-xs text-gray-600 leading-relaxed">
                    {v.shortDesc}
                  </p>

                  {/* Vehicle Specs Grid */}
                  <div className="grid grid-cols-2 gap-2 bg-gray-50 p-3 rounded-xl text-xs text-gray-700">
                    <div><strong>Capacity:</strong> {v.capacity}</div>
                    <div><strong>Luggage:</strong> {v.luggage}</div>
                    <div className="col-span-2"><strong>AC:</strong> {v.ac}</div>
                  </div>

                  {/* Feature Checkmarks */}
                  <ul className="space-y-1 text-xs text-gray-600">
                    {v.features.slice(0, 3).map((f, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center gap-2">
                <button
                  onClick={() => onOpenBooking({ vehiclePreference: v.name })}
                  className="flex-1 py-3 px-4 bg-brand-500 hover:bg-brand-600 text-brand-dark font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md text-center"
                >
                  Book {v.name}
                </button>
                <a
                  href={createVehicleWhatsAppMessage(v.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-green-50 hover:bg-green-100 text-green-700 rounded-xl border border-green-200"
                  title="WhatsApp Vehicle Inquiry"
                >
                  <MessageCircle className="w-4 h-4 fill-green-600 text-green-600" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. WHY CHOOSE SUMAN TRIPS */}
      <section className="bg-amber-50/30 py-16 border-y border-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-100 px-3 py-1 rounded-full">
              The Suman Trips Standard
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-950 mt-2">
              Why Travelers Prefer Suman Trips
            </h2>
            <p className="text-sm sm:text-base text-gray-600 mt-2">
              We make every journey safe, comfortable, predictable, and joyous across Pune and Maharashtra.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_US.map((item, idx) => (
              <div 
                key={idx}
                className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md transition-all hover:border-brand-400 group"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center mb-4 group-hover:bg-brand-500 group-hover:text-brand-dark transition-colors font-bold">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-gray-900 group-hover:text-brand-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-1.5 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 8. CUSTOMER TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3 py-1 rounded-full border border-brand-200">
              Real Reviews
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-950 mt-2">
              What Our Travelers Say
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Genuine feedback from families, couples, and tourists who traveled with Suman Trips.
            </p>
          </div>
          <Link
            to="/reviews"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 hover:text-brand-900"
          >
            View all reviews & share experience <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.slice(0, 3).map((t) => (
            <div 
              key={t.id}
              className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-sm flex flex-col justify-between hover:shadow-lg transition-shadow"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] text-gray-400">{t.date}</span>
                </div>

                <p className="text-xs sm:text-sm text-gray-700 italic leading-relaxed mb-4">
                  "{t.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border border-amber-300"
                  loading="lazy"
                />
                <div>
                  <h4 className="font-bold text-sm text-gray-900">{t.name}</h4>
                  <p className="text-[11px] text-brand-600 font-medium">{t.tripType}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. FOLLOW OUR JOURNEY - INSTAGRAM SECTION */}
      <section className="bg-gradient-to-br from-gray-900 via-black to-gray-900 py-16 text-white border-y-4 border-brand-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/30 text-xs font-bold mb-3">
              <Instagram className="w-3.5 h-3.5" />
              <span>@suman_trips_7004</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Follow Our Journey on Instagram
            </h2>
            <p className="text-sm text-gray-400 mt-2">
              Catch scenic captures, roadside stories, ghat viewpoints, and traveler moments across Maharashtra.
            </p>
          </div>

          {/* Grid of Posts & Small Live Iframe */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
            
            {/* 4 Photo Cards */}
            <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-4">
              {INSTAGRAM_POSTS.map((post) => (
                <a
                  key={post.id}
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative rounded-2xl overflow-hidden aspect-square bg-gray-800 border border-gray-800"
                >
                  <img
                    src={post.image}
                    alt="Suman Trips Instagram post"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
                    <p className="text-[11px] text-gray-200 line-clamp-2">{post.caption}</p>
                    <div className="flex items-center gap-3 text-[10px] text-pink-300 font-bold mt-1">
                      <span>❤️ {post.likes}</span>
                      <span>💬 {post.comments}</span>
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Small Live Embedded Instagram Frame */}
            <div className="lg:col-span-5 flex justify-center">
              <InstagramEmbedFrame />
            </div>

          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/instagram"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-gray-900 hover:bg-gray-100 font-bold text-sm rounded-xl shadow-lg transition-all"
            >
              <Instagram className="w-5 h-5 text-pink-600" />
              <span>Explore Instagram Page</span>
            </Link>

            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:opacity-95 text-white font-bold text-sm rounded-xl shadow-lg transition-all"
            >
              <Instagram className="w-5 h-5" />
              <span>Follow @suman_trips_7004</span>
            </a>
          </div>

        </div>
      </section>

      {/* 10. FAQ SECTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3 py-1 rounded-full border border-brand-200">
            Common Inquiries
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-950 mt-2">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Everything you need to know about booking cabs and tours with Suman Trips.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div 
                key={idx}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm transition-colors"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-gray-900 hover:text-brand-600"
                >
                  <span>{faq.q}</span>
                  <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 shrink-0">
                    {isOpen ? <Minus className="w-4 h-4 text-brand-600" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-gray-600 border-t border-gray-100 pt-3 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 11. FINAL HIGH CONVERSION BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-amber-400 via-brand-500 to-yellow-400 rounded-3xl p-8 sm:p-12 text-center shadow-xl relative overflow-hidden">
          <div className="max-w-3xl mx-auto space-y-4 relative z-10">
            <span className="text-xs font-black uppercase tracking-widest text-brand-950 bg-white/40 px-3 py-1 rounded-full">
              SUMAN TRIPS • PUNE
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-brand-dark tracking-tight">
              Ready for Your Next Memorable Journey?
            </h2>
            <p className="text-base sm:text-lg text-brand-950 font-medium max-w-xl mx-auto">
              Call or WhatsApp Vivek Katare right now to get an instant quote and secure your preferred vehicle.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button
                onClick={() => onOpenBooking()}
                className="px-8 py-4 bg-brand-dark hover:bg-black text-white font-extrabold text-sm sm:text-base rounded-xl shadow-xl transition-all active:scale-95"
              >
                Book Your Trip Now
              </button>

              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="px-7 py-4 bg-white hover:bg-gray-100 text-gray-900 font-extrabold text-sm sm:text-base rounded-xl shadow-md transition-all flex items-center gap-2"
              >
                <Phone className="w-5 h-5 text-brand-600" />
                <span>Call {BUSINESS_INFO.phoneFormatted}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
