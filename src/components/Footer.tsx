import React from 'react';
import { RegistrationMark } from './RegistrationMark';
import { ColorBar } from './ColorBar';
import { MapPin, Phone, Mail, Clock, ArrowUp, Printer } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-[#1A1A1A] text-[#F7F4EE] pt-12 pb-8 border-t border-[#1A1A1A]">
      {/* 4-Color Process Strip */}
      <div className="grid grid-cols-4 h-1.5 w-full">
        <div className="bg-[#00AEEF]" />
        <div className="bg-[#EC008C]" />
        <div className="bg-[#FFF200]" />
        <div className="bg-[#1A1A1A]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-[#333]">
          
          {/* Brand Col (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-1.5 bg-white border border-[#1A1A1A]">
                <RegistrationMark size={20} showColorRings={true} />
              </div>
              <div className="flex flex-col">
                <span className="font-black text-lg tracking-tight text-white leading-none uppercase">
                  INKLAB DIGITAL PRINTERS
                </span>
                <span className="font-mono text-[10px] tracking-wider text-[#B8B2A7] uppercase mt-0.5 font-bold">
                  PRODUCTION WORKSHOP // NAIROBI CBD
                </span>
              </div>
            </div>

            <p className="text-xs text-[#B8B2A7] leading-relaxed max-w-sm font-sans">
              A working production digital print shop on Kweria Road, Globe View Plaza 1st Floor F3, off Khoja Roundabout Nairobi. Operating high-capacity digital presses for magazines, flyers, certificates, books, and commercial marketing collateral.
            </p>

            <div className="p-3 bg-[#242424] border border-[#333] font-mono text-[10px] text-[#B8B2A7] space-y-1">
              <div className="flex items-center justify-between text-white font-bold">
                <span>PRESS DENSITY CALIBRATION:</span>
                <span className="text-[#00AEEF]">PASS</span>
              </div>
              <div className="flex gap-1 pt-1">
                <div className="flex-1 h-2 bg-[#00AEEF]" title="Cyan" />
                <div className="flex-1 h-2 bg-[#EC008C]" title="Magenta" />
                <div className="flex-1 h-2 bg-[#FFF200]" title="Yellow" />
                <div className="flex-1 h-2 bg-white" title="Key/Black" />
              </div>
            </div>
          </div>

          {/* Location & Floor (3 cols) */}
          <div className="lg:col-span-3 space-y-3 font-mono text-xs text-[#B8B2A7]">
            <span className="font-bold text-[#FFF200] uppercase text-[11px] block border-b border-[#333] pb-1">
              // PHYSICAL SHOP ADDRESS
            </span>
            <div className="space-y-1.5 font-sans text-xs">
              <p className="text-white font-bold font-mono">Globe View Plaza</p>
              <p>First Floor, Room F3</p>
              <p>Kweria Road, Off Khoja Roundabout</p>
              <p>Nairobi CBD, Kenya</p>
            </div>
            <div className="pt-2 flex items-center gap-1.5 text-[11px] text-white font-mono">
              <Clock className="w-3.5 h-3.5 text-[#00AEEF]" />
              <span>Mon-Sat: 8:00 AM – 9:00 PM</span>
            </div>
          </div>

          {/* Direct Channels (2 cols) */}
          <div className="lg:col-span-2 space-y-3 font-mono text-xs text-[#B8B2A7]">
            <span className="font-bold text-[#00AEEF] uppercase text-[11px] block border-b border-[#333] pb-1">
              // DIRECT DESK
            </span>
            <div className="space-y-2">
              <a
                href="tel:0700070949"
                className="block text-white hover:text-[#00AEEF] font-bold transition-colors"
              >
                0700 070949
              </a>
              <a
                href="https://wa.me/254700070949"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-white hover:text-[#00AEEF] font-bold transition-colors"
              >
                WhatsApp Desk &rarr;
              </a>
              <a
                href="mailto:inklabgraphicsltd@gmail.com"
                className="block text-[#B8B2A7] hover:text-white transition-colors break-all text-[11px]"
              >
                inklabgraphicsltd@gmail.com
              </a>
            </div>
          </div>

          {/* Social Profiles (3 cols) */}
          <div className="lg:col-span-3 space-y-3 font-mono text-xs text-[#B8B2A7]">
            <span className="font-bold text-[#EC008C] uppercase text-[11px] block border-b border-[#333] pb-1">
              // CHANNELS
            </span>
            <div className="space-y-2 font-sans text-xs">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-[#B8B2A7] hover:text-[#00AEEF] transition-colors"
              >
                <span>Facebook:</span>
                <span className="font-mono text-[11px] text-white">InkLab Digital Printers</span>
              </a>
              <a
                href="https://instagram.com/Inklabprinters"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-[#B8B2A7] hover:text-[#EC008C] transition-colors"
              >
                <span>Instagram:</span>
                <span className="font-mono text-[11px] text-white">@Inklabprinters</span>
              </a>
              <a
                href="https://x.com/Inklabprinters"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-[#B8B2A7] hover:text-[#FFF200] transition-colors"
              >
                <span>X (Twitter):</span>
                <span className="font-mono text-[11px] text-white">@Inklabprinters</span>
              </a>
              <a
                href="https://tiktok.com/@Inklab_Graphics_Ltd"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-[#B8B2A7] hover:text-[#00AEEF] transition-colors"
              >
                <span>TikTok:</span>
                <span className="font-mono text-[11px] text-white">Inklab_Graphics_Ltd</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#B8B2A7]">
          <div>
            &copy; {new Date().getFullYear()} INKLAB DIGITAL PRINTERS (INKLAB GRAPHICS LTD). ALL RIGHTS RESERVED.
          </div>

          <div className="flex items-center gap-4">
            <span className="text-white">GLOBE VIEW PLAZA F3</span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-white hover:text-[#00AEEF] transition-colors px-2 py-1 border border-[#333] hover:border-white uppercase font-bold text-[10px]"
              aria-label="Scroll to top of page"
            >
              <ArrowUp className="w-3 h-3" />
              <span>Top</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

