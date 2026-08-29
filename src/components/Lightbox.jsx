import React from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Lightbox({ items, currentIndex, onClose, onPrev, onNext }) {
  if (currentIndex === null || !items[currentIndex]) return null;

  const currentItem = items[currentIndex];

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-5 right-5 z-20 w-11 h-11 rounded-full bg-white/20 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors"
        aria-label="Close Lightbox"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Prev button */}
      <button
        onClick={onPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/20 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors"
        aria-label="Previous image"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Next button */}
      <button
        onClick={onNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/20 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors"
        aria-label="Next image"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Image and details */}
      <div className="max-w-4xl w-full flex flex-col items-center">
        <div className="relative max-h-[75vh] overflow-hidden rounded-2xl shadow-2xl bg-black">
          <img
            src={currentItem.image}
            alt={currentItem.title}
            className="max-h-[75vh] w-auto max-w-full object-contain mx-auto"
          />
        </div>
        <div className="text-center mt-4 text-white">
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-brand-500 text-brand-dark text-xs font-bold mb-1">
            {currentItem.category}
          </span>
          <h3 className="text-lg font-bold">{currentItem.title}</h3>
          {currentItem.caption && (
            <p className="text-xs text-gray-300 mt-1 max-w-md mx-auto">{currentItem.caption}</p>
          )}
          <p className="text-[11px] text-gray-400 mt-2">
            {currentIndex + 1} of {items.length}
          </p>
        </div>
      </div>
    </div>
  );
}
