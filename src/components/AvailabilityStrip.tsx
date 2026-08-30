import React from 'react';
import { Clock, Phone, MapPin } from 'lucide-react';
import { RegistrationMark } from './RegistrationMark';

export const AvailabilityStrip: React.FC = () => {
  // Shop hours: Open daily until 9:00 PM (EAT)
  return (
    <aside aria-label="Shop opening hours and current status" id="availability-strip" className="bg-[#1A1A1A] text-white py-3.5 px-4 sm:px-6 lg:px-8 border-y border-[#1A1A1A]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-xs font-mono">
        
        {/* Open Now State indicator */}
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-emerald-400 font-bold tracking-wide">
            PRODUCTION FLOOR OPEN NOW
          </span>
          <span className="text-[#B8B2A7] hidden sm:inline">•</span>
          <span className="text-[#F7F4EE]/90 hidden sm:inline">
            Open daily, closes 9:00 PM
          </span>
        </div>

        {/* Location & Quick Contact */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-[#F7F4EE]/90">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#00AEEF]" />
            <span>Globe View Plaza, 1st Floor F3, Kweria Road</span>
          </div>
          <span className="text-[#B8B2A7] hidden sm:inline">•</span>
          <a
            href="tel:0700070949"
            className="flex items-center gap-1.5 text-white hover:text-[#00AEEF] underline underline-offset-2 transition-colors font-bold"
          >
            <Phone className="w-3.5 h-3.5 text-[#EC008C]" />
            <span>0700 070949</span>
          </a>
        </div>

      </div>
    </aside>
  );
};
