import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, ArrowRight } from 'lucide-react';
import { SurfaceItem } from '../data/surfaces';
import { SurfaceSpecimenVisual } from './SurfaceSpecimenVisual';

interface SpecDrawerProps {
  item: SurfaceItem | null;
  onClose: () => void;
  onEstimateMaterial: (item: SurfaceItem) => void;
  onRequestSample: (item: SurfaceItem, finishName: string) => void;
}

export const SpecDrawer: React.FC<SpecDrawerProps> = ({
  item,
  onClose,
  onEstimateMaterial,
  onRequestSample,
}) => {
  const [selectedFinishIdx, setSelectedFinishIdx] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setSelectedFinishIdx(0);
    setImgError(false);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  const activeFinish = item?.finishes[selectedFinishIdx] ?? item?.finishes[0];

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key={item.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="spec-drawer-title"
        >
          {/* Backdrop */}
          <div
            onClick={onClose}
            className="fixed inset-0 bg-[#181816]/45"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[540px] bg-[#F7F5F0] border-l border-[#E2DDD5] h-full overflow-y-auto flex flex-col justify-between"
          >
            <div>
              {/* Drawer Header */}
              <div className="sticky top-0 z-20 bg-[#F7F5F0] border-b border-[#E2DDD5] px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
                <p className="text-[12px] font-medium text-[#5C5A55] truncate">
                  Technical Specification Sheet <span aria-hidden="true">·</span> {item.category}
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close specifications drawer"
                  className="p-2 border border-[#E2DDD5] text-[#181816] hover:bg-[#181816] hover:text-[#F7F5F0] transition-colors duration-150 rounded-none cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="p-4 sm:p-6 lg:p-8 space-y-6 sm:space-y-8">
                {/* Media Preview */}
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFECE6] border border-[#E2DDD5]">
                  {item.imageUrl && !imgError ? (
                    <img
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover rounded-none"
                    />
                  ) : (
                    <SurfaceSpecimenVisual
                      type={item.specimenType ?? 'statuario'}
                      title={item.title}
                    />
                  )}
                </div>

                {/* Title & Rate */}
                <div>
                  <h2
                    id="spec-drawer-title"
                    className="font-serif text-[28px] sm:text-[32px] font-medium leading-[1.12] text-[#181816]"
                  >
                    {item.title}
                  </h2>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#5C5A55]">
                    {item.summary}
                  </p>
                  <div className="mt-4 pt-4 border-t border-[#E2DDD5] flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-[13px] text-[#5C5A55]">
                      Turnkey Installed Rate
                    </span>
                    <span className="text-[18px] sm:text-[20px] font-semibold text-[#181816] tabular-nums">
                      ${item.priceMin} – ${item.priceMax} / {item.unitLabel}
                    </span>
                  </div>
                </div>

                {/* Finish Options Selector */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-[13px] font-medium text-[#181816]">
                      Select Architectural Finish
                    </span>
                    {activeFinish && (
                      <span className="text-[12px] text-[#5C5A55] tabular-nums">
                        {activeFinish.name} ({activeFinish.code})
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                    {item.finishes.map((finish, index) => {
                      const isSelected = index === selectedFinishIdx;
                      return (
                        <button
                          key={finish.code}
                          type="button"
                          onClick={() => setSelectedFinishIdx(index)}
                          className={`p-3 text-left border rounded-none transition-colors duration-150 cursor-pointer flex sm:block items-center gap-3 ${
                            isSelected
                              ? 'border-[#181816] bg-[#EFECE6]'
                              : 'border-[#E2DDD5] bg-transparent hover:border-[#9A5B36]'
                          }`}
                        >
                          <div
                            className="w-8 h-8 sm:w-full sm:h-6 border border-[#181816]/15 sm:mb-2 shrink-0"
                            style={{ backgroundColor: finish.swatchHex }}
                          />
                          <div>
                            <p className="text-[12px] font-medium text-[#181816] leading-tight">
                              {finish.name}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[#5C5A55] tabular-nums">
                              {finish.code}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Technical Specs Table */}
                <div>
                  <h3 className="font-serif text-[20px] font-medium text-[#181816] mb-3">
                    Architectural Specifications
                  </h3>
                  <dl className="border-t border-[#E2DDD5] divide-y divide-[#E2DDD5] text-[13px]">
                    <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-[#5C5A55]">Thickness / Build</dt>
                      <dd className="text-[#181816] font-medium sm:text-right tabular-nums">
                        {item.specs.thickness}
                      </dd>
                    </div>
                    <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-[#5C5A55]">Slip Resistance</dt>
                      <dd className="text-[#181816] font-medium sm:text-right tabular-nums">
                        {item.specs.slipResistance}
                      </dd>
                    </div>
                    <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-[#5C5A55]">Core &amp; Performance</dt>
                      <dd className="text-[#181816] font-medium sm:text-right tabular-nums">
                        {item.specs.absorptionOrCore}
                      </dd>
                    </div>
                    <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-[#5C5A55]">Installation Turnaround</dt>
                      <dd className="text-[#181816] font-medium sm:text-right tabular-nums">
                        {item.specs.turnaround}
                      </dd>
                    </div>
                    <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-[#5C5A55]">Warranty Coverage</dt>
                      <dd className="text-[#181816] font-medium sm:text-right tabular-nums">
                        {item.specs.warranty}
                      </dd>
                    </div>
                    <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-[#5C5A55]">Primary Applications</dt>
                      <dd className="text-[#181816] font-medium sm:text-right">
                        {item.specs.application}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>

            {/* Sticky Drawer Action Footer */}
            <div className="sticky bottom-0 bg-[#EFECE6] border-t border-[#E2DDD5] p-4 sm:p-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => onEstimateMaterial(item)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1E352F] text-[#F7F5F0] text-[13px] font-medium rounded-none hover:bg-[#181816] transition-colors duration-150 cursor-pointer"
              >
                Estimate This Material
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => onRequestSample(item, activeFinish?.name ?? '')}
                className="flex-1 px-5 py-3 border border-[#181816] bg-transparent text-[#181816] text-[13px] font-medium rounded-none hover:bg-[#F7F5F0] transition-colors duration-150 cursor-pointer"
              >
                Book Site Sample
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
