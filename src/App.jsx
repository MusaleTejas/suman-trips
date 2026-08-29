import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MobileBottomNav from './components/MobileBottomNav';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import BookingModal from './components/BookingModal';

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Destinations from './pages/Destinations';
import PuneDarshan from './pages/PuneDarshan';
import Fleet from './pages/Fleet';
import Gallery from './pages/Gallery';
import InstagramPage from './pages/InstagramPage';
import Reviews from './pages/Reviews';
import Contact from './pages/Contact';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingInitialData, setBookingInitialData] = useState({});

  const handleOpenBooking = (initialData = {}) => {
    setBookingInitialData(initialData);
    setBookingModalOpen(true);
  };

  const handleCloseBooking = () => {
    setBookingModalOpen(false);
    setBookingInitialData({});
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 font-sans selection:bg-brand-400 selection:text-brand-950">
      
      {/* Top sticky navigation */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Main Page Routes */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home onOpenBooking={handleOpenBooking} />} />
          <Route path="/about" element={<About onOpenBooking={handleOpenBooking} />} />
          <Route path="/services" element={<Services onOpenBooking={handleOpenBooking} />} />
          <Route path="/destinations" element={<Destinations onOpenBooking={handleOpenBooking} />} />
          <Route path="/pune-darshan" element={<PuneDarshan onOpenBooking={handleOpenBooking} />} />
          <Route path="/fleet" element={<Fleet onOpenBooking={handleOpenBooking} />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/instagram" element={<InstagramPage onOpenBooking={handleOpenBooking} />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/contact" element={<Contact />} />
          {/* Catch-all fallback */}
          <Route path="*" element={<Home onOpenBooking={handleOpenBooking} />} />
        </Routes>
      </main>

      {/* Footer */}
      <Footer onOpenBooking={handleOpenBooking} />

      {/* Sticky Mobile Bottom Action Bar */}
      <MobileBottomNav onOpenBooking={handleOpenBooking} />

      {/* Floating 24/7 WhatsApp Widget */}
      <FloatingWhatsApp />

      {/* Global Interactive Booking Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={handleCloseBooking}
        initialData={bookingInitialData}
      />

    </div>
  );
}
