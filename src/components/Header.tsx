import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { DEMO_PRESETS, DemoModeId } from '../data/surfaces';

interface HeaderProps {
  demoMode: DemoModeId;
  onSelectDemoMode: (mode: DemoModeId) => void;
  onBookSiteVisit: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  demoMode,
  onSelectDemoMode,
  onBookSiteVisit,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Non-sticky Architectural Pitch Utility Bar */}
      <div className="bg-[#EFECE6] border-b border-[#E2DDD5] text-[12px] text-[#5C5A55]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 w-full sm:w-auto">
            <span className="font-medium text-[#181816] whitespace-nowrap shrink-0">
              Demo Mode:
            </span>
            <div
              className="grid grid-cols-2 sm:inline-flex items-stretch border border-[#E2DDD5] bg-[#F7F5F0]"
              role="group"
              aria-label="Live Pitch Demo Mode"
            >
              {DEMO_PRESETS.map((preset) => {
                const isActive = preset.id === demoMode;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onSelectDemoMode(preset.id)}
                    aria-pressed={isActive}
                    className={`px-2.5 sm:px-3 py-1.5 sm:py-1 text-[11px] sm:text-[12px] font-medium whitespace-nowrap truncate transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#9A5B36] ${
                      isActive
                        ? 'bg-[#181816] text-[#F7F5F0]'
                        : 'text-[#5C5A55] hover:text-[#181816] hover:bg-[#EFECE6]/70'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>
          <span className="hidden xl:inline text-[12px] text-[#5C5A55] whitespace-nowrap shrink-0">
            Showroom &amp; Architectural Trade Desk · Chicago
          </span>
        </div>
      </div>

      {/* Sticky 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#F7F5F0]/95 backdrop-blur-sm border-b border-[#E2DDD5]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#top"
            className="font-serif text-[22px] sm:text-[26px] font-semibold tracking-[0.14em] text-[#181816] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A5B36]"
          >
            AURELIA
          </a>

          {/* Zone 2: Desktop Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8 text-[14px] font-medium text-[#5C5A55]"
          >
            <a
              href="#collections"
              className="py-1 hover:text-[#181816] border-b border-transparent hover:border-[#9A5B36] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Collections
            </a>
            <a
              href="#installations"
              className="py-1 hover:text-[#181816] border-b border-transparent hover:border-[#9A5B36] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Installations
            </a>
            <a
              href="#estimator"
              className="py-1 hover:text-[#181816] border-b border-transparent hover:border-[#9A5B36] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Estimator
            </a>
            <a
              href="#showroom"
              className="py-1 hover:text-[#181816] border-b border-transparent hover:border-[#9A5B36] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Showroom
            </a>
          </nav>

          {/* Zone 3: Primary Action (+ Mobile Menu Toggle on small viewports) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onBookSiteVisit}
              className="px-3.5 sm:px-5 py-2 sm:py-2.5 bg-[#181816] text-[#F7F5F0] text-[12px] sm:text-[13px] font-medium tracking-wide rounded-none hover:bg-[#1E352F] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A5B36]"
            >
              Book Site Visit
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden p-2 border border-[#E2DDD5] bg-[#F7F5F0] text-[#181816] rounded-none hover:border-[#181816] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" strokeWidth={1.5} />
              ) : (
                <Menu className="w-4 h-4" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="md:hidden border-t border-[#E2DDD5] bg-[#F7F5F0] px-4 py-3 grid grid-cols-2 gap-2"
          >
            <button
              type="button"
              onClick={() => handleMobileNavClick('collections')}
              className="py-2.5 px-3 text-left text-[13px] font-medium text-[#181816] border border-[#E2DDD5] bg-[#EFECE6]/50 hover:border-[#181816] rounded-none"
            >
              Collections
            </button>
            <button
              type="button"
              onClick={() => handleMobileNavClick('installations')}
              className="py-2.5 px-3 text-left text-[13px] font-medium text-[#181816] border border-[#E2DDD5] bg-[#EFECE6]/50 hover:border-[#181816] rounded-none"
            >
              Installations
            </button>
            <button
              type="button"
              onClick={() => handleMobileNavClick('estimator')}
              className="py-2.5 px-3 text-left text-[13px] font-medium text-[#181816] border border-[#E2DDD5] bg-[#EFECE6]/50 hover:border-[#181816] rounded-none"
            >
              Estimator
            </button>
            <button
              type="button"
              onClick={() => handleMobileNavClick('showroom')}
              className="py-2.5 px-3 text-left text-[13px] font-medium text-[#181816] border border-[#E2DDD5] bg-[#EFECE6]/50 hover:border-[#181816] rounded-none"
            >
              Showroom
            </button>
          </nav>
        )}
      </header>
    </>
  );
};
