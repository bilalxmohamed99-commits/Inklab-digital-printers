import React, { useState } from 'react';
import { RegistrationMark } from './RegistrationMark';
import { MapPin, Navigation, Compass, Car, Footprints, ExternalLink, Phone, MessageCircle } from 'lucide-react';

export const CoverageLocation: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'walking' | 'matatu' | 'driving' | 'courier'>('walking');

  return (
    <section id="location" className="py-12 sm:py-16 border-b border-[#B8B2A7] bg-[#F7F4EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="border border-[#B8B2A7] p-6 bg-white mb-8">
          <div className="flex items-center gap-2 font-mono text-xs text-[#1A1A1A]/70 mb-1">
            <RegistrationMark size={14} />
            <span className="font-bold text-[#00AEEF]">CBD PRODUCTION FACILITY // ACCESS GUIDE</span>
          </div>
          <h2 className="font-black text-2xl sm:text-4xl uppercase tracking-tight text-[#1A1A1A]">
            Globe View Plaza, 1st Floor Room F3
          </h2>
          <p className="text-sm sm:text-base text-[#1A1A1A]/80 mt-1 max-w-2xl font-medium">
            Located on Kweria Road, just off the prominent Khoja Roundabout. Walk in with your flash drive or order for delivery anywhere across Nairobi County.
          </p>
        </div>

        {/* 2-Column Directions & Map Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Column: Landmark Terminal & Transit Navigator */}
          <div className="lg:col-span-6 flex flex-col justify-between border border-[#B8B2A7] bg-white p-6 relative">
            <div>
              {/* Address Header Card */}
              <div className="p-4 bg-[#F7F4EE] border border-[#B8B2A7] mb-4 flex items-start gap-3">
                <div className="p-2 bg-[#1A1A1A] text-white shrink-0">
                  <MapPin className="w-5 h-5 text-[#00AEEF]" />
                </div>
                <div>
                  <h3 className="font-black text-lg uppercase tracking-tight text-[#1A1A1A]">
                    Inklab Digital Printers
                  </h3>
                  <p className="font-mono text-xs text-[#1A1A1A]/90 mt-0.5 leading-relaxed">
                    Globe View Plaza, First Floor, Room F3<br />
                    Kweria Road, Off Khoja Roundabout, Nairobi CBD
                  </p>
                </div>
              </div>

              {/* Terminal Wayfinding Block */}
              <div className="bg-[#1A1A1A] p-4 text-white text-[11px] font-mono leading-relaxed mb-6 border border-[#1A1A1A]">
                <p className="text-[#00AEEF] font-bold mb-1">// LANDMARK NAVIGATION PROTOCOL</p>
                <p className="text-[#B8B2A7]">&gt; Locate Khoja Roundabout (Nairobi CBD Anchor)</p>
                <p className="text-[#B8B2A7]">&gt; Turn onto Kweria Road (adjacent to roundabout corridor)</p>
                <p className="text-[#B8B2A7]">&gt; Enter Globe View Plaza main commercial portal</p>
                <p className="text-[#FFF200] font-bold">&gt; Ascend to 1st Floor &gt; Room F3 (Inklab Production Floor)</p>
              </div>

              {/* Transit & Wayfinding Navigation Tabs */}
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-xs font-bold text-[#1A1A1A] uppercase">
                  <span>Transit Protocol:</span>
                  <span className="text-[#B8B2A7] text-[10px]">SELECT ROUTE MODE</span>
                </div>

                {/* Tab Switcher */}
                <div className="grid grid-cols-4 gap-1 font-mono text-xs">
                  <button
                    onClick={() => setActiveTab('walking')}
                    className={`py-2 px-1 text-center border font-bold uppercase transition-colors flex flex-col items-center gap-1 ${
                      activeTab === 'walking'
                        ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                        : 'bg-white text-[#1A1A1A] border-[#B8B2A7] hover:border-[#1A1A1A]'
                    }`}
                  >
                    <Footprints className="w-3.5 h-3.5 text-[#00AEEF]" />
                    <span className="text-[9px]">01. Foot</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('matatu')}
                    className={`py-2 px-1 text-center border font-bold uppercase transition-colors flex flex-col items-center gap-1 ${
                      activeTab === 'matatu'
                        ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                        : 'bg-white text-[#1A1A1A] border-[#B8B2A7] hover:border-[#1A1A1A]'
                    }`}
                  >
                    <Navigation className="w-3.5 h-3.5 text-[#EC008C]" />
                    <span className="text-[9px]">02. Matatu</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('driving')}
                    className={`py-2 px-1 text-center border font-bold uppercase transition-colors flex flex-col items-center gap-1 ${
                      activeTab === 'driving'
                        ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                        : 'bg-white text-[#1A1A1A] border-[#B8B2A7] hover:border-[#1A1A1A]'
                    }`}
                  >
                    <Car className="w-3.5 h-3.5 text-[#FFF200]" />
                    <span className="text-[9px]">03. Drive</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('courier')}
                    className={`py-2 px-1 text-center border font-bold uppercase transition-colors flex flex-col items-center gap-1 ${
                      activeTab === 'courier'
                        ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                        : 'bg-white text-[#1A1A1A] border-[#B8B2A7] hover:border-[#1A1A1A]'
                    }`}
                  >
                    <Compass className="w-3.5 h-3.5 text-[#00AEEF]" />
                    <span className="text-[9px]">04. Courier</span>
                  </button>
                </div>

                {/* Tab Descriptions */}
                <div className="p-4 bg-[#F7F4EE] border border-[#B8B2A7] min-h-[120px] text-xs font-sans text-[#1A1A1A]/90 space-y-2">
                  {activeTab === 'walking' && (
                    <>
                      <p className="font-bold text-[#1A1A1A] font-mono text-[11px] uppercase">
                        Walking from Khoja Mosque / Roundabout (1 Minute):
                      </p>
                      <p className="leading-relaxed">
                        From Khoja Roundabout, walk directly onto Kweria Road. Globe View Plaza is immediately visible on the right. Take the stairs up to the 1st Floor and look for <strong>Room F3</strong>.
                      </p>
                    </>
                  )}

                  {activeTab === 'matatu' && (
                    <>
                      <p className="font-bold text-[#1A1A1A] font-mono text-[11px] uppercase">
                        Alighting from Central CBD Terminals:
                      </p>
                      <p className="leading-relaxed">
                        Alight at Khoja / Odeon / Koja stage or River Road junction. It is a 2-minute stroll to Kweria Road. Walk into Globe View Plaza, Floor 1, Room F3.
                      </p>
                    </>
                  )}

                  {activeTab === 'driving' && (
                    <>
                      <p className="font-bold text-[#1A1A1A] font-mono text-[11px] uppercase">
                        Driving & Quick Order Drop-Off:
                      </p>
                      <p className="leading-relaxed">
                        Access via Kweria Road off Khoja Roundabout. Street parking and designated offload bays are available along the corridor for rapid pickup of boxed print orders.
                      </p>
                    </>
                  )}

                  {activeTab === 'courier' && (
                    <>
                      <p className="font-bold text-[#1A1A1A] font-mono text-[11px] uppercase">
                        Dispatched Across Nairobi & Upcountry:
                      </p>
                      <p className="leading-relaxed">
                        Cannot walk in? We print and package your jobs with protective wrapping and dispatch via trusted rider (Glovo/Bolt Courier) across Westlands, Upper Hill, Kilimani, Industrial Area, and parcel couriers upcountry.
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Direct Contact for Directions Assistance */}
            <div className="mt-6 pt-4 border-t border-[#B8B2A7] flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
              <span className="text-[#B8B2A7]">Need phone navigation support?</span>
              <a
                href="tel:0700070949"
                className="font-bold text-[#1A1A1A] hover:text-[#00AEEF] flex items-center gap-1 uppercase"
              >
                <Phone className="w-3.5 h-3.5" />
                Call Desk: 0700 070949
              </a>
            </div>
          </div>

          {/* Right Column: Visual Map Schematic & Coordinate Grid */}
          <div className="lg:col-span-6 flex flex-col border border-[#B8B2A7] bg-white p-6 justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-[#B8B2A7] pb-3 mb-4 font-mono text-xs text-[#1A1A1A]">
                <span className="font-black uppercase tracking-wider">SCHEMATIC GRID // NAIROBI CBD</span>
                <span className="text-[10px] text-[#B8B2A7] font-bold">GPS: -1.2825, 36.8228</span>
              </div>

              {/* Styled Vector Map Schematic */}
              <div className="relative bg-[#F7F4EE] border border-[#B8B2A7] aspect-[16/10] overflow-hidden p-4 flex flex-col justify-between">
                {/* Visual Landmark Roads */}
                <div className="absolute inset-0 opacity-40 pointer-events-none">
                  <div className="absolute top-1/2 left-0 right-0 h-10 bg-[#B8B2A7]/40 -rotate-6 transform" />
                  <div className="absolute top-0 bottom-0 left-1/3 w-12 bg-[#B8B2A7]/40 rotate-12 transform" />
                  <div className="absolute top-1/4 right-1/4 w-28 h-28 rounded-full border-4 border-[#B8B2A7]/60" />
                </div>

                {/* Khoja Roundabout Node */}
                <div className="relative z-10 p-2.5 bg-white border border-[#1A1A1A] inline-block self-start font-mono text-[11px] shadow-xs">
                  <span className="font-bold text-[#1A1A1A] uppercase">Khoja Roundabout</span>
                  <span className="block text-[9px] text-[#B8B2A7] uppercase font-bold">Anchor Landmark Node</span>
                </div>

                {/* Inklab Pin Anchor */}
                <div className="relative z-10 self-center my-auto p-3.5 bg-[#1A1A1A] text-white border-2 border-[#00AEEF] shadow-md max-w-[270px]">
                  <div className="flex items-center gap-1.5 font-black text-xs sm:text-sm text-[#00AEEF] uppercase tracking-tight">
                    <RegistrationMark size={16} />
                    <span>INKLAB DIGITAL PRINTERS</span>
                  </div>
                  <p className="font-mono text-[10px] text-[#F7F4EE] mt-1">
                    Globe View Plaza, 1st Floor, Room F3<br />
                    Kweria Road, Nairobi CBD
                  </p>
                </div>

                {/* Surrounding Streets */}
                <div className="relative z-10 flex justify-between font-mono text-[10px] text-[#1A1A1A]/70 font-bold uppercase">
                  <span>&larr; Tom Mboya St / Moi Ave</span>
                  <span>River Road &rarr;</span>
                </div>
              </div>
            </div>

            {/* Google Maps External Action */}
            <div className="mt-4 pt-3 border-t border-[#B8B2A7] flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs">
              <span className="text-[#1A1A1A]/80 font-bold uppercase text-[11px]">Ready to navigate or dispatch?</span>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <a
                  href="https://maps.google.com/?q=Globe+View+Plaza+Nairobi+Kweria+Road"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#1A1A1A] text-white hover:bg-[#00AEEF] hover:text-[#1A1A1A] font-bold uppercase tracking-wider text-xs transition-colors border border-[#1A1A1A]"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://wa.me/254700070949?text=Hi%20Inklab%2C%20please%20share%20your%20live%20WhatsApp%20location%20pin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-white text-[#1A1A1A] border border-[#1A1A1A] hover:bg-[#F7F4EE] font-bold uppercase tracking-wider text-xs transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#00AEEF]" />
                  <span>WhatsApp Pin</span>
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

