import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, Sparkles, ChevronRight, Heart } from 'lucide-react';

interface NavbarProps {
  onOpenAiAssistant: () => void;
  onOpenConsultation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenAiAssistant,
  onOpenConsultation,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-nav py-3.5 shadow-sm'
          : 'bg-[#FAF9F6]/60 backdrop-blur-md py-5 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo with Custom Logo Image */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('hero');
            }}
            className="group flex items-center space-x-3.5 focus:outline-none"
            id="brand-logo-link"
          >
            <div className="w-11 h-11 rounded-full overflow-hidden border border-[#C5A059]/50 shadow-sm bg-[#FAF9F6] p-0.5 flex items-center justify-center shrink-0 group-hover:border-[#C5A059] group-hover:shadow-md transition-all">
              <img
                src="https://i.imgur.com/sfI8I85.jpeg"
                alt="Your Era Logo"
                className="w-full h-full object-cover rounded-full"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-normal tracking-wide text-[#1A1A1A] leading-none uppercase">
                Your Era
              </span>
              <span className="text-[10px] uppercase tracking-[0.28em] text-[#8C8275] font-bold mt-1">
                Living Well at Home
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8 text-xs font-semibold uppercase tracking-wider text-[#4A453E]" id="desktop-nav">
            <button
              onClick={() => scrollTo('hero')}
              className="hover:text-[#C5A059] transition-colors py-1 cursor-pointer"
              id="nav-home"
            >
              Home
            </button>
            <button
              onClick={() => scrollTo('services')}
              className="hover:text-[#C5A059] transition-colors py-1 cursor-pointer"
              id="nav-services"
            >
              Your Support
            </button>
            <button
              onClick={() => scrollTo('about')}
              className="hover:text-[#C5A059] transition-colors py-1 cursor-pointer"
              id="nav-about"
            >
              Your RN Team
            </button>
            <button
              onClick={() => scrollTo('resources')}
              className="hover:text-[#C5A059] transition-colors py-1 cursor-pointer"
              id="nav-resources"
            >
              Funding & Guides
            </button>
            <button
              onClick={() => scrollTo('contact')}
              className="hover:text-[#C5A059] transition-colors py-1 cursor-pointer"
              id="nav-contact"
            >
              Let’s Talk
            </button>
          </nav>

          {/* Right Action CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4" id="nav-actions">
            <a
              href="tel:+61421906041"
              className="flex items-center space-x-2 text-xs font-semibold text-[#1A1A1A] bg-[#F5F2ED] hover:bg-[#EAE7DF] px-3.5 py-2.5 rounded-full transition-colors border border-[#E5E2D9]"
              id="phone-cta-link"
            >
              <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>+61 421 906 041</span>
            </a>
            <button
              onClick={onOpenConsultation}
              className="px-6 py-2.5 border border-[#2D2D2D] rounded-full text-xs font-semibold uppercase tracking-widest text-[#2D2D2D] hover:bg-[#2D2D2D] hover:text-white transition-all cursor-pointer"
              id="consultation-cta-btn"
            >
              Start Your New Era
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#18181B] hover:bg-[#F5F2EC] transition-colors"
              aria-label="Toggle menu"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF9F6] border-b border-[#E8E4DC] px-6 pt-4 pb-6 shadow-xl animate-in slide-in-from-top-4 duration-200" id="mobile-menu-drawer">
          <div className="flex flex-col space-y-3 font-medium text-[#27272A]">
            <button
              onClick={() => scrollTo('hero')}
              className="text-left py-2 text-base hover:text-[#C5A059]"
              id="mobile-nav-home"
            >
              Home
            </button>
            <button
              onClick={() => scrollTo('services')}
              className="text-left py-2 text-base hover:text-[#C5A059]"
              id="mobile-nav-services"
            >
              Your Support
            </button>
            <button
              onClick={() => scrollTo('about')}
              className="text-left py-2 text-base hover:text-[#C5A059]"
              id="mobile-nav-about"
            >
              Your RN Team
            </button>
            <button
              onClick={() => scrollTo('resources')}
              className="text-left py-2 text-base hover:text-[#C5A059]"
              id="mobile-nav-resources"
            >
              Funding & Guides
            </button>
            <button
              onClick={() => scrollTo('contact')}
              className="text-left py-2 text-base hover:text-[#C5A059]"
              id="mobile-nav-contact"
            >
              Let’s Talk
            </button>

            <div className="pt-4 border-t border-[#E0D9CC] flex flex-col space-y-3">
              <a
                href="tel:+61421906041"
                className="flex items-center justify-center space-x-2 py-3 rounded-full bg-[#F5F2EC] text-[#18181B] font-semibold text-sm border border-[#E0D9CC]"
                id="mobile-phone-link"
              >
                <Phone className="w-4 h-4 text-[#B8860B]" />
                <span>Call +61 421 906 041</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                className="w-full py-3 rounded-full bg-[#18181B] text-white font-semibold text-sm shadow-md"
                id="mobile-consultation-btn"
              >
                Start Your New Era
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
