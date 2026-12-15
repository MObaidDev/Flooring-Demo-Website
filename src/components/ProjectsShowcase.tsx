import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import {
  IMG_BEFORE_SUBFLOOR,
  IMG_METALLIC_EPOXY,
  PROJECT_SHOWCASES,
} from '../data/surfaces';

export const ProjectsShowcase: React.FC = () => {
  const [sliderPos, setSliderPos] = useState<number>(52);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePositionFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(4, Math.min(96, Math.round(pct))));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <section id="installations" className="py-12 sm:py-16 lg:py-24 bg-[#F7F5F0]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Title */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 pb-8 sm:pb-10 border-b border-[#E2DDD5]">
          <div>
            <h2 className="font-serif text-[clamp(1.85rem,3.2vw,3rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#181816] text-balance">
              Selected Installations &amp; Surface Transformations
            </h2>
            <p className="mt-3 text-[14px] sm:text-[15px] leading-[1.6] text-[#5C5A55] max-w-[60ch]">
              Documented residential villas, architectural galleries, and commercial offices executed by our in-house stone setters, epoxy technicians, and millwork crews.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSliderPos(12)}
              className="px-3 py-1.5 text-[12px] font-medium border border-[#E2DDD5] text-[#5C5A55] hover:border-[#181816] hover:text-[#181816] rounded-none transition-colors cursor-pointer"
            >
              Raw Subfloor
            </button>
            <button
              type="button"
              onClick={() => setSliderPos(50)}
              className="px-3 py-1.5 text-[12px] font-medium border border-[#E2DDD5] text-[#5C5A55] hover:border-[#181816] hover:text-[#181816] rounded-none transition-colors cursor-pointer"
            >
              50 / 50 Split
            </button>
            <button
              type="button"
              onClick={() => setSliderPos(88)}
              className="px-3 py-1.5 text-[12px] font-medium border border-[#E2DDD5] text-[#5C5A55] hover:border-[#181816] hover:text-[#181816] rounded-none transition-colors cursor-pointer"
            >
              Finished Epoxy
            </button>
          </div>
        </div>

        {/* Interactive Before & After Comparison Feature */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pb-12 sm:pb-14 border-b border-[#E2DDD5]">
          <div className="lg:col-span-8">
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative aspect-[4/3] w-full overflow-hidden border border-[#E2DDD5] bg-[#EFECE6] select-none cursor-ew-resize touch-none"
              role="region"
              aria-label="Before and after metallic epoxy transformation comparison"
            >
              {/* After Image (Full background) */}
              <img
                src={IMG_METALLIC_EPOXY}
                alt="Completed 3D seamless metallic epoxy gallery floor in bronze-charcoal"
                referrerPolicy="no-referrer"
                draggable={false}
                className="absolute inset-0 w-full h-full object-cover rounded-none"
              />

              {/* Before Image (Clipped cleanly by sliderPos) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img
                  src={IMG_BEFORE_SUBFLOOR}
                  alt="Raw concrete subfloor slab prior to diamond grinding and metallic epoxy pour"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover rounded-none"
                />
              </div>

              {/* Corner Labels (non-overlapping on mobile) */}
              <span className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 px-2.5 sm:px-3 py-1 bg-[#181816]/85 text-[#F7F5F0] text-[10px] sm:text-[11px] font-medium tracking-wide pointer-events-none">
                Before <span className="hidden sm:inline">· Raw Concrete Slab</span>
              </span>
              <span className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 px-2.5 sm:px-3 py-1 bg-[#181816]/85 text-[#F7F5F0] text-[10px] sm:text-[11px] font-medium tracking-wide pointer-events-none">
                After <span className="hidden sm:inline">· Seamless Metallic Epoxy</span>
              </span>

              {/* Vertical Divider Line & Handle */}
              <div
                className="absolute top-0 bottom-0 z-20 w-[2px] bg-[#F7F5F0] pointer-events-none"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 bg-[#181816] text-[#F7F5F0] border border-[#F7F5F0] flex items-center justify-center">
                  <MoveHorizontal className="w-4 h-4" strokeWidth={1.5} />
                </div>
              </div>
            </div>

            {/* Accessible Keyboard Range Input Sync */}
            <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
              <span className="text-[12px] text-[#5C5A55]">
                Drag comparison handle across floor plane
              </span>
              <input
                type="range"
                aria-label="Adjust before and after comparison slider"
                min={4}
                max={96}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="aurelia-slider w-full sm:w-44"
              />
            </div>
          </div>

          {/* Right Narrative & Client Testimonial */}
          <div className="lg:col-span-4 flex flex-col justify-between py-1">
            <div>
              <p className="text-[12px] text-[#5C5A55] tabular-nums">
                Fulton Market, Chicago <span aria-hidden="true">·</span> 3,600 Sq. Ft. <span aria-hidden="true">·</span> 6-Day Pour
              </p>
              <h3 className="mt-3 font-serif text-[26px] sm:text-[30px] font-medium leading-[1.15] text-[#181816]">
                Atelier 14 Gallery Subfloor Transformation
              </h3>
              <p className="mt-4 text-[14px] sm:text-[15px] leading-[1.65] text-[#5C5A55]">
                Diamond-ground an uneven 1930s warehouse concrete deck, sealed hairline expansion joints with high-modulus polyurea, and poured a 3.2mm burnished bronze metallic epoxy system rated for heavy sculpture rigging.
              </p>
            </div>

            <blockquote className="mt-6 sm:mt-8 pt-6 border-t border-[#E2DDD5]">
              <p className="font-serif italic text-[19px] sm:text-[20px] leading-[1.45] text-[#181816]">
                “We went from dusty spalled concrete to a monolithic satin-bronze floor in six days flat. Lighting reflections across the gallery now elevate every exhibition.”
              </p>
              <footer className="mt-4 text-[13px]">
                <span className="font-medium text-[#181816]">Soren Lindqvist</span>
                <span className="text-[#5C5A55]"> · Gallery Director, Atelier 14</span>
              </footer>
            </blockquote>
          </div>
        </div>

        {/* 2-Column Asymmetric Architectural Case Study Gallery */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {PROJECT_SHOWCASES.map((project, index) => (
            <article
              key={project.id}
              className={index === 0 ? 'lg:col-span-7' : 'lg:col-span-5'}
            >
              <div className="aspect-[4/3] w-full overflow-hidden border border-[#E2DDD5] bg-[#EFECE6]">
                <img
                  src={project.imageUrl}
                  alt={project.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-none"
                />
              </div>

              <div className="mt-5">
                <p className="text-[12px] text-[#5C5A55] tabular-nums">
                  {project.location} <span aria-hidden="true">·</span> {project.areaSqFt}{' '}
                  <span aria-hidden="true">·</span> {project.duration}
                </p>
                <h3 className="mt-2 font-serif text-[24px] sm:text-[26px] font-medium leading-[1.2] text-[#181816]">
                  {project.title}
                </h3>
                <blockquote className="mt-4 pt-4 border-t border-[#E2DDD5]">
                  <p className="text-[14px] leading-[1.65] text-[#5C5A55]">
                    “{project.quote}”
                  </p>
                  <footer className="mt-3 text-[12px]">
                    <span className="font-medium text-[#181816]">
                      {project.clientName}
                    </span>
                    <span className="text-[#5C5A55]"> · {project.clientRole}</span>
                  </footer>
                </blockquote>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
