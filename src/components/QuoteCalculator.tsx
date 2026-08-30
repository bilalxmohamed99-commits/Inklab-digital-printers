import React, { useState } from 'react';
import { PRINT_PRODUCTS } from '../data/printData';
import { PrintProduct } from '../types';
import { RegistrationMark } from './RegistrationMark';
import { ColorBar } from './ColorBar';
import { Sliders, MessageCircle, FileText, Send, Check } from 'lucide-react';

interface QuoteCalculatorProps {
  initialProduct?: PrintProduct | null;
}

export const QuoteCalculator: React.FC<QuoteCalculatorProps> = ({ initialProduct }) => {
  const [selectedProductId, setSelectedProductId] = useState<string>(initialProduct?.id || 'flyers');
  const [quantity, setQuantity] = useState<number>(500);
  const [selectedStock, setSelectedStock] = useState<string>('150gsm Silk Art Paper');
  const [selectedFinish, setSelectedFinish] = useState<string>('Standard Precision Trim');
  const [turnaroundSpeed, setTurnaroundSpeed] = useState<'standard' | 'express'>('standard');
  const [clientNotes, setClientNotes] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const currentProduct = PRINT_PRODUCTS.find(p => p.id === selectedProductId) || PRINT_PRODUCTS[0];

  const stockOptions = [
    '80gsm - 100gsm Bond Paper',
    '115gsm - 135gsm Gloss Text',
    '150gsm - 170gsm Silk Art Paper',
    '250gsm Premium Art Card',
    '300gsm Heavy Cardstock',
    '350gsm Heavy Cover Board',
    'Self-Adhesive Gloss Vinyl'
  ];

  const finishOptions = [
    'Standard Precision Trim',
    'Matte Thermal Lamination',
    'High Gloss Lamination',
    'Saddle-Stitch Booklet Binding',
    'Perfect Binding (Spine Glued)',
    'Spot UV Varnish Highlight',
    'Die-Cut / Creasing Fold'
  ];

  // Helper to generate pre-formatted WhatsApp text
  const generateWhatsAppMessage = () => {
    const text = `Hi Inklab Digital Printers (Globe View Plaza),
I would like to request a quote:
• Item: ${currentProduct.name}
• Quantity: ${quantity} copies/sheets
• Paper Stock: ${selectedStock}
• Finishing: ${selectedFinish}
• Turnaround: ${turnaroundSpeed === 'express' ? 'Express / Priority' : 'Standard 24h'}
${clientNotes ? `• Additional Notes: ${clientNotes}` : ''}

Please confirm pricing and file submission instructions. Thank you!`;
    return encodeURIComponent(text);
  };

  const handleCopySpec = () => {
    const text = `Inklab Print Job Spec:
- Product: ${currentProduct.name}
- Quantity: ${quantity}
- Stock: ${selectedStock}
- Finish: ${selectedFinish}
- Urgency: ${turnaroundSpeed}`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="quote" className="py-14 sm:py-20 border-b border-[#B8B2A7] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="border border-[#B8B2A7] p-6 bg-[#F7F4EE] mb-8">
          <div className="flex items-center gap-2 font-mono text-xs text-[#1A1A1A]/70 mb-1">
            <RegistrationMark size={14} />
            <span className="font-bold text-[#00AEEF]">ESTIMATE CONFIGURATOR // IN-HOUSE SPEC DOCKET</span>
          </div>
          <h2 className="font-black text-2xl sm:text-4xl uppercase tracking-tight text-[#1A1A1A]">
            Job Spec & Order Estimator
          </h2>
          <p className="text-sm sm:text-base text-[#1A1A1A]/90 mt-1 max-w-2xl font-medium">
            Select paper weights, quantities, and finishes. Generate an instant pre-formatted WhatsApp job docket to send directly to our production desk for immediate turnaround.
          </p>
        </div>

        {/* 2-Column Tool Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Controls Form (Left 7 cols) */}
          <div className="lg:col-span-7 bg-white border border-[#B8B2A7] p-6 space-y-6">
            
            {/* 1. Product Selection */}
            <div>
              <label htmlFor="product-select" className="block font-mono text-xs font-bold text-[#1A1A1A] mb-2 uppercase">
                01. Select Production Item ({PRINT_PRODUCTS.length} Available)
              </label>
              <select
                id="product-select"
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                className="w-full p-3 bg-[#F7F4EE] border border-[#1A1A1A] font-mono text-xs sm:text-sm text-[#1A1A1A] focus:outline-none"
              >
                {PRINT_PRODUCTS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — [{p.category.toUpperCase()}]
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Quantity Slider & Quick Presets */}
            <div>
              <div className="flex justify-between items-center mb-2 font-mono text-xs">
                <label htmlFor="quantity-input" className="font-bold text-[#1A1A1A] uppercase">
                  02. Order Quantity: <span className="text-[#00AEEF] font-bold text-sm">{quantity.toLocaleString()} units</span>
                </label>
                <span className="text-[#B8B2A7] text-[11px] font-bold">{currentProduct.popularQty}</span>
              </div>
              
              <input
                id="quantity-input"
                type="range"
                min="25"
                max="5000"
                step="25"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full accent-[#1A1A1A] cursor-pointer"
              />

              {/* Quantity Preset Buttons */}
              <div className="flex flex-wrap gap-1.5 mt-2 font-mono text-xs">
                {[50, 100, 250, 500, 1000, 2500].map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setQuantity(q)}
                    className={`px-2.5 py-1 border text-xs font-bold uppercase transition-colors ${
                      quantity === q
                        ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                        : 'bg-white text-[#1A1A1A] border-[#B8B2A7] hover:border-[#1A1A1A]'
                    }`}
                  >
                    {q} pcs
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Paper Stock Selection */}
            <div>
              <label htmlFor="stock-select" className="block font-mono text-xs font-bold text-[#1A1A1A] mb-2 uppercase">
                03. Paper Stock Weight (GSM)
              </label>
              <select
                id="stock-select"
                value={selectedStock}
                onChange={(e) => setSelectedStock(e.target.value)}
                className="w-full p-3 bg-[#F7F4EE] border border-[#1A1A1A] font-mono text-xs sm:text-sm text-[#1A1A1A] focus:outline-none"
              >
                {stockOptions.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            {/* 4. Finishing & Binding */}
            <div>
              <label htmlFor="finish-select" className="block font-mono text-xs font-bold text-[#1A1A1A] mb-2 uppercase">
                04. Finishing & Lamination
              </label>
              <select
                id="finish-select"
                value={selectedFinish}
                onChange={(e) => setSelectedFinish(e.target.value)}
                className="w-full p-3 bg-[#F7F4EE] border border-[#1A1A1A] font-mono text-xs sm:text-sm text-[#1A1A1A] focus:outline-none"
              >
                {finishOptions.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>

            {/* 5. Production Turnaround Priority */}
            <div>
              <span className="block font-mono text-xs font-bold text-[#1A1A1A] mb-2 uppercase">
                05. Turnaround Protocol
              </span>
              <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                <button
                  type="button"
                  onClick={() => setTurnaroundSpeed('standard')}
                  className={`p-3 border text-left transition-colors ${
                    turnaroundSpeed === 'standard'
                      ? 'bg-[#F7F4EE] border-2 border-[#1A1A1A] text-[#1A1A1A]'
                      : 'bg-white border border-[#B8B2A7] text-[#1A1A1A]/70'
                  }`}
                >
                  <span className="font-bold block uppercase">Standard Turnaround</span>
                  <span className="text-[11px] text-[#B8B2A7] font-bold">24 to 48 Hours</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTurnaroundSpeed('express')}
                  className={`p-3 border text-left transition-colors ${
                    turnaroundSpeed === 'express'
                      ? 'bg-[#F7F4EE] border-2 border-[#EC008C] text-[#1A1A1A]'
                      : 'bg-white border border-[#B8B2A7] text-[#1A1A1A]/70'
                  }`}
                >
                  <span className="font-bold text-[#EC008C] block uppercase">Express Priority</span>
                  <span className="text-[11px] text-[#B8B2A7] font-bold">Walk-in Hard Proof</span>
                </button>
              </div>
            </div>

            {/* 6. Custom Notes */}
            <div>
              <label htmlFor="client-notes" className="block font-mono text-xs font-bold text-[#1A1A1A] mb-1 uppercase">
                06. Custom Dimension / Finishing Notes
              </label>
              <input
                id="client-notes"
                type="text"
                value={clientNotes}
                onChange={(e) => setClientNotes(e.target.value)}
                placeholder="e.g. Need 4 pages stapled, delivery to Westlands, or custom trim dimensions"
                className="w-full p-2.5 bg-[#F7F4EE] border border-[#B8B2A7] text-xs font-mono text-[#1A1A1A] focus:border-[#1A1A1A] focus:outline-none"
              />
            </div>

          </div>

          {/* Spec Summary Card (Right 5 cols) */}
          <div className="lg:col-span-5 bg-white border-2 border-[#1A1A1A] p-6 space-y-5">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#B8B2A7] pb-3">
              <div className="flex items-center gap-1.5 font-mono text-xs text-[#1A1A1A]/70 font-bold">
                <RegistrationMark size={14} />
                <span>PRINT DOCKET SUMMARY</span>
              </div>
              <ColorBar variant="blocks" />
            </div>

            {/* Selected Product Title */}
            <div>
              <span className="font-mono text-[10px] text-[#B8B2A7] uppercase tracking-widest block font-bold">
                CONFIGURED ITEM
              </span>
              <h3 className="font-black text-2xl uppercase tracking-tight text-[#1A1A1A]">
                {currentProduct.name}
              </h3>
              <p className="text-xs text-[#1A1A1A]/70 font-mono mt-0.5">
                {currentProduct.spec}
              </p>
            </div>

            {/* Detailed Spec Readout */}
            <div className="p-4 bg-[#F7F4EE] border border-[#B8B2A7] space-y-2 font-mono text-xs">
              <div className="flex justify-between border-b border-[#B8B2A7]/40 pb-1.5">
                <span className="text-[#B8B2A7] font-bold">VOLUME:</span>
                <span className="font-bold text-[#1A1A1A]">{quantity.toLocaleString()} pcs</span>
              </div>
              <div className="flex justify-between border-b border-[#B8B2A7]/40 pb-1.5">
                <span className="text-[#B8B2A7] font-bold">PAPER:</span>
                <span className="font-bold text-[#1A1A1A] text-right truncate max-w-[180px]">{selectedStock}</span>
              </div>
              <div className="flex justify-between border-b border-[#B8B2A7]/40 pb-1.5">
                <span className="text-[#B8B2A7] font-bold">FINISH:</span>
                <span className="font-bold text-[#1A1A1A] text-right truncate max-w-[180px]">{selectedFinish}</span>
              </div>
              <div className="flex justify-between border-b border-[#B8B2A7]/40 pb-1.5">
                <span className="text-[#B8B2A7] font-bold">PRESS:</span>
                <span className="font-bold text-[#00AEEF]">In-House Digital Production</span>
              </div>
              <div className="flex justify-between pt-0.5">
                <span className="text-[#B8B2A7] font-bold">PROOFING:</span>
                <span className="font-bold text-[#EC008C]">Walk-in Hard Copy Ready</span>
              </div>
            </div>

            {/* Direct WhatsApp Action Button */}
            <div className="space-y-2 pt-2">
              <a
                href={`https://wa.me/254700070949?text=${generateWhatsAppMessage()}`}
                target="_blank"
                rel="noopener noreferrer"
                id="btn-send-whatsapp-quote"
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-[#1A1A1A] hover:bg-[#00AEEF] hover:text-[#1A1A1A] text-white font-mono font-bold text-xs uppercase tracking-wider border border-[#1A1A1A] transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#00AEEF] group-hover:text-[#1A1A1A]" />
                <span>Send Job Spec via WhatsApp</span>
              </a>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleCopySpec}
                  className="flex-1 py-2 px-3 bg-[#F7F4EE] hover:bg-[#1A1A1A] hover:text-white border border-[#B8B2A7] font-mono text-xs font-bold uppercase tracking-wider text-[#1A1A1A] flex items-center justify-center gap-1.5 transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <FileText className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy Summary'}</span>
                </button>
                <a
                  href="tel:0700070949"
                  className="py-2 px-3 bg-[#F7F4EE] hover:bg-[#1A1A1A] hover:text-white border border-[#B8B2A7] font-mono text-xs font-bold uppercase tracking-wider text-[#1A1A1A] flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>0700 070949</span>
                </a>
              </div>
            </div>

            {/* Prepress guarantee footnote */}
            <div className="pt-2 border-t border-[#B8B2A7]/50 font-mono text-[10px] text-[#B8B2A7] font-bold">
              * Exact quotes confirmed on file inspection at Globe View Plaza Room F3. No hidden plate surcharges.
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
