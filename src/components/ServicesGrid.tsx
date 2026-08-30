import React, { useState } from 'react';
import { PRINT_PRODUCTS } from '../data/printData';
import { PrintProduct } from '../types';
import { RegistrationMark } from './RegistrationMark';
import { ArrowRight, Sliders, X, MessageCircle } from 'lucide-react';

interface ServicesGridProps {
  onSelectProductForQuote?: (product: PrintProduct) => void;
}

export const ServicesGrid: React.FC<ServicesGridProps> = ({ onSelectProductForQuote }) => {
  const [selectedProduct, setSelectedProduct] = useState<PrintProduct | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const filteredProducts = filterCategory === 'all'
    ? PRINT_PRODUCTS
    : PRINT_PRODUCTS.filter(p => p.category === filterCategory);

  const handleOpenSpec = (product: PrintProduct) => {
    setSelectedProduct(product);
  };

  const handleStartQuote = (product: PrintProduct) => {
    if (onSelectProductForQuote) {
      onSelectProductForQuote(product);
    }
    const quoteElement = document.getElementById('quote');
    if (quoteElement) {
      quoteElement.scrollIntoView({ behavior: 'smooth' });
    }
    setSelectedProduct(null);
  };

  return (
    <section id="services" className="py-12 sm:py-16 border-b border-[#B8B2A7] bg-[#F7F4EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Technical Data Grid Header */}
        <div className="border border-[#B8B2A7] bg-white p-4 sm:p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#B8B2A7] pb-4">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs text-[#1A1A1A]/70 mb-1">
                <div className="flex gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#00AEEF]" />
                  <span className="w-2 h-2 rounded-full bg-[#EC008C]" />
                  <span className="w-2 h-2 rounded-full bg-[#FFF200]" />
                </div>
                <span className="font-bold">SERVICES SPEC SHEET // UNIT: IN-HOUSE DIGITAL PRESS</span>
              </div>
              <h2 className="font-black text-2xl sm:text-4xl uppercase tracking-tight text-[#1A1A1A]">
                Print Products & Production Matrix
              </h2>
            </div>

            {/* Category Filter Buttons in Tabular Grid */}
            <div className="flex flex-wrap gap-1 font-mono text-xs">
              {[
                { id: 'all', label: 'All Items (12)' },
                { id: 'commercial', label: '01. Commercial' },
                { id: 'publishing', label: '02. Publishing' },
                { id: 'events', label: '03. Certificates & Events' },
                { id: 'stationery', label: '04. Stationery' }
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setFilterCategory(cat.id)}
                  className={`px-3 py-1.5 border font-bold uppercase transition-colors ${
                    filterCategory === cat.id
                      ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                      : 'bg-white text-[#1A1A1A] border-[#B8B2A7] hover:border-[#1A1A1A]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#B8B2A7]">
            <span>PRESS FEED: 80 GSM - 350 GSM</span>
            <span>BLEED: 3MM CMYK COATED/UNCOATED</span>
            <span className="text-[#1A1A1A] font-bold">1ST FLOOR GLOBE VIEW PLAZA F3</span>
          </div>
        </div>

        {/* Technical Data Grid Matrix (4 Columns) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredProducts.map((product, index) => {
            const indexFormatted = String(index + 1).padStart(2, '0');
            return (
              <div
                key={product.id}
                id={`service-card-${product.id}`}
                className="group relative bg-white border border-[#B8B2A7] p-5 flex flex-col justify-between hover:border-[#1A1A1A] hover:shadow-xs transition-all"
              >
                {/* Index tag & Category */}
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#B8B2A7] pb-2 border-b border-[#B8B2A7]/40 mb-3">
                    <span className="font-bold uppercase text-[#1A1A1A]/70">
                      {indexFormatted}. {product.category.toUpperCase()}
                    </span>
                    {product.badge ? (
                      <span className="bg-[#FFF200]/50 text-[#1A1A1A] px-1.5 py-0.5 text-[9px] font-bold border border-[#1A1A1A]/20">
                        {product.badge}
                      </span>
                    ) : (
                      <RegistrationMark size={12} className="opacity-40 group-hover:opacity-100 transition-opacity" />
                    )}
                  </div>

                  <h3 className="font-black text-lg uppercase tracking-tight text-[#1A1A1A] group-hover:text-[#00AEEF] transition-colors mb-2 leading-tight">
                    {product.name}
                  </h3>

                  <p className="text-xs text-[#1A1A1A]/80 font-sans line-clamp-2 mb-4 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Technical Specs Block */}
                <div className="pt-3 border-t border-[#B8B2A7] space-y-1.5 font-mono text-[11px]">
                  <div className="flex justify-between">
                    <span className="text-[#B8B2A7] font-bold">FORMAT:</span>
                    <span className="text-[#1A1A1A] font-medium truncate max-w-[140px]">{product.spec}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#B8B2A7] font-bold">STOCK:</span>
                    <span className="text-[#1A1A1A] font-medium truncate max-w-[140px]">{product.stocks[0]}</span>
                  </div>
                  <div className="flex justify-between text-[10px] text-[#1A1A1A]/70 pt-1">
                    <span>{product.popularQty}</span>
                    <span className="text-[#EC008C] font-bold uppercase">{product.typicalTurnaround}</span>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-2 flex gap-2">
                    <button
                      onClick={() => handleOpenSpec(product)}
                      id={`btn-details-${product.id}`}
                      className="flex-1 py-2 px-2 bg-[#F7F4EE] hover:bg-[#1A1A1A] hover:text-white border border-[#B8B2A7] text-[11px] font-mono font-bold uppercase tracking-wider text-center transition-colors"
                    >
                      Specs
                    </button>
                    <button
                      onClick={() => handleStartQuote(product)}
                      id={`btn-quote-${product.id}`}
                      className="py-2 px-3 bg-[#1A1A1A] hover:bg-[#00AEEF] hover:text-[#1A1A1A] text-white font-mono text-xs font-bold transition-colors border border-[#1A1A1A]"
                      title="Calculate job cost"
                    >
                      <Sliders className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom Job Callout Strip */}
        <div className="mt-8 p-4 bg-white border border-[#1A1A1A] flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs text-[#1A1A1A]">
          <div className="flex items-center gap-2">
            <RegistrationMark size={14} />
            <span className="font-bold uppercase tracking-wider">
              Need custom die-cutting, spot UV varnish, or non-standard trim dimensions?
            </span>
          </div>
          <a
            href="https://wa.me/254700070949?text=Hi%20Inklab%2C%20I%20have%20a%20custom%20specification%20print%20job"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-[#1A1A1A] text-white hover:bg-[#00AEEF] hover:text-[#1A1A1A] font-bold uppercase tracking-wider transition-colors shrink-0"
          >
            WhatsApp Shop Desk &rarr;
          </a>
        </div>

      </div>

      {/* Product Spec Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/70 backdrop-blur-xs">
          <div
            id="product-spec-modal"
            className="relative w-full max-w-lg bg-white border-2 border-[#1A1A1A] p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-[#B8B2A7] pb-3">
              <div>
                <div className="flex items-center gap-1.5 font-mono text-xs text-[#B8B2A7] uppercase font-bold">
                  <RegistrationMark size={14} />
                  <span>SPECIFICATION MATRIX // {selectedProduct.category}</span>
                </div>
                <h3 className="font-black text-2xl uppercase tracking-tight text-[#1A1A1A]">
                  {selectedProduct.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedProduct(null)}
                className="p-1 border border-[#B8B2A7] bg-[#F7F4EE] hover:bg-[#1A1A1A] hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-3 text-sm text-[#1A1A1A]">
              <p className="leading-relaxed text-[#1A1A1A]/90 font-sans">
                {selectedProduct.description}
              </p>

              <div className="p-3 bg-[#F7F4EE] border border-[#B8B2A7] space-y-2 font-mono text-xs">
                <div>
                  <span className="font-bold text-[#B8B2A7] block text-[10px] uppercase">Format & Bleed</span>
                  <span className="text-[#1A1A1A] font-medium">{selectedProduct.spec}</span>
                </div>
                <div>
                  <span className="font-bold text-[#B8B2A7] block text-[10px] uppercase">Paper Stocks On Floor</span>
                  <ul className="list-disc list-inside text-[#1A1A1A]">
                    {selectedProduct.stocks.map((stock, i) => (
                      <li key={i}>{stock}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span className="font-bold text-[#B8B2A7] block text-[10px] uppercase">Finishes & Binding Options</span>
                  <ul className="list-disc list-inside text-[#1A1A1A]">
                    {selectedProduct.finishes.map((finish, i) => (
                      <li key={i}>{finish}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span className="font-bold text-[#B8B2A7] block text-[10px] uppercase">Production Turnaround</span>
                  <span className="text-[#1A1A1A] font-bold">{selectedProduct.typicalTurnaround}</span>
                </div>
              </div>
            </div>

            {/* Modal Footer CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-2 pt-2 border-t border-[#B8B2A7]">
              <button
                onClick={() => handleStartQuote(selectedProduct)}
                className="w-full sm:flex-1 py-3 bg-[#1A1A1A] text-white font-mono text-xs font-bold uppercase tracking-wider border border-[#1A1A1A] hover:bg-[#00AEEF] hover:text-[#1A1A1A] transition-colors"
              >
                Configure In Spec Matrix
              </button>
              <a
                href={`https://wa.me/254700070949?text=Hi%20Inklab%2C%20I%20need%20a%20quote%20for%20${encodeURIComponent(selectedProduct.name)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-4 py-3 bg-white border border-[#1A1A1A] font-mono text-xs font-bold uppercase tracking-wider text-[#1A1A1A] hover:bg-[#F7F4EE] transition-colors flex items-center justify-center gap-1.5"
              >
                <MessageCircle className="w-4 h-4 text-[#00AEEF]" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

