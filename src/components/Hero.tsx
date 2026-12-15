import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import { DemoPreset } from '../data/surfaces';
import { SurfaceSpecimenVisual } from './SurfaceSpecimenVisual';

interface HeroProps {
  preset: DemoPreset;
}

export const Hero: React.FC<HeroProps> = ({ preset }) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [preset.heroImage]);

  return (
    <section
      id="top"
      className="border-b border-[#E2DDD5] bg-[#F7F5F0]"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Column (45% equivalent: 5 of 12 cols) */}
        <div className="lg:col-span-5 px-4 sm:px-6 lg:px-12 py-10 sm:py-12 lg:py-16 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E2DDD5]">
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={preset.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                <h1 className="font-serif text-[clamp(2.25rem,4.2vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#181816] text-balance">
                  {preset.headline}
                </h1>
                <p className="mt-5 sm:mt-6 text-[15px] lg:text-[16px] leading-[1.65] text-[#5C5A55] max-w-[52ch]">
                  {preset.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href="#collections"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#181816] text-[#F7F5F0] text-[13px] font-medium tracking-wide rounded-none hover:bg-[#1E352F] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A5B36]"
              >
                Explore Material Catalog
                <ArrowDownRight className="w-4 h-4" strokeWidth={1.5} />
              </a>
              <a
                href="#estimator"
                className="inline-flex items-center justify-center px-6 py-3.5 bg-transparent text-[#181816] border border-[#181816] text-[13px] font-medium tracking-wide rounded-none hover:bg-[#EFECE6] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A5B36]"
              >
                Calculate Project Cost
              </a>
            </div>
          </div>

          {/* 3-Column Horizontal Stat Strip separated by vertical hairlines */}
          <div className="mt-10 sm:mt-12 pt-7 sm:pt-8 border-t border-[#E2DDD5] grid grid-cols-3">
            <div className="pr-2.5 sm:pr-4">
              <p className="font-serif text-[20px] sm:text-[26px] lg:text-[32px] font-medium leading-none text-[#181816] tabular-nums whitespace-nowrap">
                12+ Years
              </p>
              <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-[12px] leading-[1.35] text-[#5C5A55]">
                Craftsmanship
              </p>
            </div>
            <div className="px-2.5 sm:px-4 border-l border-[#E2DDD5]">
              <p className="font-serif text-[20px] sm:text-[26px] lg:text-[32px] font-medium leading-none text-[#181816] tabular-nums whitespace-nowrap">
                450+
              </p>
              <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-[12px] leading-[1.35] text-[#5C5A55]">
                Commercial &amp; Residential Projects
              </p>
            </div>
            <div className="pl-2.5 sm:pl-4 border-l border-[#E2DDD5]">
              <p className="font-serif text-[20px] sm:text-[26px] lg:text-[32px] font-medium leading-none text-[#181816] tabular-nums whitespace-nowrap">
                10-Year
              </p>
              <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-[12px] leading-[1.35] text-[#5C5A55]">
                Installation Warranty
              </p>
            </div>
          </div>
        </div>

        {/* Right Column (55% equivalent: 7 of 12 cols) */}
        <div className="lg:col-span-7 flex flex-col bg-[#EFECE6]">
          <div className="relative flex-1 aspect-[4/3] lg:aspect-auto lg:min-h-[600px] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={preset.heroImage}
                initial={{ opacity: 0.75, scale: 1.01 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.75 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full lg:absolute lg:inset-0"
              >
                {!imgError ? (
                  <img
                    src={preset.heroImage}
                    alt={preset.heroImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover rounded-none"
                  />
                ) : (
                  <SurfaceSpecimenVisual type="statuario" title={preset.featuredCaption} />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Minimal Bottom Caption Bar */}
          <div className="px-4 sm:px-6 lg:px-8 py-3.5 bg-[#F7F5F0] border-t border-[#E2DDD5] flex flex-wrap items-center justify-between gap-2 sm:gap-4">
            <p className="text-[12px] sm:text-[13px] font-medium text-[#181816]">
              {preset.featuredCaption}
            </p>
            <span className="text-[11px] sm:text-[12px] text-[#5C5A55] tabular-nums">
              ASTM &amp; DIN Certified Supply
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
