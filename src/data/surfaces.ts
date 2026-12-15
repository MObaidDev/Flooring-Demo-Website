export type DemoModeId =
  | 'full-service'
  | 'tile-marble'
  | 'epoxy-flooring'
  | 'interior-fitout';

export type SurfaceCategory =
  | 'All Systems'
  | 'Porcelain & Marble'
  | 'Hardwood & SPC Flooring'
  | 'Metallic & Industrial Epoxy'
  | 'WPC Wall Panels & Interiors';

export interface DemoPreset {
  id: DemoModeId;
  label: string;
  headline: string;
  description: string;
  featuredCaption: string;
  heroImage: string;
  heroImageAlt: string;
  defaultCategory: SurfaceCategory;
  defaultEstimatorSurfaceId: string;
}

export interface SurfaceFinish {
  name: string;
  swatchHex: string;
  code: string;
}

export interface SurfaceItem {
  id: string;
  title: string;
  category: Exclude<SurfaceCategory, 'All Systems'>;
  specLine: string;
  summary: string;
  priceMin: number;
  priceMax: number;
  unitLabel: string;
  imageUrl?: string;
  specimenType?: 'statuario' | 'epdm';
  imageAlt: string;
  finishes: SurfaceFinish[];
  specs: {
    thickness: string;
    slipResistance: string;
    absorptionOrCore: string;
    turnaround: string;
    warranty: string;
    application: string;
  };
}

export interface EstimatorSurfaceConfig {
  id: string;
  label: string;
  shortLabel: string;
  supplyMinPerSqFt: number;
  supplyMaxPerSqFt: number;
  installMinPerSqFt: number;
  installMaxPerSqFt: number;
  sqFtPerDay: number;
  basePrepDays: number;
  wastagePct: number;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  location: string;
  category: string;
  areaSqFt: string;
  duration: string;
  imageUrl: string;
  imageAlt: string;
  quote: string;
  clientName: string;
  clientRole: string;
}

export const HERO_IMG_TRAVERTINE = '/src/assets/images/hero_travertine_oak_1797344838766.jpg';
export const IMG_CALACATTA = '/src/assets/images/surface_calacatta_marble_1797344838118.jpg';
export const IMG_HERRINGBONE = '/src/assets/images/surface_herringbone_spc_1797344839352.jpg';
export const IMG_METALLIC_EPOXY = '/src/assets/images/surface_metallic_epoxy_1797344840006.jpg';
export const IMG_FLUTED_WPC = '/src/assets/images/surface_fluted_wpc_1797344839221.jpg';
export const IMG_BEFORE_SUBFLOOR = '/src/assets/images/before_raw_subfloor_1797344839585.jpg';

export const DEMO_PRESETS: DemoPreset[] = [
  {
    id: 'full-service',
    label: 'Full-Service Surfaces',
    headline: 'Precision Surfaces for Modern Architecture.',
    description:
      'From imported large-format porcelain slabs and natural honed marble to waterproof SPC hardwood, seamless metallic epoxy, and acoustic wall paneling—supplied and executed turnkey for enduring spaces.',
    featuredCaption: 'Featured: Honed Travertine & European Oak Herringbone',
    heroImage: HERO_IMG_TRAVERTINE,
    heroImageAlt: 'Sunlit minimalist living gallery with honed travertine slab flooring and European oak herringbone wall paneling',
    defaultCategory: 'All Systems',
    defaultEstimatorSurfaceId: 'porcelain',
  },
  {
    id: 'tile-marble',
    label: 'Tile & Marble',
    headline: 'Monolithic Stone & Porcelain Craftsmanship.',
    description:
      'Bookmatched Italian porcelain slabs, honed Statuario marble, and precision laser-leveled substrate preparation engineered for seamless zero-lippage residential and hospitality floors.',
    featuredCaption: 'Featured: Bookmatched Calacatta Gold Porcelain & Honed Marble',
    heroImage: IMG_CALACATTA,
    heroImageAlt: 'Bookmatched Calacatta Gold porcelain slabs across floor and feature wall',
    defaultCategory: 'Porcelain & Marble',
    defaultEstimatorSurfaceId: 'marble',
  },
  {
    id: 'epoxy-flooring',
    label: 'Epoxy & Flooring',
    headline: 'Seamless Resins & Architectural Flooring.',
    description:
      'High-build 3D metallic epoxy systems, AC5 waterproof herringbone SPC planks, and commercial PU/EPDM surfacing engineered for high-traffic galleries, lofts, and flagship retail.',
    featuredCaption: 'Featured: Bronze-Charcoal Seamless Metallic Epoxy & Smoked Oak SPC',
    heroImage: IMG_METALLIC_EPOXY,
    heroImageAlt: 'Seamless dark bronze and charcoal metallic epoxy floor in an architectural gallery loft',
    defaultCategory: 'Metallic & Industrial Epoxy',
    defaultEstimatorSurfaceId: 'epoxy',
  },
  {
    id: 'interior-fitout',
    label: 'Interior Fit-Out',
    headline: 'Tactile Wall Systems & Turnkey Interiors.',
    description:
      'Precision-milled fluted WPC acoustic wall cladding, integrated indirect millwork, and coordinated stone-to-timber transitions delivered under single-point site supervision.',
    featuredCaption: 'Featured: Fluted Walnut Acoustic WPC Cladding & Limestone',
    heroImage: IMG_FLUTED_WPC,
    heroImageAlt: 'Fluted walnut WPC acoustic wall paneling wrapping a residential study with recessed architectural lighting',
    defaultCategory: 'WPC Wall Panels & Interiors',
    defaultEstimatorSurfaceId: 'wpc',
  },
];

export const CATALOG_CATEGORIES: SurfaceCategory[] = [
  'All Systems',
  'Porcelain & Marble',
  'Hardwood & SPC Flooring',
  'Metallic & Industrial Epoxy',
  'WPC Wall Panels & Interiors',
];

export const SURFACE_CATALOG: SurfaceItem[] = [
  {
    id: 'calacatta-gold-porcelain',
    title: 'Calacatta Gold Porcelain Slabs',
    category: 'Porcelain & Marble',
    specLine: '1200 × 2400mm · 9mm Rectified · Bookmatched',
    summary: 'Full-body Italian sintered porcelain slabs with warm amber veining for monolithic floors and seamless feature walls.',
    priceMin: 16,
    priceMax: 24,
    unitLabel: 'sq. ft.',
    imageUrl: IMG_CALACATTA,
    imageAlt: 'Bookmatched Calacatta Gold porcelain slabs installed on floor and wall',
    finishes: [
      { name: 'Silk Honed Matte', swatchHex: '#EAE5DB', code: 'CG-HM01' },
      { name: 'Natural Vein Satin', swatchHex: '#DFD6C7', code: 'CG-VS02' },
      { name: 'Lappato Semi-Polish', swatchHex: '#F3EFE8', code: 'CG-LP03' },
    ],
    specs: {
      thickness: '9.0 mm Full-Body Rectified',
      slipResistance: 'R10 (DIN 51130) Matte',
      absorptionOrCore: '< 0.08% Water Absorption (ISO 10545-3)',
      turnaround: '5 – 7 Working Days (Supply & Set)',
      warranty: '10-Year Structural & Lippage Warranty',
      application: 'Living Galleries, Kitchens, Hotel Lobbies, Wet Areas',
    },
  },
  {
    id: 'herringbone-waterproof-spc',
    title: 'Herringbone Waterproof SPC',
    category: 'Hardwood & SPC Flooring',
    specLine: '8mm Rigid Core · 0.7mm Wear Layer · AC5 Rated',
    summary: 'Precision-milled European smoked oak aesthetics over a 100% waterproof limestone-polymer acoustic core.',
    priceMin: 11,
    priceMax: 16,
    unitLabel: 'sq. ft.',
    imageUrl: IMG_HERRINGBONE,
    imageAlt: 'Smoked European oak herringbone waterproof SPC plank flooring',
    finishes: [
      { name: 'Smoked Umber Oak', swatchHex: '#634E3C', code: 'HB-SU04' },
      { name: 'Raw Nordic Limed Oak', swatchHex: '#BFA98E', code: 'HB-RN02' },
      { name: 'Fumed Espresso Walnut', swatchHex: '#46372C', code: 'HB-FE07' },
    ],
    specs: {
      thickness: '8.0 mm Total (6.5mm SPC + 1.5mm IXPE Pad)',
      slipResistance: 'R10 Embossed-in-Register Grain',
      absorptionOrCore: '100% Waterproof Rigid Calcium-Polymer Core',
      turnaround: '2 – 4 Working Days (Zero-Dust Click Lock)',
      warranty: '15-Year Residential / 10-Year Commercial',
      application: 'Residences, Executive Suites, Boutiques, Basements',
    },
  },
  {
    id: 'seamless-metallic-epoxy',
    title: '3D Seamless Metallic Epoxy',
    category: 'Metallic & Industrial Epoxy',
    specLine: '3.2mm Multi-Coat · 100% Solids Resin · UV Urethane',
    summary: 'Hand-troweled mineral pigment resin system yielding zero grout joints, mirror depth, and chemical abrasion resistance.',
    priceMin: 14,
    priceMax: 22,
    unitLabel: 'sq. ft.',
    imageUrl: IMG_METALLIC_EPOXY,
    imageAlt: 'Seamless dark bronze and charcoal metallic epoxy floor in loft gallery',
    finishes: [
      { name: 'Burnished Bronze Charcoal', swatchHex: '#4A3B31', code: 'ME-BC01' },
      { name: 'Liquid Slate Pewter', swatchHex: '#595C5E', code: 'ME-LS05' },
      { name: 'Warm Travertine Pearl', swatchHex: '#C7BFB2', code: 'ME-TP08' },
    ],
    specs: {
      thickness: '3.2 mm 4-Coat Vapor-Barrier Build',
      slipResistance: 'R10 with Micro-Grip Aliphatic Topcoat',
      absorptionOrCore: '8,500 psi Compressive Strength (ASTM C579)',
      turnaround: '4 – 6 Days Including Diamond Grind & Cure',
      warranty: '10-Year Non-Delamination & UV Stability',
      application: 'Art Galleries, Lofts, Showrooms, Luxury Garages',
    },
  },
  {
    id: 'fluted-wpc-acoustic-panels',
    title: 'Fluted WPC Acoustic Wall Panels',
    category: 'WPC Wall Panels & Interiors',
    specLine: '24mm Profile Depth · NRC 0.75 Felt · Termite-Proof',
    summary: 'Architectural vertical slat cladding combining composite walnut stability with acoustic felt backing for curved or planar walls.',
    priceMin: 13,
    priceMax: 19,
    unitLabel: 'sq. ft.',
    imageUrl: IMG_FLUTED_WPC,
    imageAlt: 'Fluted walnut WPC acoustic wall panels with warm grazing illumination',
    finishes: [
      { name: 'Architectural Walnut', swatchHex: '#6B4830', code: 'WP-AW01' },
      { name: 'Natural Teak Fluted', swatchHex: '#9C734B', code: 'WP-NT03' },
      { name: 'Charred Ash Slate', swatchHex: '#353431', code: 'WP-CA09' },
    ],
    specs: {
      thickness: '24.0 mm (15mm WPC Slat + 9mm Acoustic PET)',
      slipResistance: 'Class B1 Fire Retardant Rated (ASTM E84)',
      absorptionOrCore: '0.75 NRC Sound Absorption · Moisture Proof',
      turnaround: '2 – 3 Working Days (Concealed Clip System)',
      warranty: '10-Year Colorfast & Anti-Warp Warranty',
      application: 'Studies, Reception Walls, Acoustic Ceilings, Headboards',
    },
  },
  {
    id: 'honed-statuario-marble',
    title: 'Honed Statuario Marble',
    category: 'Porcelain & Marble',
    specLine: '20mm Quarry Slab · Carrara Origin · Vacuum Resined',
    summary: 'Authentic Italian architectural marble cut to custom slab modules, diamond-honed for soft low-glare luminance and sealed.',
    priceMin: 28,
    priceMax: 42,
    unitLabel: 'sq. ft.',
    specimenType: 'statuario',
    imageAlt: 'Architectural material specimen plate of Honed Statuario Marble with natural mineral veining and 20mm slab profile',
    finishes: [
      { name: 'Velvet Honed Carrara', swatchHex: '#F0EDE7', code: 'SM-VH01' },
      { name: 'Acid-Washed Satin', swatchHex: '#E5E1D9', code: 'SM-AW02' },
      { name: 'Bookmatched Polish', swatchHex: '#F7F5F0', code: 'SM-BP04' },
    ],
    specs: {
      thickness: '20.0 mm Calibrated Natural Slab',
      slipResistance: 'R9 Velvet Honed / R10 Leathered Option',
      absorptionOrCore: 'Penetrating Fluoropolymer Sealer Treated',
      turnaround: '7 – 10 Working Days (CNC Cut & Wet Grind)',
      warranty: '10-Year Installation & Sealer Program',
      application: 'Foyers, Hearth Surrounds, Master Baths, Stair Treads',
    },
  },
  {
    id: 'commercial-epdm-pu-flooring',
    title: 'Commercial EPDM & PU Flooring',
    category: 'Metallic & Industrial Epoxy',
    specLine: '6mm Cushion System · Seamless Elastomeric · Low-VOC',
    summary: 'Heavy-duty polyurethane and EPDM micro-granule seamless surfacing calibrated for acoustic dampening and impact resilience.',
    priceMin: 12,
    priceMax: 18,
    unitLabel: 'sq. ft.',
    specimenType: 'epdm',
    imageAlt: 'Technical cross-section plate of Commercial EPDM and PU seamless flooring system',
    finishes: [
      { name: 'Obsidian Mineral Speckle', swatchHex: '#2C2C29', code: 'EP-OM01' },
      { name: 'Limestone Terrazzo Fleck', swatchHex: '#B8B2A6', code: 'EP-LT03' },
      { name: 'Deep Forest Slate', swatchHex: '#1E352F', code: 'EP-DF06' },
    ],
    specs: {
      thickness: '6.0 mm (4mm Rubber Mat + 2mm Self-Leveling PU)',
      slipResistance: 'R11 High-Traction Matte Aliphatic Seal',
      absorptionOrCore: '19 dB Impact Sound Reduction (ISO 10140)',
      turnaround: '4 – 5 Working Days',
      warranty: '10-Year Commercial Wear & Seam Warranty',
      application: 'Wellness Studios, Clinics, Corporate Corridors, Labs',
    },
  },
];

export const ESTIMATOR_SURFACES: EstimatorSurfaceConfig[] = [
  {
    id: 'porcelain',
    label: 'Porcelain Tiles & Slabs',
    shortLabel: 'Tiles',
    supplyMinPerSqFt: 11,
    supplyMaxPerSqFt: 16,
    installMinPerSqFt: 6,
    installMaxPerSqFt: 9,
    sqFtPerDay: 380,
    basePrepDays: 2,
    wastagePct: 10,
  },
  {
    id: 'spc',
    label: 'Wooden / SPC Flooring',
    shortLabel: 'Wooden / SPC',
    supplyMinPerSqFt: 7,
    supplyMaxPerSqFt: 11,
    installMinPerSqFt: 4,
    installMaxPerSqFt: 6,
    sqFtPerDay: 550,
    basePrepDays: 1,
    wastagePct: 10,
  },
  {
    id: 'epoxy',
    label: 'Metallic Epoxy System',
    shortLabel: 'Metallic Epoxy',
    supplyMinPerSqFt: 8,
    supplyMaxPerSqFt: 13,
    installMinPerSqFt: 6,
    installMaxPerSqFt: 9,
    sqFtPerDay: 650,
    basePrepDays: 3,
    wastagePct: 10,
  },
  {
    id: 'marble',
    label: 'Natural Honed Marble',
    shortLabel: 'Marble',
    supplyMinPerSqFt: 19,
    supplyMaxPerSqFt: 29,
    installMinPerSqFt: 9,
    installMaxPerSqFt: 13,
    sqFtPerDay: 240,
    basePrepDays: 3,
    wastagePct: 10,
  },
  {
    id: 'wpc',
    label: 'Fluted WPC Wall Panels',
    shortLabel: 'Wall Panels',
    supplyMinPerSqFt: 9,
    supplyMaxPerSqFt: 13,
    installMinPerSqFt: 4,
    installMaxPerSqFt: 6,
    sqFtPerDay: 420,
    basePrepDays: 1,
    wastagePct: 10,
  },
];

export const PROJECT_SHOWCASES: ProjectCaseStudy[] = [
  {
    id: 'villa-meridiana',
    title: 'Villa Meridiana Residence',
    location: 'Lincoln Park, Chicago',
    category: 'Porcelain & Marble',
    areaSqFt: '4,200 Sq. Ft.',
    duration: '14-Day Execution',
    imageUrl: IMG_CALACATTA,
    imageAlt: 'Villa Meridiana Residence featuring bookmatched Calacatta Gold porcelain slabs and floating staircase',
    quote:
      'Their laser-leveled substrate work eliminated every lippage joint across our forty-foot living span. The bookmatched vein alignment reads like a single carved monolith.',
    clientName: 'Elena Vance, AIA',
    clientRole: 'Principal Architect, Vance & Partners',
  },
  {
    id: 'kanso-executive-study',
    title: 'Kanso Executive Study & Reception',
    location: 'West Loop, Chicago',
    category: 'WPC Wall Panels & Interiors',
    areaSqFt: '2,850 Sq. Ft.',
    duration: '9-Day Turnkey Fit-Out',
    imageUrl: IMG_FLUTED_WPC,
    imageAlt: 'Kanso Executive Study with curved fluted walnut WPC acoustic wall paneling and honed limestone flooring',
    quote:
      'Wrapping the radiused conference core in fluted walnut WPC solved room reverberation immediately while preserving clean architectural sightlines.',
    clientName: 'Marcus Chen',
    clientRole: 'Managing Partner, Kanso Capital',
  },
];
