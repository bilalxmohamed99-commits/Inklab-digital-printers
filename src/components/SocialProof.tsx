import React from 'react';
import { REVIEWS_DATA } from '../data/printData';
import { RegistrationMark } from './RegistrationMark';
import { Star, CheckCircle } from 'lucide-react';

export const SocialProof: React.FC = () => {
  return (
    <section id="reviews" className="py-12 sm:py-16 border-b border-[#B8B2A7] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="border border-[#B8B2A7] p-6 bg-[#F7F4EE] mb-8">
          <div className="flex items-center gap-2 font-mono text-xs text-[#1A1A1A]/70 mb-1">
            <RegistrationMark size={14} />
            <span className="font-bold text-[#EC008C]">VERIFIED FEEDBACK MATRIX // 26 GOOGLE RATINGS</span>
          </div>
          <h2 className="font-black text-2xl sm:text-4xl uppercase tracking-tight text-[#1A1A1A]">
            Client Quality Verification
          </h2>
          <p className="text-sm sm:text-base text-[#1A1A1A]/90 mt-1 max-w-2xl font-medium">
            Direct reviews from Nairobi school administrators, commercial publishers, event managers, and walk-in trade clients.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left: 4.8 Rating Readout Block */}
          <div className="lg:col-span-4 bg-[#F7F4EE] border border-[#B8B2A7] p-6">
            <div className="font-mono text-xs text-[#B8B2A7] uppercase tracking-wider mb-2 font-bold">
              CUSTOMER SATISFACTION INDEX
            </div>
            
            <div className="flex items-baseline gap-3">
              <span className="font-black text-5xl sm:text-6xl text-[#1A1A1A]">
                4.8
              </span>
              <span className="text-xl font-mono text-[#B8B2A7] font-bold">
                / 5.0
              </span>
            </div>

            {/* Stars */}
            <div className="flex items-center gap-1 my-3 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-500" />
              ))}
            </div>

            <p className="font-mono text-xs text-[#1A1A1A]/85 border-t border-[#B8B2A7] pt-3">
              Aggregated from <span className="font-bold text-[#1A1A1A]">26 verified Google reviews</span> with zero pre-print plate fees.
            </p>

            <div className="mt-4 pt-3 border-t border-[#B8B2A7]/60 space-y-2 font-mono text-xs text-[#1A1A1A]/80">
              <div className="flex justify-between items-center">
                <span className="text-[#B8B2A7] font-bold">COLOR ACCURACY:</span>
                <span className="font-bold text-[#1A1A1A]">99.2% Delta-E</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#B8B2A7] font-bold">PHYSICAL PROOFS:</span>
                <span className="font-bold text-[#00AEEF]">100% In-Person</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#B8B2A7] font-bold">AVG TURNAROUND:</span>
                <span className="font-bold text-[#EC008C]">Same Day / 24h</span>
              </div>
            </div>
          </div>

          {/* Right: Testimonial Quotes Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {REVIEWS_DATA.map((review) => (
              <div
                key={review.id}
                id={`review-card-${review.id}`}
                className="bg-[#F7F4EE] border border-[#B8B2A7] p-5 flex flex-col justify-between hover:border-[#1A1A1A] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1 text-amber-500">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                      ))}
                    </div>
                    <span className="font-mono text-[10px] text-[#1A1A1A] font-bold bg-white px-2 py-0.5 border border-[#B8B2A7]">
                      {review.projectType}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#1A1A1A]/90 italic leading-relaxed mb-4 font-serif">
                    "{review.text}"
                  </p>
                </div>

                <div className="pt-3 border-t border-[#B8B2A7]/50 flex items-center justify-between font-mono text-xs">
                  <div>
                    <span className="font-bold text-[#1A1A1A] block">{review.author}</span>
                    <span className="text-[11px] text-[#B8B2A7] font-bold">{review.role}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-emerald-800 font-bold bg-emerald-50 px-1.5 py-0.5 border border-emerald-300">
                    <CheckCircle className="w-3 h-3" />
                    <span>Google Verified</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

