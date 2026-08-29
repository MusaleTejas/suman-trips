import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, MessageCircle, Menu, X, Calendar, MapPin, ChevronRight, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/tripsData';
import { createWhatsAppUrl } from '../utils/whatsapp';

export default function Navbar({ onOpenBooking }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Destinations', path: '/destinations' },
    { name: 'Pune Darshan', path: '/pune-darshan' },
    { name: 'Our Fleet', path: '/fleet' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Instagram', path: '/instagram' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      {/* Top Notification / Quick Contact Bar */}
      <div className="bg-brand-dark text-gray-200 text-xs py-2 px-4 border-b border-gray-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center space-x-4">
            <span className="flex items-center text-brand-300 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 mr-1 text-brand-400" />
              Trusted Pune Cab & Tour Operator
            </span>
            <span className="hidden md:inline-block text-gray-400">|</span>
            <span className="hidden md:flex items-center text-gray-300">
              <MapPin className="w-3.5 h-3.5 mr-1 text-brand-400" />
              {BUSINESS_INFO.location}
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <a 
              href={`tel:${BUSINESS_INFO.phone}`} 
              className="flex items-center hover:text-brand-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 mr-1.5 text-brand-400" />
              <span className="font-semibold text-white">{BUSINESS_INFO.phoneFormatted}</span>
            </a>
            <span className="text-gray-600">|</span>
            <a 
              href={createWhatsAppUrl()} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center hover:text-green-400 text-gray-300 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 mr-1.5 text-green-400" />
              <span>WhatsApp 24/7</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <header className={`sticky top-0 z-40 transition-all duration-300 bg-white ${
        isScrolled ? 'shadow-md py-2.5' : 'shadow-sm py-3.5'
      } border-b border-gray-100`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl bg-white p-1 flex items-center justify-center shadow-md border border-amber-200 group-hover:scale-105 transition-transform overflow-hidden">
              <img 
                src={BUSINESS_INFO.logo} 
                alt="SUMAN TRIPS Logo" 
                className="w-full h-full object-contain"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = '<span class="text-brand-dark font-extrabold text-xl tracking-tighter">ST</span>';
                }}
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-brand-dark">
                  SUMAN <span className="text-brand-500">TRIPS</span>
                </span>
              </div>
              <p className="text-[10px] sm:text-xs text-gray-500 font-medium tracking-wide uppercase">
                {BUSINESS_INFO.tagline}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-150 ${
                    isActive
                      ? 'text-brand-dark bg-brand-100/80 font-bold'
                      : 'text-gray-700 hover:text-brand-dark hover:bg-gray-50'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center space-x-3">
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold text-gray-800 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors border border-gray-200"
            >
              <Phone className="w-4 h-4 text-brand-600" />
              <span>Call Us</span>
            </a>

            <button
              onClick={() => onOpenBooking()}
              className="flex items-center gap-1.5 px-5 py-2 text-sm font-bold text-brand-dark bg-gradient-to-r from-brand-400 via-brand-500 to-brand-400 hover:from-brand-500 hover:to-brand-600 rounded-lg shadow-sm hover:shadow-brand transition-all duration-200 active:scale-95"
            >
              <Calendar className="w-4 h-4 text-brand-950" />
              <span>Book Now</span>
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => onOpenBooking()}
              className="sm:hidden px-3 py-1.5 text-xs font-bold text-brand-dark bg-brand-500 rounded-md shadow-sm"
            >
              Book
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-700 hover:text-gray-900 hover:bg-gray-100 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Overlay */}
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity" 
            onClick={() => setMobileMenuOpen(false)} 
          />
          
          {/* Drawer content */}
          <div className="fixed right-0 top-0 bottom-0 w-4/5 max-w-sm bg-white shadow-2xl z-50 flex flex-col p-6 overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-white p-0.5 border border-amber-200 flex items-center justify-center overflow-hidden shrink-0 shadow-sm">
                  <img 
                    src={BUSINESS_INFO.logo} 
                    alt="SUMAN TRIPS" 
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.style.display = 'none';
                      e.target.parentElement.innerHTML = '<span class="font-bold text-brand-dark text-xs">ST</span>';
                    }}
                  />
                </div>
                <div>
                  <span className="font-bold text-base text-gray-900">SUMAN TRIPS</span>
                  <p className="text-[10px] text-gray-500">Making Your Journey Memorable</p>
                </div>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation links */}
            <div className="py-4 space-y-1">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-base font-semibold transition-colors ${
                      isActive
                        ? 'text-brand-dark bg-brand-100 font-bold'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <span>{link.name}</span>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </Link>
                );
              })}
            </div>

            {/* Quick Actions inside mobile drawer */}
            <div className="mt-auto pt-4 border-t border-gray-100 space-y-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3 px-4 bg-brand-500 hover:bg-brand-600 text-brand-dark font-bold rounded-xl shadow-md flex items-center justify-center gap-2"
              >
                <Calendar className="w-5 h-5" />
                Book Your Trip
              </button>

              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="w-full py-2.5 px-4 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold rounded-xl flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-brand-600" />
                Call {BUSINESS_INFO.phoneFormatted}
              </a>

              <a
                href={createWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 bg-green-50 text-green-700 hover:bg-green-100 font-semibold rounded-xl flex items-center justify-center gap-2 border border-green-200"
              >
                <MessageCircle className="w-4 h-4 text-green-600" />
                Chat on WhatsApp
              </a>

              <p className="text-center text-xs text-gray-500 pt-2">
                Owner: {BUSINESS_INFO.owner} | {BUSINESS_INFO.location}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
