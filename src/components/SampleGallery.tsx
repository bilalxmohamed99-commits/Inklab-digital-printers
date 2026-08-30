import React, { useState } from 'react';
import { GALLERY_SAMPLES } from '../data/printData';
import { GallerySample } from '../types';
import { RegistrationMark } from './RegistrationMark';
import { Maximize2, X, ChevronRight, Eye } from 'lucide-react';

export const SampleGallery: React.FC = () => {
  const [activeModalSample, setActiveModalSample] = useState<GallerySample | null>(null);

  return (
    <section id="gallery" className="py-14 sm:py-20 border-b border-[#B8B2A7] bg-[#F7F4EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="border border-[#B8B2A7] p-6 bg-white mb-8">
          <div className="flex items-center gap-2 font-mono text-xs text-[#1A1A1A]/70 mb-1">
            <RegistrationMark size={14} />
            <span className="font-bold text-[#00AEEF]">FINISHED SAMPLES // PHYSICAL PROOF ARCHIVE</span>
          </div>
          <h2 className="font-black text-2xl sm:text-4xl uppercase tracking-tight text-[#1A1A1A]">
            Real Work From Our Press Floor
          </h2>
          <p className="text-sm sm:text-base text-[#1A1A1A]/90 mt-1 max-w-2xl font-medium">
            Photographs of finished publications, school bulletins, certificates, and bound textbook stacks on our collation tables at Globe View Plaza.
          </p>
        </div>

        {/* Technical Data Grid Matrix of Samples */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {GALLERY_SAMPLES.map((sample, idx) => (
            <div
              key={sample.id}
              id={`gallery-item-${sample.id}`}
              onClick={() => setActiveModalSample(sample)}
              className="group cursor-pointer bg-white border border-[#B8B2A7] hover:border-[#1A1A1A] p-4 transition-all duration-150 flex flex-col justify-between"
            >
              {/* Image Container with crop targets */}
              <div className="relative overflow-hidden aspect-[4/3] bg-[#1A1A1A] border border-[#B8B2A7] mb-3">
                <img
                  src={sample.imageUrl}
                  alt={sample.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-[#1A1A1A]/10 group-hover:bg-transparent transition-colors" />
                <div className="absolute top-2 right-2 p-1.5 bg-[#1A1A1A] text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
                <div className="absolute bottom-2 left-2 px-1.5 py-0.5 bg-[#1A1A1A] text-[10px] font-mono font-bold text-white uppercase tracking-wider">
                  {sample.category}
                </div>
              </div>

              {/* Sample Details */}
              <div>
                <h3 className="font-black text-sm uppercase tracking-tight text-[#1A1A1A] group-hover:text-[#00AEEF] transition-colors mb-1">
                  {sample.title}
                </h3>
                <p className="font-mono text-[11px] text-[#1A1A1A]/70 mb-2 line-clamp-2">
                  {sample.specs}
                </p>
              </div>

              {/* Card Footer */}
              <div className="pt-2 border-t border-[#B8B2A7]/50 flex items-center justify-between font-mono text-[10px] text-[#B8B2A7]">
                <span className="font-bold uppercase">PROOF #{String(idx + 1).padStart(2, '0')}</span>
                <span className="text-[#00AEEF] font-bold group-hover:underline flex items-center gap-0.5 uppercase tracking-wider">
                  Inspect <ChevronRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Footnote on In-Person Inspection */}
        <div className="mt-12 p-4 bg-white border border-[#B8B2A7] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-[#1A1A1A]/80">
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-[#EC008C]" />
            <span>Want to feel paper weights in person? Walk into Globe View Plaza Room F3 for our physical sample swatch book.</span>
          </div>
          <a
            href="https://wa.me/254700070949?text=Hi%20Inklab%2C%20I%20would%20like%20to%20see%20paper%20samples%20for%20a%20project"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#1A1A1A] hover:text-[#00AEEF] underline underline-offset-2"
          >
            Inquire on WhatsApp &rarr;
          </a>
        </div>

      </div>

      {/* Lightbox / Zoom Modal */}
      {activeModalSample && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/80 backdrop-blur-xs"
          onClick={() => setActiveModalSample(null)}
        >
          <div
            id="gallery-zoom-modal"
            className="relative w-full max-w-2xl bg-[#F7F4EE] border-2 border-[#1A1A1A] p-4 sm:p-6 shadow-2xl space-y-4 trim-corner trim-corner-tl trim-corner-br"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#B8B2A7] pb-2">
              <div className="flex items-center gap-2 font-mono text-xs text-[#1A1A1A]/70">
                <RegistrationMark size={14} />
                <span>SAMPLE SPEC SHEET // {activeModalSample.category.toUpperCase()}</span>
              </div>
              <button
                onClick={() => setActiveModalSample(null)}
                className="p-1 border border-[#B8B2A7] bg-white hover:bg-[#1A1A1A] hover:text-white transition-colors"
                aria-label="Close sample preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* High-res Image Preview */}
            <div className="relative aspect-[16/10] bg-[#1A1A1A] border border-[#1A1A1A] overflow-hidden">
              <img
                src={activeModalSample.imageUrl}
                alt={activeModalSample.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>

            {/* Info */}
            <div className="space-y-2">
              <h3 className="font-display text-xl font-bold text-[#1A1A1A]">
                {activeModalSample.title}
              </h3>
              <div className="p-3 bg-white border border-[#B8B2A7] font-mono text-xs space-y-1">
                <div className="flex gap-2">
                  <span className="font-bold text-[#1A1A1A]/60">TECHNICAL SPECS:</span>
                  <span className="text-[#1A1A1A]">{activeModalSample.specs}</span>
                </div>
                <div className="flex gap-2">
                  <span className="font-bold text-[#1A1A1A]/60">PRODUCTION NOTE:</span>
                  <span className="text-[#1A1A1A]">{activeModalSample.caption}</span>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-2 border-t border-[#B8B2A7] flex justify-end gap-2">
              <a
                href={`https://wa.me/254700070949?text=Hi%20Inklab%2C%20I%20am%20interested%20in%20a%20print%20job%20similar%20to%20${encodeURIComponent(activeModalSample.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-[#1A1A1A] text-white hover:bg-black font-mono text-xs font-bold transition-colors"
              >
                Request Similar Print Spec on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
