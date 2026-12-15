import React from 'react';

interface SurfaceSpecimenVisualProps {
  type: 'statuario' | 'epdm';
  title: string;
}

export const SurfaceSpecimenVisual: React.FC<SurfaceSpecimenVisualProps> = ({
  type,
  title,
}) => {
  if (type === 'statuario') {
    return (
      <div
        className="relative w-full h-full bg-[#F3F0EA] overflow-hidden flex flex-col justify-between p-6 select-none"
        role="img"
        aria-label={title}
      >
        {/* Architectural Carrara / Statuario Vein Mineral Texture SVG */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 600 450"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="statuarioBase" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F5F3EE" />
              <stop offset="55%" stopColor="#EDE9E0" />
              <stop offset="100%" stopColor="#E5E0D5" />
            </linearGradient>
          </defs>
          <rect width="600" height="450" fill="url(#statuarioBase)" />
          {/* Primary diagonal mineral veins */}
          <path
            d="M -20 380 C 90 310, 140 240, 260 190 C 350 150, 420 85, 620 20"
            fill="none"
            stroke="#8B867E"
            strokeWidth="3.2"
            strokeOpacity="0.45"
          />
          <path
            d="M -10 392 C 110 325, 165 258, 275 212 C 365 174, 445 100, 620 42"
            fill="none"
            stroke="#A59F95"
            strokeWidth="1.5"
            strokeOpacity="0.55"
          />
          <path
            d="M 120 460 C 200 370, 290 310, 390 250 C 470 200, 530 140, 620 90"
            fill="none"
            stroke="#9A5B36"
            strokeWidth="1.2"
            strokeOpacity="0.28"
          />
          <path
            d="M 40 120 C 130 135, 195 165, 280 200 C 340 225, 430 295, 540 460"
            fill="none"
            stroke="#7C776F"
            strokeWidth="2"
            strokeOpacity="0.28"
          />
          <path
            d="M 0 210 C 80 185, 160 140, 240 60 C 275 25, 310 5, 350 -10"
            fill="none"
            stroke="#9B958B"
            strokeWidth="1.4"
            strokeOpacity="0.35"
          />
          {/* Subtle calibrated slab joint grid */}
          <line x1="300" y1="0" x2="300" y2="450" stroke="#D8D2C7" strokeWidth="1" />
          <line x1="0" y1="225" x2="600" y2="225" stroke="#D8D2C7" strokeWidth="1" />
        </svg>

        {/* Top Slab Calibration Index */}
        <div className="relative z-10 flex items-center justify-between text-[11px] font-medium tracking-wider text-[#5C5A55] tabular-nums">
          <span>QUARRY PLATE · CARRARA</span>
          <span>20MM CALIBRATED SLAB</span>
        </div>

        {/* Architectural Slab Section Profile Diagram */}
        <div className="relative z-10 bg-[#F7F5F0]/90 border border-[#E2DDD5] p-3.5 max-w-[260px]">
          <p className="text-[11px] font-medium text-[#181816] mb-2">
            Section Profile · Honed Finish
          </p>
          <div className="space-y-1.5 text-[11px] text-[#5C5A55] tabular-nums">
            <div className="flex items-center justify-between border-b border-[#E2DDD5] pb-1">
              <span>Top Sealant</span>
              <span>Fluoropolymer</span>
            </div>
            <div className="flex items-center justify-between border-b border-[#E2DDD5] pb-1">
              <span>Stone Core</span>
              <span>20mm Statuario</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Mesh Back</span>
              <span>Epoxy Reinforced</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // EPDM & PU Multi-Layer Commercial Surface Specimen
  return (
    <div
      className="relative w-full h-full bg-[#242624] overflow-hidden flex flex-col justify-between p-6 select-none"
      role="img"
      aria-label={title}
    >
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 600 450"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <pattern id="epdmSpeckle" width="48" height="48" patternUnits="userSpaceOnUse">
            <rect width="48" height="48" fill="#232624" />
            <circle cx="8" cy="10" r="1.4" fill="#6F746E" opacity="0.55" />
            <circle cx="22" cy="7" r="1.1" fill="#9A5B36" opacity="0.45" />
            <circle cx="38" cy="15" r="1.6" fill="#C4BEB2" opacity="0.4" />
            <circle cx="14" cy="27" r="1.2" fill="#545A55" opacity="0.65" />
            <circle cx="31" cy="30" r="1.5" fill="#D9D4C9" opacity="0.35" />
            <circle cx="43" cy="40" r="1.1" fill="#9A5B36" opacity="0.4" />
            <circle cx="19" cy="43" r="1.4" fill="#7D827B" opacity="0.5" />
          </pattern>
        </defs>
        <rect width="600" height="450" fill="url(#epdmSpeckle)" />
        {/* Architectural light sweep */}
        <polygon points="0,0 420,0 180,450 0,450" fill="#1E352F" opacity="0.28" />
      </svg>

      <div className="relative z-10 flex items-center justify-between text-[11px] font-medium tracking-wider text-[#C7C2B8] tabular-nums">
        <span>ACOUSTIC PU · EPDM</span>
        <span>6MM CUSHION SYSTEM</span>
      </div>

      {/* Multi-layer architectural cross section */}
      <div className="relative z-10 bg-[#181816]/92 border border-[#3E3D39] p-3.5 max-w-[270px] text-[#F7F5F0]">
        <p className="text-[11px] font-medium mb-2.5 text-[#EFECE6]">
          4-Layer Elastomeric Build
        </p>
        <div className="space-y-1.5 text-[11px] text-[#C7C2B8] tabular-nums">
          <div className="flex items-center gap-2">
            <span className="w-3 h-1.5 bg-[#9A5B36] shrink-0" />
            <span>0.3mm Aliphatic Matte Seal</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-2 bg-[#4A544F] shrink-0" />
            <span>2.0mm Self-Leveling PU</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-2.5 bg-[#323431] shrink-0" />
            <span>4.0mm EPDM Acoustic Mat</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-1.5 bg-[#6E6C66] shrink-0" />
            <span>Moisture Vapor Primer</span>
          </div>
        </div>
      </div>
    </div>
  );
};
