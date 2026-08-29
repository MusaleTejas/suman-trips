import React from 'react';
import { Instagram, ExternalLink, Sparkles, UserCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/tripsData';

export default function InstagramEmbedFrame({ compact = false }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border-2 border-pink-200/80 shadow-lg hover:shadow-xl transition-shadow max-w-sm mx-auto">
      
      {/* Frame Header Bar */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 p-3 text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-white/20 backdrop-blur-sm rounded-lg">
            <Instagram className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-extrabold tracking-tight">@{BUSINESS_INFO.instagramHandle.replace('@', '')}</h4>
            <p className="text-[10px] text-pink-100 font-medium">Official Suman Trips Instagram</p>
          </div>
        </div>

        <a
          href={BUSINESS_INFO.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-2.5 py-1 bg-white text-gray-900 hover:bg-gray-100 text-[10px] font-bold rounded-lg transition-colors flex items-center gap-1 shadow-sm"
        >
          <span>Open</span>
          <ExternalLink className="w-2.5 h-2.5" />
        </a>
      </div>

      {/* Embedded Iframe Container */}
      <div className="relative w-full bg-gray-50 flex items-center justify-center min-h-[380px] sm:min-h-[440px]">
        <iframe
          src="https://www.instagram.com/suman_trips_7004/embed"
          className="w-full h-[380px] sm:h-[440px] border-0"
          frameBorder="0"
          scrolling="no"
          allowTransparency="true"
          allow="encrypted-media"
          title="Suman Trips Instagram Profile Frame"
        ></iframe>
      </div>

      {/* Frame Footer CTA */}
      <div className="p-3 bg-white border-t border-gray-100 text-center">
        <a
          href={BUSINESS_INFO.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2 px-3 bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:opacity-90 text-white font-bold text-xs rounded-xl shadow transition-all flex items-center justify-center gap-1.5"
        >
          <Instagram className="w-3.5 h-3.5" />
          <span>Follow @suman_trips_7004</span>
        </a>
      </div>

    </div>
  );
}
