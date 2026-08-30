import React from 'react';
import { RegistrationMark } from './RegistrationMark';

export const Differentiators: React.FC = () => {
  return (
    <section id="differentiators" className="py-12 sm:py-16 border-b border-[#B8B2A7] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="border border-[#B8B2A7] p-6 bg-[#F7F4EE] mb-8">
          <div className="flex items-center gap-2 font-mono text-xs text-[#1A1A1A]/70 mb-1">
            <RegistrationMark size={14} />
            <span className="font-bold text-[#EC008C]">GROUND TRUTH // WHY THIS SHOP</span>
          </div>
          <h2 className="font-black text-2xl sm:text-4xl uppercase tracking-tight text-[#1A1A1A]">
            How Your Job Actually Gets Printed
          </h2>
          <p className="text-sm sm:text-base text-[#1A1A1A]/90 mt-1 max-w-2xl font-medium">
            We are not a brokerage desk or an outsourced reseller. The press is on our floor, paper stocks are in our racks, and our team inspects every proof sheet by hand.
          </p>
        </div>

        {/* 3 Real Technical Reasons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Reason 1: In-House Production Press */}
          <div id="diff-inhouse-press" className="flex flex-col justify-between border border-[#B8B2A7] p-6 bg-white relative">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#00AEEF]" />

            <div>
              <div className="font-mono text-xs text-[#00AEEF] font-bold mb-2">
                // 01. HARDWARE ON THE FLOOR
              </div>
              <h3 className="font-black text-xl uppercase tracking-tight text-[#1A1A1A] mb-3">
                In-House Digital Production Press
              </h3>
              <p className="text-xs sm:text-sm text-[#1A1A1A]/85 leading-relaxed font-sans">
                Your job doesn't get sent out to an anonymous subcontractor across town. Our heavy-duty digital press, high-capacity paper trays, and inline booklet finisher are right here on the first floor of Globe View Plaza. This keeps turnaround rapid and accountability direct.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#B8B2A7] font-mono text-xs text-[#1A1A1A]/70 flex items-center justify-between">
              <span className="text-[#B8B2A7]">Feed: 80gsm – 350gsm</span>
              <span className="text-[#1A1A1A] font-bold">Zero broker lag</span>
            </div>
          </div>

          {/* Reason 2: Walk-In Physical Proofing */}
          <div id="diff-proofing" className="flex flex-col justify-between border border-[#B8B2A7] p-6 bg-white relative">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#EC008C]" />

            <div>
              <div className="font-mono text-xs text-[#EC008C] font-bold mb-2">
                // 02. COLOR & STOCK VERIFICATION
              </div>
              <h3 className="font-black text-xl uppercase tracking-tight text-[#1A1A1A] mb-3">
                Walk-In Proofing Before Final Run
              </h3>
              <p className="text-xs sm:text-sm text-[#1A1A1A]/85 leading-relaxed font-sans">
                Screens lie; paper does not. Before we run 500 certificates, 2,000 flyers, or 200 school magazines, you can inspect a physical hard-copy press proof. Check the exact paper weight, gloss feel, CMYK tone density, and fold precision right at our counter.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#B8B2A7] font-mono text-xs text-[#1A1A1A]/70 flex items-center justify-between">
              <span className="text-[#B8B2A7]">5000K Lighting Desk</span>
              <span className="text-[#1A1A1A] font-bold">Physical sign-off</span>
            </div>
          </div>

          {/* Reason 3: Direct Craftsman Contact */}
          <div id="diff-direct-contact" className="flex flex-col justify-between border border-[#B8B2A7] p-6 bg-white relative">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#FFF200]" />

            <div>
              <div className="font-mono text-xs text-[#1A1A1A] font-bold mb-2">
                // 03. DIRECT TECHNICIAN CONTACT
              </div>
              <h3 className="font-black text-xl uppercase tracking-tight text-[#1A1A1A] mb-3">
                Direct Technician & Owner Line
              </h3>
              <p className="text-xs sm:text-sm text-[#1A1A1A]/85 leading-relaxed font-sans">
                When you call or WhatsApp <span className="font-mono font-bold text-[#1A1A1A]">0700 070949</span>, you speak directly with the team setting up your bleeds, adjusting your imposition, and handling your job. Drop off a flash drive or send your PDF, and get answers in minutes.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#B8B2A7] font-mono text-xs text-[#1A1A1A]/70 flex items-center justify-between">
              <span className="text-[#B8B2A7]">Direct Desk</span>
              <span className="text-[#1A1A1A] font-bold">0700 070949</span>
            </div>
          </div>

        </div>

        {/* Real how-a-job-moves flow */}
        <div className="mt-8 p-6 bg-[#1A1A1A] text-white border border-[#1A1A1A]">
          <div className="font-mono text-xs text-[#B8B2A7] mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <RegistrationMark size={14} />
              <span className="text-[#FFF200] font-bold">// WORKFLOW SEQUENCE: FILE INGESTION TO COMPLETED PRINT</span>
            </div>
            <span className="hidden sm:inline text-[10px]">ALL STAGES COMPLETED IN-HOUSE</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 font-mono text-xs">
            <div className="p-3 bg-[#242424] border border-[#333]">
              <span className="text-[#00AEEF] font-bold block mb-1">01. INGESTION</span>
              <p className="text-[#B8B2A7] text-[11px] font-sans">
                Send PDF via WhatsApp / Email, or drop by with a USB drive at Room F3.
              </p>
            </div>
            <div className="p-3 bg-[#242424] border border-[#333]">
              <span className="text-[#EC008C] font-bold block mb-1">02. PREPRESS CHECK</span>
              <p className="text-[#B8B2A7] text-[11px] font-sans">
                Preflight 3mm bleeds, font embedding, resolution, and CMYK color profile.
              </p>
            </div>
            <div className="p-3 bg-[#242424] border border-[#333]">
              <span className="text-[#FFF200] font-bold block mb-1">03. HARD PROOF</span>
              <p className="text-[#B8B2A7] text-[11px] font-sans">
                Pull sample sheet on target stock for physical verification and sign-off.
              </p>
            </div>
            <div className="p-3 bg-[#242424] border border-[#333]">
              <span className="text-emerald-400 font-bold block mb-1">04. RUN & FINISH</span>
              <p className="text-[#B8B2A7] text-[11px] font-sans">
                High-speed press run, precision trim, fold/bind, and pack for dispatch.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

