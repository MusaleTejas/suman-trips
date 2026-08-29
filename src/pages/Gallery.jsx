import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Maximize2, Camera, Instagram, ArrowRight } from 'lucide-react';
import { GALLERY_ITEMS, BUSINESS_INFO } from '../data/tripsData';
import Lightbox from '../components/Lightbox';
import InstagramEmbedFrame from '../components/InstagramEmbedFrame';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categories = ['All', 'Destinations', 'Vehicles', 'Pune Darshan', 'Customer Trips'];

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter(item => item.category === activeCategory);
  }, [activeCategory]);

  const handleOpenLightbox = (index) => {
    setLightboxIndex(index);
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
  };

  const handlePrev = () => {
    setLightboxIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setLightboxIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="space-y-12 py-8 sm:py-12">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3.5 py-1.5 rounded-full border border-brand-200">
          Visual Travel Memories
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-gray-950 mt-3 tracking-tight">
          Suman Trips Photo Gallery
        </h1>
        <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto mt-3">
          Capturing Maharashtra's scenic ghats, heritage landmarks of Pune, pristine fleet vehicles, and happy customer trips.
        </p>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeCategory === cat
                  ? 'bg-brand-500 text-brand-dark shadow-md shadow-brand-500/20'
                  : 'bg-white hover:bg-gray-100 text-gray-700 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => handleOpenLightbox(index)}
              className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer bg-gray-100 aspect-4/3"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 text-white">
                <div className="flex justify-between items-start">
                  <span className="bg-brand-500 text-brand-dark font-extrabold text-[10px] px-2.5 py-1 rounded-md">
                    {item.category}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <Maximize2 className="w-4 h-4 text-white" />
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-sm leading-tight">{item.title}</h4>
                  {item.caption && (
                    <p className="text-[11px] text-gray-300 mt-1 line-clamp-2">{item.caption}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Instagram Community & Live Embed Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-gray-900 via-brand-dark to-black rounded-3xl p-6 sm:p-10 text-white border-2 border-brand-500/40 shadow-2xl">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Left Info Column */}
            <div className="md:col-span-7 space-y-5 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/30 text-xs font-bold">
                <Camera className="w-3.5 h-3.5" />
                <span>Traveler Community • {BUSINESS_INFO.instagramHandle}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black tracking-tight leading-snug">
                Share Your Maharashtra Travel Moments with Us!
              </h3>

              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                Have memorable road photos from your Tamhini Ghat waterfall drive, Lonavala morning, or Pune Darshan trip with Suman Trips? Tag <strong>{BUSINESS_INFO.instagramHandle}</strong> with <strong>#SumanTrips</strong> to get featured on our feed!
              </p>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
                <Link
                  to="/instagram"
                  className="px-5 py-3 bg-brand-500 hover:bg-brand-400 text-brand-dark font-extrabold text-xs sm:text-sm rounded-xl transition-all shadow-md flex items-center gap-2"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Explore Instagram Page</span>
                </Link>

                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm rounded-xl border border-white/20 transition-all flex items-center gap-2"
                >
                  <span>Open on Instagram</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right Column: Embedded Small Live Frame */}
            <div className="md:col-span-5 flex justify-center">
              <InstagramEmbedFrame />
            </div>

          </div>

        </div>
      </section>

      {/* Lightbox Modal */}
      <Lightbox
        items={filteredItems}
        currentIndex={lightboxIndex}
        onClose={handleCloseLightbox}
        onPrev={handlePrev}
        onNext={handleNext}
      />

    </div>
  );
}
