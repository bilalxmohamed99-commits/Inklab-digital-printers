import React from 'react';
import { RegistrationMark } from './RegistrationMark';
import { ColorBar } from './ColorBar';
import { MessageCircle, Phone, Mail, FileCheck, ArrowUpRight } from 'lucide-react';

export const ContactFinal: React.FC = () => {
  return (
    <section id="contact" className="py-12 sm:py-16 border-b border-[#B8B2A7] bg-[#F7F4EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="border border-[#B8B2A7] p-6 bg-white mb-8">
          <div className="flex items-center gap-2 font-mono text-xs text-[#1A1A1A]/70 mb-1">
            <RegistrationMark size={14} />
            <span className="font-bold text-[#EC008C]">PRODUCTION DESK DISPATCH // THREE DIRECT PATHS</span>
          </div>
          <h2 className="font-black text-2xl sm:text-4xl uppercase tracking-tight text-[#1A1A1A]">
            Direct Production Channels
          </h2>
          <p className="text-sm sm:text-base text-[#1A1A1A]/90 mt-1 max-w-2xl font-medium">
            Reach out via WhatsApp, direct phone line, or email — or walk up to the 1st Floor of Globe View Plaza with your flash drive.
          </p>
        </div>

        {/* 3 Equally-Weighted Contact Channels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          
          {/* Path 1: WhatsApp */}
          <div className="bg-white border border-[#B8B2A7] p-6 flex flex-col justify-between relative">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#00AEEF]" />
            <div>
              <div className="w-10 h-10 bg-[#1A1A1A] text-white flex items-center justify-center mb-4">
                <MessageCircle className="w-5 h-5 text-[#00AEEF]" />
              </div>
              <span className="font-mono text-xs text-[#00AEEF] font-bold block mb-1">
                // 01. INSTANT MESSAGING & FILES
              </span>
              <h3 className="font-black text-xl uppercase tracking-tight text-[#1A1A1A] mb-2">
                WhatsApp Desk
              </h3>
              <p className="text-xs text-[#1A1A1A]/85 font-sans leading-relaxed mb-4">
                Send PDFs, ask about stock availability, or share artwork proofs directly with our prepress team on the floor.
              </p>
            </div>

            <div>
              <div className="font-mono text-sm font-bold text-[#1A1A1A] mb-3">
                0700 070949
              </div>
              <a
                href="https://wa.me/254700070949?text=Hi%20Inklab%2C%20I%20have%20a%20print%20inquiry"
                target="_blank"
                rel="noopener noreferrer"
                id="contact-btn-whatsapp"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#1A1A1A] hover:bg-[#00AEEF] hover:text-[#1A1A1A] text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors border border-[#1A1A1A]"
              >
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Path 2: Phone Call */}
          <div className="bg-white border border-[#B8B2A7] p-6 flex flex-col justify-between relative">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#EC008C]" />
            <div>
              <div className="w-10 h-10 bg-[#1A1A1A] text-white flex items-center justify-center mb-4">
                <Phone className="w-5 h-5 text-[#EC008C]" />
              </div>
              <span className="font-mono text-xs text-[#EC008C] font-bold block mb-1">
                // 02. DIRECT VOICE LINE
              </span>
              <h3 className="font-black text-xl uppercase tracking-tight text-[#1A1A1A] mb-2">
                Phone the Press Floor
              </h3>
              <p className="text-xs text-[#1A1A1A]/85 font-sans leading-relaxed mb-4">
                Speak directly with the technicians on duty for urgent turnarounds, paper stock verification, or shop directions.
              </p>
            </div>

            <div>
              <div className="font-mono text-sm font-bold text-[#1A1A1A] mb-3">
                0700 070949
              </div>
              <a
                href="tel:0700070949"
                id="contact-btn-call"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-white hover:bg-[#F7F4EE] text-[#1A1A1A] border border-[#1A1A1A] font-mono text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <span>Call Production Line</span>
                <Phone className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Path 3: Email */}
          <div className="bg-white border border-[#B8B2A7] p-6 flex flex-col justify-between relative">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#FFF200]" />
            <div>
              <div className="w-10 h-10 bg-[#1A1A1A] text-white flex items-center justify-center mb-4">
                <Mail className="w-5 h-5 text-[#FFF200]" />
              </div>
              <span className="font-mono text-xs text-[#1A1A1A] font-bold block mb-1">
                // 03. FORMAL RFQs & LARGE ASSETS
              </span>
              <h3 className="font-black text-xl uppercase tracking-tight text-[#1A1A1A] mb-2">
                Email Dispatch
              </h3>
              <p className="text-xs text-[#1A1A1A]/85 font-sans leading-relaxed mb-4">
                Send large WeTransfer links, school magazine manuscripts, corporate POs, or tender documentation.
              </p>
            </div>

            <div>
              <div className="font-mono text-xs font-bold text-[#1A1A1A] mb-3 truncate">
                inklabgraphicsltd@gmail.com
              </div>
              <a
                href="mailto:inklabgraphicsltd@gmail.com"
                id="contact-btn-email"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-white hover:bg-[#F7F4EE] text-[#1A1A1A] border border-[#1A1A1A] font-mono text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <span>Send Email</span>
                <Mail className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

        {/* "What to Send Us" Prepress Checklist Box */}
        <div className="bg-white border border-[#B8B2A7] p-6 sm:p-8">
          <div className="flex items-center justify-between border-b border-[#B8B2A7] pb-3 mb-6">
            <div className="flex items-center gap-2 font-mono text-xs text-[#1A1A1A]/70">
              <FileCheck className="w-5 h-5 text-[#00AEEF]" />
              <h3 className="font-black text-xl uppercase tracking-tight text-[#1A1A1A]">
                Prepress Spec Sheet: File Preparation Guide
              </h3>
            </div>
            <ColorBar variant="blocks" className="hidden sm:flex" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs text-[#1A1A1A]">
            <div className="space-y-1.5 p-4 bg-[#F7F4EE] border border-[#B8B2A7]">
              <span className="font-bold text-[#00AEEF] block uppercase">01. Format</span>
              <p className="font-sans text-xs text-[#1A1A1A]/85 leading-relaxed">
                Print-ready PDF (PDF/X-1a preferred), high-res JPEG, or AI/PSD with fonts outlined.
              </p>
            </div>

            <div className="space-y-1.5 p-4 bg-[#F7F4EE] border border-[#B8B2A7]">
              <span className="font-bold text-[#EC008C] block uppercase">02. Bleeds</span>
              <p className="font-sans text-xs text-[#1A1A1A]/85 leading-relaxed">
                Add 3mm external bleed beyond the trim line. Keep vital text at least 4mm inside the cut margin.
              </p>
            </div>

            <div className="space-y-1.5 p-4 bg-[#F7F4EE] border border-[#B8B2A7]">
              <span className="font-bold text-[#1A1A1A] block uppercase">03. Color Space</span>
              <p className="font-sans text-xs text-[#1A1A1A]/85 leading-relaxed">
                Designed in CMYK color mode at 300 DPI. RGB assets are automatically calibrated on pre-flight.
              </p>
            </div>

            <div className="space-y-1.5 p-4 bg-[#F7F4EE] border border-[#B8B2A7]">
              <span className="font-bold text-emerald-700 block uppercase">04. Specs</span>
              <p className="font-sans text-xs text-[#1A1A1A]/85 leading-relaxed">
                State quantity, preferred substrate weight (e.g. 150gsm Silk vs 300gsm Card), and finish options.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

