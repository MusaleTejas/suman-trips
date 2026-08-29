import React from 'react';
import { ShieldCheck, Clock, Award, Sparkles, UserCheck, HeartHandshake } from 'lucide-react';
import { BUSINESS_INFO } from '../data/tripsData';

export default function TrustBadges() {
  const stats = [
    { icon: ShieldCheck, title: "100% Safe & Sanitized", desc: "Clean & verified cabs" },
    { icon: Clock, title: "Punctual & On-Time", desc: "Zero waiting stress" },
    { icon: UserCheck, title: "Experienced Chauffeurs", desc: "Expert ghat & city drivers" },
    { icon: Award, title: "Best Value Pricing", desc: "No hidden charges" },
  ];

  return (
    <div className="bg-gradient-to-r from-amber-500 via-brand-500 to-yellow-400 py-6 px-4 shadow-inner">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="flex items-center gap-3 bg-white/90 backdrop-blur-sm p-3.5 rounded-xl border border-white/40 shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-brand-500 text-brand-dark flex items-center justify-center shrink-0 font-bold">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <div className="font-extrabold text-xs sm:text-sm text-gray-900 leading-tight">
                  {stat.title}
                </div>
                <div className="text-[11px] text-gray-600 font-medium">
                  {stat.desc}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
