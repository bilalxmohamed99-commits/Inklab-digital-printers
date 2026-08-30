import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MessageCircle, FileText, ArrowRight } from 'lucide-react';
import { RegistrationMark } from './RegistrationMark';

export const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [registered, setRegistered] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      setRegistered(true);
      return;
    }
    const timer = setTimeout(() => {
      setRegistered(true);
    }, 450);
    return () => clearTimeout(timer);
  }, [shouldReduceMotion]);

  return (
    <section id="hero-section" className="relative border-b border-[#B8B2A7] bg-[#F7F4EE] overflow-hidden">
      {/* Background Data Grid Overlay */}
      <div className="absolute inset-0 bg-proof-grid opacity-75 pointer-events-none" />

      {/* Main Grid Container with Perimeter Framing */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="border border-[#B8B2A7] bg-white shadow-xs">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#B8B2A7]">
            
            {/* Left Column (7 cols): Data Grid Specification & Hero Statement */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 relative flex flex-col justify-between">
              {/* Technical Corner Brackets */}
              <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#00AEEF] pointer-events-none" />
              <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[#EC008C] pointer-events-none" />

              <div>
                {/* CMYK Accent Swatch Strip */}
                <div className="flex gap-1.5 mb-6">
                  <div className="w-8 h-3 bg-[#00AEEF]" title="Cyan"></div>
                  <div className="w-8 h-3 bg-[#EC008C]" title="Magenta"></div>
                  <div className="w-8 h-3 bg-[#FFF200]" title="Yellow"></div>
                  <div className="w-8 h-3 bg-[#1A1A1A]" title="Key/Black"></div>
                </div>

                {/* Sub-label Metadata */}
                <p className="font-mono text-xs font-bold text-[#EC008C] tracking-widest uppercase mb-2">
                  // PRODUCTION DIGITAL PRESS FLOOR
                </p>

                {/* Main Headline */}
                <h1 className="font-black text-3xl sm:text-5xl lg:text-6xl uppercase tracking-tighter text-[#1A1A1A] leading-[1.05] mb-6">
                  Digital Print Done Right,{' '}
                  <span className="relative inline-block text-[#1A1A1A] underline decoration-[#00AEEF] decoration-4 underline-offset-8">
                    On Our Production Press.
                  </span>
                </h1>

                {/* Ground Truth Positioning Copy */}
                <p className="text-sm sm:text-base text-[#1A1A1A]/90 font-medium max-w-xl leading-relaxed mb-8">
                  We are a working production print shop on the first floor of Globe View Plaza on Kweria Road, off Khoja Roundabout in Nairobi. We run our own production digital press on the floor, proof your files by hand, and take jobs directly over WhatsApp, USB stick, or walk-in.
                </p>
              </div>

              {/* Action Buttons & Technical Metadata */}
              <div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  <a
                    href="https://wa.me/254700070949?text=Hi%20Inklab%20Printers%2C%20I%20have%20a%20print%20job%20to%20send%20over"
                    target="_blank"
                    rel="noopener noreferrer"
                    id="hero-cta-whatsapp"
                    className="bg-[#1A1A1A] text-white py-4 px-6 font-bold uppercase tracking-widest text-xs hover:bg-[#00AEEF] hover:text-[#1A1A1A] transition-colors border border-[#1A1A1A] flex items-center justify-center gap-2 shadow-xs"
                  >
                    <MessageCircle className="w-4 h-4 text-[#00AEEF]" />
                    <span>Send File On WhatsApp</span>
                  </a>

                  <a
                    href="#services"
                    id="hero-cta-specs"
                    className="border-2 border-[#1A1A1A] bg-white text-[#1A1A1A] py-4 px-6 font-bold uppercase tracking-widest text-xs hover:bg-[#F7F4EE] hover:border-[#EC008C] transition-colors flex items-center justify-center gap-2"
                  >
                    <FileText className="w-4 h-4 text-[#EC008C]" />
                    <span>Explore Products & Specs</span>
                  </a>
                </div>

                {/* Technical Metric Sub-Grid */}
                <div className="grid grid-cols-3 border-t border-[#B8B2A7] pt-4 font-mono text-[11px] text-[#1A1A1A]/80">
                  <div className="pr-2 border-r border-[#B8B2A7]/60">
                    <span className="block text-[9px] uppercase tracking-wider text-[#B8B2A7] font-bold">Paper Stocks</span>
                    <span className="font-bold text-[#1A1A1A] text-xs">80–350 GSM</span>
                  </div>
                  <div className="px-2 border-r border-[#B8B2A7]/60">
                    <span className="block text-[9px] uppercase tracking-wider text-[#B8B2A7] font-bold">Finishing</span>
                    <span className="font-bold text-[#1A1A1A] text-xs">Saddle / Perfect</span>
                  </div>
                  <div className="pl-2">
                    <span className="block text-[9px] uppercase tracking-wider text-[#B8B2A7] font-bold">Turnaround</span>
                    <span className="font-bold text-[#00AEEF] text-xs">Same-Day / Direct</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column (5 cols): Machine Monitor & Floor Imagery */}
            <div className="lg:col-span-5 p-6 bg-[#F7F4EE] flex flex-col justify-between space-y-4">
              
              {/* Machine Status Bar */}
              <div className="flex items-center justify-between border-b border-[#B8B2A7] pb-2 font-mono text-xs text-[#1A1A1A]">
                <div className="flex items-center gap-1.5 font-bold">
                  <RegistrationMark size={14} />
                  <span>PRESS MONITOR: C-M-Y-K</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${registered ? 'bg-emerald-500' : 'bg-amber-500 animate-ping'}`} />
                  <span className="text-[10px] font-bold uppercase">{registered ? 'IN REGISTER' : 'ALIGNING PLATES'}</span>
                </div>
              </div>

              {/* Digital Press Screen Container */}
              <div className="relative border-2 border-[#1A1A1A] bg-black overflow-hidden aspect-[4/3] shadow-inner">
                {/* Cyan Plate Layer */}
                <motion.div
                  className="absolute inset-0 z-10 pointer-events-none mix-blend-screen opacity-70"
                  initial={shouldReduceMotion ? { x: 0, y: 0 } : { x: -6, y: -3, opacity: 0.6 }}
                  animate={{ x: 0, y: 0, opacity: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                >
                  <img
                    src="/src/assets/images/hero_digital_press_1788081492156.jpg"
                    alt="Cyan plate separation"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover filter contrast-125 hue-rotate-180"
                  />
                </motion.div>

                {/* Magenta Plate Layer */}
                <motion.div
                  className="absolute inset-0 z-10 pointer-events-none mix-blend-screen opacity-70"
                  initial={shouldReduceMotion ? { x: 0, y: 0 } : { x: 5, y: 4, opacity: 0.6 }}
                  animate={{ x: 0, y: 0, opacity: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                >
                  <img
                    src="/src/assets/images/hero_digital_press_1788081492156.jpg"
                    alt="Magenta plate separation"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover filter contrast-125 hue-rotate-90"
                  />
                </motion.div>

                {/* Full Color Image */}
                <img
                  src="/src/assets/images/hero_digital_press_1788081492156.jpg"
                  alt="Production digital printing press at Inklab Digital Printers Globe View Plaza Nairobi"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />

                {/* Target Registration Markers Overlay */}
                <div className="absolute top-2 left-2 pointer-events-none">
                  <RegistrationMark size={16} />
                </div>
                <div className="absolute top-2 right-2 pointer-events-none">
                  <RegistrationMark size={16} />
                </div>
                <div className="absolute bottom-2 left-2 pointer-events-none">
                  <RegistrationMark size={16} />
                </div>
                <div className="absolute bottom-2 right-2 pointer-events-none">
                  <RegistrationMark size={16} />
                </div>
              </div>

              {/* Technical Specifications Panel */}
              <div className="p-3.5 bg-white border border-[#B8B2A7] font-mono text-[11px] space-y-2">
                <div className="flex justify-between items-center pb-1.5 border-b border-[#B8B2A7]/40">
                  <span className="text-[#B8B2A7] uppercase font-bold">PHYSICAL ADDRESS</span>
                  <span className="font-bold text-[#1A1A1A]">Globe View Plaza, 1st Floor F3</span>
                </div>
                <div className="flex justify-between items-center pb-1.5 border-b border-[#B8B2A7]/40">
                  <span className="text-[#B8B2A7] uppercase font-bold">LANDMARK</span>
                  <span className="font-bold text-[#1A1A1A]">Off Khoja Roundabout, Kweria Rd</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#B8B2A7] uppercase font-bold">HARDWARE SPEC</span>
                  <span className="font-bold text-[#00AEEF]">RICOH / KONICA PRO PRESS</span>
                </div>
              </div>

              {/* Direct Verification Callout */}
              <div className="p-3 bg-[#1A1A1A] text-white flex items-center justify-between font-mono text-xs">
                <span className="font-bold text-[#FFF200]">WALK-IN PROOFS WELCOME</span>
                <span className="text-[10px] text-[#B8B2A7]">ROOM F3 • CALL: 0700 070949</span>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

