import React, { useState, useEffect } from 'react';
import { MessageCircle, Phone, Menu, X, MapPin } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      id="main-nav-header"
      className={`sticky top-0 z-50 transition-all duration-150 border-b border-[#B8B2A7] ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-xs' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          
          {/* Geometric CMYK Brand Motif & Name */}
          <a
            href="#"
            id="brand-logo-link"
            className="flex items-center gap-3 group focus-visible:outline-none"
            aria-label="Inklab Digital Printers Home"
          >
            {/* Multi-layered interlocking square registration mark */}
            <div className="relative w-8 h-8 flex items-center justify-center shrink-0">
              <div className="absolute inset-0 border border-[#00AEEF] transition-transform group-hover:scale-110 duration-200"></div>
              <div className="absolute inset-0 border border-[#EC008C] rotate-45 transition-transform group-hover:rotate-90 duration-300"></div>
              <div className="absolute inset-0 border border-[#FFF200] -rotate-45 transition-transform group-hover:-rotate-90 duration-300"></div>
              <div className="absolute inset-[10px] bg-[#1A1A1A] rounded-full"></div>
            </div>

            <div className="flex flex-col">
              <span className="font-black text-lg sm:text-xl tracking-tighter uppercase leading-none text-[#1A1A1A]">
                Inklab<span className="text-[#EC008C]">.</span>Digital
              </span>
              <span className="font-mono text-[9px] tracking-widest text-[#B8B2A7] uppercase font-bold mt-0.5">
                PRESS FLOOR // NAIROBI
              </span>
            </div>
          </a>

          {/* Desktop Navigation Data Grid Links */}
          <nav className="hidden lg:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-[#1A1A1A]">
            <a
              href="#services"
              id="nav-link-services"
              className="hover:text-[#00AEEF] transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#00AEEF] after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
            >
              Services
            </a>
            <a
              href="#differentiators"
              id="nav-link-process"
              className="hover:text-[#EC008C] transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#EC008C] after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
            >
              Equipment
            </a>
            <a
              href="#gallery"
              id="nav-link-samples"
              className="hover:text-[#FFF200] hover:text-black transition-colors py-1"
            >
              Proofs
            </a>
            <a
              href="#location"
              id="nav-link-location"
              className="hover:text-[#00AEEF] transition-colors py-1 flex items-center gap-1"
            >
              <MapPin className="w-3 h-3 text-[#00AEEF]" />
              Location
            </a>
            <a
              href="#quote"
              id="nav-link-quote"
              className="hover:text-[#EC008C] transition-colors py-1"
            >
              Spec Matrix
            </a>
          </nav>

          {/* Right Status & Direct Contact */}
          <div className="hidden sm:flex items-center gap-5">
            <span className="text-[10px] font-mono bg-[#1A1A1A] text-white px-2.5 py-1 font-bold tracking-wider uppercase">
              OPEN UNTIL 9PM
            </span>
            <div className="text-right border-l border-[#B8B2A7]/60 pl-4">
              <p className="text-[10px] font-bold text-[#B8B2A7] leading-none uppercase tracking-widest">
                Direct Line
              </p>
              <a
                href="tel:0700070949"
                className="font-bold text-sm text-[#1A1A1A] hover:text-[#00AEEF] transition-colors font-mono"
              >
                0700 070949
              </a>
            </div>
            <a
              href="https://wa.me/254700070949?text=Hi%20Inklab%20Printers%2C%20I%20have%20a%20print%20job%20inquiry"
              target="_blank"
              rel="noopener noreferrer"
              id="nav-btn-whatsapp"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono font-bold text-white bg-[#1A1A1A] hover:bg-[#00AEEF] hover:text-[#1A1A1A] uppercase tracking-wider border border-[#1A1A1A] transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#00AEEF] group-hover:text-[#1A1A1A]" />
              <span>WhatsApp File</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href="https://wa.me/254700070949?text=Hi%20Inklab%20Printers%2C%20I%20have%20a%20print%20job%20inquiry"
              target="_blank"
              rel="noopener noreferrer"
              id="mobile-nav-wa-quick"
              className="p-2 text-white bg-[#1A1A1A] border border-[#1A1A1A] hover:bg-[#00AEEF]"
              aria-label="Send WhatsApp message"
            >
              <MessageCircle className="w-4 h-4 text-[#00AEEF]" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-toggle-btn"
              className="p-2 text-[#1A1A1A] border border-[#B8B2A7] bg-white hover:bg-[#F7F4EE]"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div id="mobile-navigation-drawer" className="lg:hidden border-t border-[#B8B2A7] bg-white px-4 py-4 space-y-3 font-mono text-xs">
          <nav className="flex flex-col space-y-1">
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 hover:bg-[#F7F4EE] border-l-2 border-[#00AEEF] font-bold uppercase tracking-wider"
            >
              01 // Services & Specs
            </a>
            <a
              href="#differentiators"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 hover:bg-[#F7F4EE] border-l-2 border-[#EC008C] font-bold uppercase tracking-wider"
            >
              02 // Equipment & Floor
            </a>
            <a
              href="#gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 hover:bg-[#F7F4EE] border-l-2 border-[#FFF200] font-bold uppercase tracking-wider"
            >
              03 // Finished Proofs
            </a>
            <a
              href="#location"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 hover:bg-[#F7F4EE] border-l-2 border-[#1A1A1A] font-bold uppercase tracking-wider"
            >
              04 // Location & Wayfinding
            </a>
            <a
              href="#quote"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 hover:bg-[#F7F4EE] border-l-2 border-[#00AEEF] font-bold uppercase tracking-wider"
            >
              05 // Spec Calculator
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 hover:bg-[#F7F4EE] border-l-2 border-[#B8B2A7] font-bold uppercase tracking-wider"
            >
              06 // Contact Desk
            </a>
          </nav>
          <div className="pt-2 border-t border-[#B8B2A7] flex flex-col gap-2">
            <div className="flex justify-between items-center bg-[#F7F4EE] p-2 border border-[#B8B2A7]">
              <span className="text-[10px] text-[#B8B2A7] uppercase font-bold">STATUS</span>
              <span className="text-[10px] bg-[#1A1A1A] text-white px-2 py-0.5 font-bold">OPEN UNTIL 9PM</span>
            </div>
            <a
              href="tel:0700070949"
              className="flex items-center justify-center gap-2 py-2.5 bg-white border border-[#1A1A1A] font-mono text-xs font-bold uppercase"
            >
              <Phone className="w-3.5 h-3.5" />
              Call Desk: 0700 070949
            </a>
            <a
              href="https://wa.me/254700070949?text=Hi%20Inklab%20Printers%2C%20I%20have%20a%20print%20job%20inquiry"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 bg-[#1A1A1A] text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#00AEEF] hover:text-[#1A1A1A]"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#00AEEF]" />
              Send File on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

