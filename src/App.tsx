import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesGrid } from './components/ServicesGrid';
import { Differentiators } from './components/Differentiators';
import { SocialProof } from './components/SocialProof';
import { AvailabilityStrip } from './components/AvailabilityStrip';
import { CoverageLocation } from './components/CoverageLocation';
import { SampleGallery } from './components/SampleGallery';
import { QuoteCalculator } from './components/QuoteCalculator';
import { ContactFinal } from './components/ContactFinal';
import { Footer } from './components/Footer';
import { PrintProduct } from './types';

export default function App() {
  const [selectedProductForQuote, setSelectedProductForQuote] = useState<PrintProduct | null>(null);

  const handleSelectProduct = (product: PrintProduct) => {
    setSelectedProductForQuote(product);
  };

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#1A1A1A] flex flex-col font-sans selection:bg-[#00AEEF] selection:text-[#1A1A1A]">
      {/* 1. Sticky Navigation Header */}
      <Navbar />

      <main className="flex-1">
        {/* 2. Hero Section: Real press visual & CMYK registration alignment motion */}
        <Hero />

        {/* 3. Services Grid: 12 Real Production Categories Styled Like Proof Sheets */}
        <ServicesGrid onSelectProductForQuote={handleSelectProduct} />

        {/* 4. Differentiators: In-House Press, Physical Walk-in Proofing, Direct Contact */}
        <Differentiators />

        {/* 5. Social Proof: 4.8 Rating from 26 Reviews & Verified Quotes */}
        <SocialProof />

        {/* 6. Availability Strip: Single, Non-Repeated Live Hours & Open State */}
        <AvailabilityStrip />

        {/* 7. Coverage & Location: Globe View Plaza 1st Floor F3, off Khoja Roundabout */}
        <CoverageLocation />

        {/* 8. Gallery: Loose Fan-of-Samples Finished Archive */}
        <SampleGallery />

        {/* 9. Interactive Spec & Quote Estimator */}
        <QuoteCalculator initialProduct={selectedProductForQuote} />

        {/* 10. Contact & Prepress Preparation Checklist */}
        <ContactFinal />
      </main>

      {/* 11. Comprehensive Production Footer */}
      <Footer />
    </div>
  );
}
