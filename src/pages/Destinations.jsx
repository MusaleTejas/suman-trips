import React, { useState, useMemo } from 'react';
import { Search, MapPin, Clock, Compass, MessageCircle, Calendar, Sparkles, Filter } from 'lucide-react';
import { DESTINATIONS } from '../data/tripsData';
import { createDestinationWhatsAppMessage } from '../utils/whatsapp';

export default function Destinations({ onOpenBooking }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Hill Station', 'Scenic Ghat', 'Beach & Coastal', 'Weekend Getaway', 'Heritage & Trekking'];

  const filteredDestinations = useMemo(() => {
    return DESTINATIONS.filter(dest => {
      const matchesSearch = dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.highlights.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory === 'All' || dest.category.includes(selectedCategory);

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="space-y-12 py-8 sm:py-12">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3.5 py-1.5 rounded-full border border-brand-200">
          Popular Maharashtra Gateways
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-gray-950 mt-3 tracking-tight">
          Explore Popular Destinations from Pune
        </h1>
        <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto mt-3">
          Discover misty Western Ghats passes, tranquil beaches, strawberry hill stations, and heritage forts with Suman Trips cabs.
        </p>
      </section>

      {/* Search & Filter Controls */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-4 sm:p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
          
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search destination, waterfalls, beaches..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-gray-300 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-400/20"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-3 text-xs text-gray-400 hover:text-gray-600 font-bold"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Results Count */}
            <div className="text-xs text-gray-500 font-semibold">
              Showing <span className="text-brand-700 font-bold">{filteredDestinations.length}</span> destinations
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? 'bg-brand-500 text-brand-dark shadow-sm'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* Destinations Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredDestinations.length === 0 ? (
          <div className="text-center py-16 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
            <Compass className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-gray-800">No destinations found</h3>
            <p className="text-xs text-gray-500 mt-1">Try changing your search keywords or category filters.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="mt-4 px-4 py-2 bg-brand-500 text-brand-dark text-xs font-bold rounded-lg"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDestinations.map((dest) => (
              <div
                key={dest.id}
                className="bg-white rounded-2xl overflow-hidden border-2 border-gray-100 hover:border-brand-400 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Image & Badges */}
                  <div className="relative h-56 bg-gray-100 overflow-hidden">
                    <img
                      src={dest.image}
                      alt={dest.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                    <span className="absolute top-3 left-3 bg-brand-500 text-brand-dark font-extrabold text-xs px-3 py-1 rounded-full shadow">
                      {dest.category}
                    </span>
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <h3 className="text-xl font-bold">{dest.name}</h3>
                      <div className="flex items-center gap-3 text-xs text-amber-300 mt-1">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" /> {dest.distance}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> {dest.duration}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-3">
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {dest.description}
                    </p>

                    <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 text-xs text-gray-700 space-y-1">
                      <div>
                        <strong className="text-gray-900">Key Attractions:</strong> {dest.highlights}
                      </div>
                      <div>
                        <strong className="text-gray-900">Best Season:</strong> <span className="text-brand-700 font-semibold">{dest.bestTime}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="p-6 pt-0 flex items-center gap-2">
                  <button
                    onClick={() => onOpenBooking({ destination: dest.name, tripType: 'Outstation Trip' })}
                    className="flex-1 py-3 px-4 bg-brand-500 hover:bg-brand-600 text-brand-dark font-bold text-xs sm:text-sm rounded-xl transition-all shadow-sm text-center"
                  >
                    Enquire Now
                  </button>
                  <a
                    href={createDestinationWhatsAppMessage(dest.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-green-50 hover:bg-green-100 text-green-700 rounded-xl border border-green-200 transition-colors"
                    title="WhatsApp Destination Inquiry"
                  >
                    <MessageCircle className="w-5 h-5 fill-green-600 text-green-600" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}
