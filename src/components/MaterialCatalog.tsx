import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  CATALOG_CATEGORIES,
  SURFACE_CATALOG,
  SurfaceCategory,
  SurfaceItem,
} from '../data/surfaces';
import { SurfaceSpecimenVisual } from './SurfaceSpecimenVisual';

interface MaterialCatalogProps {
  activeCategory: SurfaceCategory;
  onSelectCategory: (category: SurfaceCategory) => void;
  onInspectItem: (item: SurfaceItem) => void;
}

export const MaterialCatalog: React.FC<MaterialCatalogProps> = ({
  activeCategory,
  onSelectCategory,
  onInspectItem,
}) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredItems =
    activeCategory === 'All Systems'
      ? SURFACE_CATALOG
      : SURFACE_CATALOG.filter((item) => item.category === activeCategory);

  return (
    <section
      id="collections"
      className="py-12 sm:py-16 lg:py-24 bg-[#F7F5F0]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 pb-6 sm:pb-8">
          <div>
            <h2 className="font-serif text-[clamp(1.85rem,3.2vw,3rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#181816] text-balance">
              Curated Surface Systems
            </h2>
            <p className="mt-3 text-[14px] sm:text-[15px] text-[#5C5A55] max-w-[60ch]">
              Architectural-grade flooring, stone slabs, and interior wall assemblies calibrated for supply-only trade procurement or turnkey installation.
            </p>
          </div>
          <p className="text-[13px] text-[#5C5A55] tabular-nums shrink-0">
            Showing {filteredItems.length} of {SURFACE_CATALOG.length} systems
          </p>
        </div>

        {/* Wrapping Filter Tab Bar (zero horizontal scrollbar on mobile) */}
        <div
          className="flex flex-wrap items-center gap-2 pb-6 sm:pb-8"
          role="tablist"
          aria-label="Filter surface categories"
        >
          {CATALOG_CATEGORIES.map((category) => {
            const isSelected = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectCategory(category)}
                className={`px-3.5 sm:px-4 py-2 sm:py-2.5 text-[12px] sm:text-[13px] font-medium rounded-none border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A5B36] ${
                  isSelected
                    ? 'bg-[#181816] text-[#F7F5F0] border-[#181816]'
                    : 'bg-transparent text-[#5C5A55] border-[#E2DDD5] hover:border-[#181816] hover:text-[#181816]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 3-Column Architectural Grid separated by 1px hairline dividers */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E2DDD5]">
          {filteredItems.map((item, idx) => {
            const hasImage = Boolean(item.imageUrl) && !failedImages[item.id];
            return (
              <motion.article
                key={`${activeCategory}-${item.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.22,
                  delay: Math.min(idx * 0.03, 0.15),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="border-r border-b border-[#E2DDD5] p-5 sm:p-6 lg:p-8 flex flex-col justify-between bg-[#F7F5F0] group"
              >
                <div>
                  {/* 4:3 Sharp-Edged Media Frame */}
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFECE6] mb-5">
                    {hasImage ? (
                      <img
                        src={item.imageUrl}
                        alt={item.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="w-full h-full object-cover rounded-none transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      />
                    ) : (
                      <SurfaceSpecimenVisual
                        type={item.specimenType ?? 'statuario'}
                        title={item.title}
                      />
                    )}
                  </div>

                  {/* Unboxed Metadata Line */}
                  <p className="text-[12px] text-[#5C5A55] tabular-nums">
                    {item.category} <span aria-hidden="true">·</span> {item.specLine}
                  </p>

                  {/* Item Title & Summary */}
                  <h3 className="mt-2 font-serif text-[22px] sm:text-[24px] font-medium leading-[1.2] text-[#181816]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[#5C5A55]">
                    {item.summary}
                  </p>
                </div>

                {/* Price Baseline & Inspect Specs Action */}
                <div className="mt-6 pt-5 border-t border-[#E2DDD5] flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 sm:gap-4">
                  <div>
                    <span className="block text-[11px] text-[#5C5A55]">
                      Installed Estimate
                    </span>
                    <span className="text-[15px] sm:text-[16px] font-semibold text-[#181816] tabular-nums">
                      ${item.priceMin} – ${item.priceMax} / {item.unitLabel}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onInspectItem(item)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-[12px] font-medium text-[#181816] border border-[#181816] rounded-none hover:bg-[#181816] hover:text-[#F7F5F0] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A5B36]"
                  >
                    Inspect Specs
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
