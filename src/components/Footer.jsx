import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Linkedin, MessageCircle, ShieldCheck, Heart, ArrowUp, Clock, Code } from 'lucide-react';
import { BUSINESS_INFO, SERVICES, DESTINATIONS } from '../data/tripsData';
import { createWhatsAppUrl } from '../utils/whatsapp';

export default function Footer({ onOpenBooking }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-dark text-gray-300 pt-16 pb-24 md:pb-12 border-t-4 border-brand-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-gray-800">
          
          {/* Col 1: Brand & Owner Profile */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white p-1 flex items-center justify-center shadow-md overflow-hidden shrink-0">
                <img 
                  src={BUSINESS_INFO.logo} 
                  alt="SUMAN TRIPS" 
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = '<span class="font-black text-brand-dark text-xl">ST</span>';
                  }}
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white tracking-tight">SUMAN TRIPS</h3>
                <p className="text-xs text-brand-400 font-medium">{BUSINESS_INFO.tagline}</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Pune's trusted travel and cab partner for comfortable, safe, and memorable journeys. Specializing in Pune Darshan, Western Ghats tours, airport transfers, and outstation family trips.
            </p>

            <div className="pt-2">
              <div className="p-3.5 bg-gray-900/90 rounded-xl border border-gray-800 space-y-1.5">
                <div className="text-xs text-gray-400">Founder & Operator</div>
                <div className="text-sm font-semibold text-white flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-brand-400" />
                  {BUSINESS_INFO.owner}
                </div>
                <div className="text-xs text-brand-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {BUSINESS_INFO.hours}
                </div>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links & Pune Sightseeing */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-500"></span>
              Popular Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/pune-darshan" className="hover:text-brand-400 transition-colors flex items-center gap-1.5">
                  <span className="text-brand-500">›</span> Pune Darshan (14+ Landmarks)
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-brand-400 transition-colors flex items-center gap-1.5">
                  <span className="text-brand-500">›</span> Airport Pickup & Drop (Pune/Mumbai)
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-brand-400 transition-colors flex items-center gap-1.5">
                  <span className="text-brand-500">›</span> Outstation Cabs Maharashtra
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-brand-400 transition-colors flex items-center gap-1.5">
                  <span className="text-brand-500">›</span> Family & Group Travel
                </Link>
              </li>
              <li>
                <Link to="/fleet" className="hover:text-brand-400 transition-colors flex items-center gap-1.5">
                  <span className="text-brand-500">›</span> Swift Dzire, Ertiga & Innova Fleet
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-brand-400 transition-colors flex items-center gap-1.5">
                  <span className="text-brand-500">›</span> About Suman Trips
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="hover:text-brand-400 transition-colors flex items-center gap-1.5">
                  <span className="text-brand-500">›</span> Verified Customer Reviews
                </Link>
              </li>
              <li>
                <Link to="/instagram" className="hover:text-brand-400 transition-colors flex items-center gap-1.5">
                  <span className="text-brand-500">›</span> Instagram Feed (@suman_trips_7004)
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Popular Gateways & Destinations */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-500"></span>
              Top Destinations
            </h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <Link to="/destinations" className="hover:text-brand-400 transition-colors">Lonavala & Khandala</Link>
              <Link to="/destinations" className="hover:text-brand-400 transition-colors">Mahabaleshwar</Link>
              <Link to="/destinations" className="hover:text-brand-400 transition-colors">Tamhini Ghat</Link>
              <Link to="/destinations" className="hover:text-brand-400 transition-colors">Malshej Ghat</Link>
              <Link to="/destinations" className="hover:text-brand-400 transition-colors">Mulshi Lake</Link>
              <Link to="/destinations" className="hover:text-brand-400 transition-colors">Alibaug Coastal</Link>
              <Link to="/destinations" className="hover:text-brand-400 transition-colors">Konkan Trail</Link>
              <Link to="/destinations" className="hover:text-brand-400 transition-colors">Goa Roadtrip</Link>
              <Link to="/destinations" className="hover:text-brand-400 transition-colors">Amboli Ghat</Link>
              <Link to="/destinations" className="hover:text-brand-400 transition-colors">Naneghat</Link>
            </div>

            <div className="mt-5 pt-4 border-t border-gray-800">
              <button
                onClick={() => onOpenBooking()}
                className="w-full py-2 px-3 bg-brand-500 hover:bg-brand-400 text-brand-dark text-xs font-bold rounded-lg transition-colors text-center"
              >
                Request Custom Itinerary
              </button>
            </div>
          </div>

          {/* Col 4: Contact Info & Direct Actions */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-500"></span>
              Connect With Us
            </h4>

            <div className="space-y-3 text-sm">
              <a 
                href={`tel:${BUSINESS_INFO.phone}`} 
                className="flex items-start gap-3 hover:text-white transition-colors group"
              >
                <div className="p-2 rounded-lg bg-gray-800 text-brand-400 group-hover:bg-brand-500 group-hover:text-brand-dark transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-gray-400">Direct Call / Booking</div>
                  <div className="font-semibold text-white">{BUSINESS_INFO.phoneFormatted}</div>
                </div>
              </a>

              <a 
                href={createWhatsAppUrl()} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-start gap-3 hover:text-white transition-colors group"
              >
                <div className="p-2 rounded-lg bg-gray-800 text-green-400 group-hover:bg-green-600 group-hover:text-white transition-colors">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-gray-400">WhatsApp 24/7</div>
                  <div className="font-semibold text-white">{BUSINESS_INFO.phoneFormatted}</div>
                </div>
              </a>

              <a 
                href={`mailto:${BUSINESS_INFO.email}`} 
                className="flex items-start gap-3 hover:text-white transition-colors group"
              >
                <div className="p-2 rounded-lg bg-gray-800 text-brand-400 group-hover:bg-brand-500 group-hover:text-brand-dark transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-gray-400">Official Email</div>
                  <div className="font-medium text-gray-200 text-xs break-all">{BUSINESS_INFO.email}</div>
                </div>
              </a>

              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-gray-300 hover:text-white group transition-colors"
              >
                <div className="p-2 rounded-lg bg-gray-800 text-brand-400 group-hover:bg-brand-500 group-hover:text-brand-dark transition-colors shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 flex items-center gap-1">
                    <span>Office & Base Location</span>
                    <span className="text-[10px] text-brand-400 group-hover:underline">➔ View Map</span>
                  </div>
                  <div className="font-medium text-white text-xs leading-relaxed mt-0.5">{BUSINESS_INFO.location}</div>
                </div>
              </a>

              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90 text-white text-xs font-semibold rounded-lg transition-opacity mt-2"
              >
                <Instagram className="w-4 h-4" />
                Follow on Instagram ({BUSINESS_INFO.instagramHandle})
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
          <div className="text-center md:text-left">
            <p>© {new Date().getFullYear()} <strong className="text-white">SUMAN TRIPS</strong>. All Rights Reserved.</p>
            <p className="text-[11px] text-gray-500 mt-0.5">
              Pune Cab Booking & Travel Service • Managed by Vivek Parshuram Katare
            </p>
          </div>

          {/* Developer Credit & Scroll to top */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://www.linkedin.com/in/tejas-musale"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-900/90 border border-gray-800 hover:border-brand-500/60 text-gray-300 hover:text-white transition-all group shadow-sm"
            >
              <Code className="w-3.5 h-3.5 text-brand-400 group-hover:scale-110 transition-transform" />
              <span>Developed by <strong className="text-white group-hover:text-brand-400 transition-colors">Tejas Musale</strong></span>
              <Linkedin className="w-3.5 h-3.5 text-[#0A66C2] ml-0.5" />
            </a>

            <span className="hidden sm:inline-flex items-center gap-1 text-gray-400">
              Crafted with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> for Maharashtra Travelers
            </span>

            <button
              onClick={scrollToTop}
              className="p-2 bg-gray-800 hover:bg-brand-500 hover:text-brand-dark rounded-lg transition-colors text-white"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
