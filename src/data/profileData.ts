export interface MaterialPillar {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  finishes: string[];
  applications: string[];
  swatchHex: string;
}

export interface CollectionCategory {
  id: string;
  code: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  highlights: string[];
  leadTime: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface SectorItem {
  title: string;
  description: string;
  deliverables: string;
}

export interface SignatureProduct {
  id: string;
  code: string;
  name: string;
  collection: string;
  material: string;
  finish: string;
  dimensions: string;
  description: string;
  lifestyleImage: string;
  studioImages: { src: string; label: string }[];
  features: string[];
}

export interface FurnitureRangeItem {
  id: string;
  category: 'TVC & Cabinets' | 'Tables & Stools' | 'Bookshelves' | 'Stands & Mirrors' | 'Pet Furniture';
  name: string;
  material: string;
  description: string;
  image: string;
}

export interface LightingDecorItem {
  id: string;
  category: 'Lamps & Lighting' | 'Sculptural Decor';
  name: string;
  material: string;
  description: string;
  image: string;
}

export const COMPANY_PROFILE = {
  brandName: 'Anjani Arts',
  tagline: 'Bespoke Furniture, Sculptural Lighting & Curated Decor',
  subtitle:
    'Crafting timeless interiors through the marriage of Mango & Acacia hardwoods, natural stone, handwoven cane, and cast brass.',
  established: 'In-House Factory',
  editionLabel: 'Corporate & Trade Profile · 2026 Edition',
  aboutMottoLine1: 'INSPIRED BY NATURE,',
  aboutMottoLine2: 'CRAFTED BY ANJANI ARTS',
  aboutMinimalCopy:
    'Anjani Arts is a premier design and manufacturing house for bespoke furniture, lighting, and decor. From in-house timber seasoning and new product development to precision joinery, polishing, finishing, and packing, we deliver end-to-end craftsmanship under one roof.',
  mission:
    'To elevate everyday spaces with heirloom-grade furniture, warm ambient lighting, and honest natural materials built to age with grace.',
  vision:
    'To be the preferred bespoke manufacturing partner for design-led residential and hospitality spaces across India and global markets.',
  stats: [
    { value: '450+', label: 'Bespoke Projects Delivered' },
    { value: '100%', label: 'In-House R&D & Finishing' },
    { value: '6+', label: 'Core Material Disciplines' },
    { value: '18–45 Days', label: 'Custom Production Cycle' },
  ],
  contact: {
    studioName: 'Anjani Arts Design Studio & Workshop',
    addressLine1: 'Plot 24, Artisans Industrial Enclave, Sitapura / Mansarovar',
    addressLine2: 'Jodhpur, Rajasthan 342012, India',
    phone: '+91 98290 22643',
    email: 'anjaneyaart@gmail.com',
    website: 'www.theanjaniarts.com',
    instagram: '@anjaniarts.studio',
    hours: 'Mon – Sat · 10:00 AM – 7:00 PM IST',
  },
};

export const MATERIAL_PILLARS: MaterialPillar[] = [
  {
    id: 'timber',
    name: 'Mango, Acacia & Solid Hardwoods',
    subtitle: 'Sustainably Sourced Mango Wood, Acacia & Seasoned Teak',
    description:
      'Kiln-dried Mango and Acacia timber prized for rich grain character and structural strength—shaped with mortise-and-tenon joinery, fluted detailing, and hand-rubbed natural oil or matte PU finishes.',
    finishes: ['Natural Mango Grain', 'Smoked Acacia', 'Matte Walnut & Teak'],
    applications: ['Dining Tables', 'Credenzas', 'Bed Frames', 'Lounge Seating'],
    swatchHex: '#7A5438',
  },
  {
    id: 'stone',
    name: 'Natural Stone & Marble',
    subtitle: 'Honed Travertine, Banswara, Makrana & Green Marble',
    description:
      'Precision CNC-cut and hand-honed natural stone slabs paired with Mango, Acacia, or metal bases for monolithic dining, coffee, and console tables.',
    finishes: ['Honed Travertine', 'Leathered Forest Green', 'Satin White Marble'],
    applications: ['Coffee Tables', 'Dining Tops', 'Pedestal Consoles', 'Sculptural Bowls'],
    swatchHex: '#D8CFC2',
  },
  {
    id: 'metal',
    name: 'Cast Brass & Forged Iron',
    subtitle: 'Antique Brass, Brushed Bronze & Powder-Coated Steel',
    description:
      'Sand-cast hardware, turned lamp stems, and slender structural frames finished with living patinas or durable architectural coatings.',
    finishes: ['Burnished Antique Brass', 'Brushed Champagne', 'Matte Charcoal Iron'],
    applications: ['Chandeliers', 'Table Bases', 'Cabinet Inlays', 'Wall Sconces'],
    swatchHex: '#B57C3C',
  },
  {
    id: 'weave',
    name: 'Handwoven Cane, Rattan & Textiles',
    subtitle: 'Natural Rattan Webbing, Bouclé & Handloom Linen',
    description:
      'Breathable artisanal weaves and tactile performance fabrics that soften architectural silhouettes and invite everyday comfort.',
    finishes: ['Open Hexagon Cane', 'Oatmeal Bouclé', 'Raw Belgian Linen'],
    applications: ['Accent Chairs', 'Wardrobe Shutters', 'Lampshades', 'Sofas & Ottomans'],
    swatchHex: '#CBB89D',
  },
];

export const COLLECTIONS: CollectionCategory[] = [
  {
    id: 'furniture',
    code: '01 / FURNITURE',
    title: 'Multi-Material Furniture',
    tagline: 'Timber, Stone, Metal & Weave in Dialogue',
    description:
      'From grand live-edge and marble dining tables to fluted walnut credenzas, cane-back accent chairs, and upholstered lounge seating—each piece is built to exact spatial dimensions.',
    image: '/images/hero-atelier.jpg',
    highlights: [
      'Living: Sofas, Daybeds, Travertine Coffee & Side Tables',
      'Dining: 6-to-14 Seater Tables, Upholstered & Cane Chairs, Sideboards',
      'Bedroom: Platform Beds, Nightstands, Sculptural Vanities',
      'Custom Millwork: Fluted Consoles, Bar Cabinets & Study Desks',
    ],
    leadTime: '3 – 6 Weeks Custom',
  },
  {
    id: 'lighting',
    code: '02 / LIGHTING',
    title: 'Architectural & Sculptural Lighting',
    tagline: 'Warm Ambient Glow Crafted in Brass, Alabaster & Glass',
    description:
      'Statement chandeliers, hand-turned brass floor lamps, pleated linen pendants, and warm alabaster wall sconces engineered for residential and hospitality ambience.',
    image: '/images/lighting-collection.jpg',
    highlights: [
      'Ceiling: Tiered Brass Chandeliers, Woven Cane & Glass Pendants',
      'Table & Floor: Alabaster Column Lamps, Articulated Brass Reading Lamps',
      'Wall: Cast-Bronze Sconces, Bedside Swing-Arm Fixtures',
      'Specs: Warm 2700K–3000K dimmable LED compatibility, UL/CE-ready wiring',
    ],
    leadTime: '2 – 4 Weeks Custom',
  },
  {
    id: 'decor',
    code: '03 / DECOR OBJECTS',
    title: 'Curated Decor & Accent Objects',
    tagline: 'Tactile Finishing Touches for Elevated Spaces',
    description:
      'Hand-carved travertine vessels, cast-brass sculptural bookends, hammered metal mirrors, and matte stoneware accents that complete the architectural narrative.',
    image: '/images/decor-objects.jpg',
    highlights: [
      'Tabletop: Carved Marble Trays, Travertine Pedestal Bowls, Brass Candlesticks',
      'Walls: Arched Brass-Framed Mirrors, Relief Wood & Metal Wall Panels',
      'Vessels: Wheel-Thrown Ceramic Urns & Matte Terracotta Planters',
      'Gifting: Bespoke Corporate & Hospitality Turnkey Styling Kits',
    ],
    leadTime: '1 – 3 Weeks',
  },
];

export const PROCESS_OVERVIEW = {
  eyebrow: 'OUR PROCESS',
  heading: 'From idea to finished piece',
  lead: 'Anjani Arts develops furniture, lighting and décor through considered design and skilled making.',
  heroImage: '/images/process-hero.jpg',
  heroAlt: 'Sunlit solid wood dining table, woven chairs, and sculptural dome pendant by Anjani Arts',
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'DESIGN DIRECTION',
    description: "Define the collection's form, proportions and intended use.",
    image: '/images/process-01-design.jpg',
    alt: 'Hand-drawn furniture pencil sketch with stone and timber swatches',
  },
  {
    step: '02',
    title: 'MATERIAL SELECTION',
    description: 'Choose suitable wood and complementary materials.',
    image: '/images/process-02-materials.jpg',
    alt: 'Curated solid timber blocks, travertine stone, and woven rattan swatches',
  },
  {
    step: '03',
    title: 'SKILLED MAKING',
    description: 'Shape, assemble and refine each component.',
    image: '/images/process-03-making.jpg',
    alt: 'Artisan shaping and turning solid wood on a workshop lathe',
  },
  {
    step: '04',
    title: 'FINISH AND REVIEW',
    description: 'Apply the selected finish and check the finished piece.',
    image: '/images/process-04-finish.jpg',
    alt: 'Artisan hand-rubbing natural oil finish onto solid wood grain',
  },
];

export const DESIGN_INNOVATION_STEPS = [
  {
    step: '01',
    title: 'Design Brief',
    detail: 'Trends, Seasons & Buyer Inputs',
  },
  {
    step: '02',
    title: 'Concept Development',
    detail: 'Form exploration & material pairing',
  },
  {
    step: '03',
    title: 'Fair Sketching (1:1)',
    detail: 'Full-scale proportions & silhouette validation',
  },
  {
    step: '04',
    title: 'CAD Design & Technical Drawings',
    detail: 'Joinery specs, tolerances & hardware detailing',
  },
  {
    step: '05',
    title: 'Buyer Feedback & Revisions',
    detail: 'Iterative refinement prior to tooling',
  },
  {
    step: '06',
    title: 'Pre-Production Samples',
    detail: 'Physical prototypes with final approved finishes',
  },
  {
    step: '07',
    title: 'Mass Production Post Approval',
    detail: 'Consistent batch fabrication & export QC',
  },
];

export const GLOBAL_MARKETS = [
  { region: 'North America', hubs: 'United States of America' },
  { region: 'Western Europe', hubs: 'United Kingdom · France · Spain' },
  { region: 'Central & Southern Europe', hubs: 'Germany · Italy · Netherlands' },
  { region: 'Manufacturing Hub', hubs: 'India (Design & Export HQ)' },
];

export const EXHIBITION_GALLERY = [
  {
    src: '/images/exhibitions/exhibition-pavilion-arch.jpg',
    caption: 'Anjani Trade Pavilion — Arched Architectural Facade & Lighting Showcase',
    featured: true,
  },
  {
    src: '/images/exhibitions/exhibition-canopy-lounge.jpg',
    caption: 'Woven Cane & Brass Pendant Canopy with Buyer Lounge',
    featured: true,
  },
  {
    src: '/images/exhibitions/exhibition-pavilion-front.jpg',
    caption: 'Main Exhibition Booth — Sculptural Floor & Table Lamps',
  },
  {
    src: '/images/exhibitions/exhibition-timber-lamps.jpg',
    caption: 'Raw Timber, Stoneware & Carved Accent Corners',
  },
  {
    src: '/images/exhibitions/exhibition-mirrors-pendants.jpg',
    caption: 'Organic Mirror Frames, Woven Pendants & Turned Floor Lamps',
  },
  {
    src: '/images/exhibitions/exhibition-decor-wall.jpg',
    caption: 'Hand-Carved Wooden Figurines & Ceramic Vessel Gallery',
  },
];

export const SECTORS: SectorItem[] = [
  {
    title: 'Private Residences & Villas',
    description:
      'Turnkey loose furniture, statement chandeliers, and room-by-room decor styling tailored to family living.',
    deliverables: 'Custom Sizing · Swatch Kits · White-Glove Installation',
  },
  {
    title: 'Boutique Hotels & Resorts',
    description:
      'Contract-grade guestroom furniture, lobby centrepieces, and corrosion-resistant lighting built for high-traffic durability.',
    deliverables: 'Mockup Rooms · Volume Pricing · Strict Timeline Delivery',
  },
  {
    title: 'Architects & Interior Studios',
    description:
      'Dedicated trade manufacturing partner translating bespoke sketches and 3D renders into production-ready pieces.',
    deliverables: 'CAD Shop Drawings · Trade Discounts · Private Label Option',
  },
  {
    title: 'Restaurants, Cafes & Lounges',
    description:
      'Atmospheric pendant lighting, stone-top bistro tables, and durable upholstered banquettes that define brand mood.',
    deliverables: 'Stain-Resistant Finishes · Custom Lighting Drops · Acoustic Soft Decor',
  },
];

export const SIGNATURE_PRODUCTS: SignatureProduct[] = [
  {
    id: 'oval-pedestal-dining',
    code: 'FURN-01 · DINING',
    name: 'Monolith Oval Pedestal Dining Table',
    collection: 'Sculpted Timber Series',
    material: '100% Solid Seasoned Mango / Acacia Wood',
    finish: 'Warm Natural Satin Oil',
    dimensions: '220 × 105 × 76 cm (Custom 6–12 Seater)',
    description:
      'An organic pill-shaped dining table featuring a softly chamfered solid timber top balanced over twin sculptural tapered pillar pedestals—engineered for generous legroom and visual calm.',
    lifestyleImage: '/images/products/lifestyle-dining.jpg',
    studioImages: [
      {
        src: '/images/products/oval-dining-studio.jpg',
        label: 'Oval Pedestal Dining Table — Studio View',
      },
    ],
    features: [
      'Continuous grain-matched Mango or Acacia planks',
      'Hollowed & weighted twin pedestal bases for stability',
      'Customizable length, edge profile & stain tone',
    ],
  },
  {
    id: 'sunburst-bedroom-suite',
    code: 'FURN-02 · BEDROOM SUITE',
    name: 'Surya Sunburst Carved Bed & Nightstand',
    collection: 'Artisan Relief Series',
    material: 'Solid Mango / Acacia Wood & Brushed Brass',
    finish: 'Hand-Rubbed Amber Teak / Natural Acacia',
    dimensions: 'King / Queen Bed + 50 × 42 × 56 cm Nightstand',
    description:
      'A signature bedroom pairing showcasing hand-carved radiating sunburst fluting across the rounded-corner headboard and matching two-drawer bedside table, grounded on turned legs with brushed brass ferrules.',
    lifestyleImage: '',
    studioImages: [
      {
        src: '/images/products/sunburst-bed-studio.jpg',
        label: 'Sunburst Carved Platform Bed — Studio View',
      },
      {
        src: '/images/products/sunburst-nightstand-studio.jpg',
        label: 'Sunburst Carved Nightstand — Studio View',
      },
    ],
    features: [
      'Hand-chiseled radiating sunburst relief carving',
      'Split circular brushed-brass drawer pulls & leg ferrules',
      'Soft-close solid wood drawers & slatted orthopaedic base',
    ],
  },
];

export const FURNITURE_RANGE: FurnitureRangeItem[] = [
  {
    id: 'tvc-dark-cabinet',
    category: 'TVC & Cabinets',
    name: 'Twin-Module Sculpted TVC Cabinet',
    material: 'Smoked Mango / Acacia Wood',
    description:
      'Rounded-corner twin media cabinet joined by a central pill link on asymmetric cylindrical legs.',
    image: '/images/products/tvc-cabinet-dark.png',
  },
  {
    id: 'tvc-steel-console',
    category: 'TVC & Cabinets',
    name: 'Timber & Brushed Steel TVC Console',
    material: 'Acacia Wood & Brushed Steel',
    description:
      'Low-profile two-tier architectural media console pairing warm wood slabs with wide steel pillars.',
    image: '/images/products/tvc-console-steel.jpg',
  },
  {
    id: 'organic-bookshelf',
    category: 'Bookshelves',
    name: 'Organic Pill-Shelf Open Bookcase',
    material: 'Natural Mango & Acacia Wood',
    description:
      'Four-tier open shelving unit with radiused edges and alternating vertical solid wood dividers.',
    image: '/images/products/bookshelf-organic.png',
  },
  {
    id: 'totem-stool-table',
    category: 'Tables & Stools',
    name: 'Sculpted Totem Side Table & Stool',
    material: 'Lathe-Turned Solid Mango Wood',
    description:
      'Turned pedestal coffee accent table and stool with beveled round top and stacked organic forms.',
    image: '/images/products/totem-stool-table.png',
  },
  {
    id: 'flower-stand',
    category: 'Stands & Mirrors',
    name: '3-Tier Asymmetric Flower Stand',
    material: 'Solid Acacia / Mango Wood',
    description:
      'Tripod multi-level plant and floral display stand with softly lipped organic wooden trays.',
    image: '/images/products/flower-stand.jpg',
  },
  {
    id: 'coat-stand',
    category: 'Stands & Mirrors',
    name: 'Minimalist Timber & Metal Coat Stand',
    material: 'Acacia Wood & Powder-Coated Steel',
    description:
      'Slender freestanding valet & coat rack accented with solid turned wooden disc pegs.',
    image: '/images/products/coat-stand.jpg',
  },
  {
    id: 'mirror-frames',
    category: 'Stands & Mirrors',
    name: 'Arched & Round Carved Mirror Frames',
    material: 'Mango Wood & Brushed Brass',
    description:
      'Full-length floor mirrors and sculptural wall mirrors framed in seasoned timber and brass.',
    image: '/images/products/mirror-frames.jpg',
  },
  {
    id: 'pet-furniture',
    category: 'Pet Furniture',
    name: 'Cane & Timber Pet Daybed & Feeder',
    material: 'Mango Wood, Rattan & Brass Bowls',
    description:
      'Elevated solid wood and woven cane pet beds paired with matching raised brass feeding stations.',
    image: '',
  },
];

export const LIGHTING_DECOR_RANGE: LightingDecorItem[] = [
  {
    id: 'lamp-pebble-lifestyle',
    category: 'Lamps & Lighting',
    name: 'Stacked Stone & Brass Bedside Lamp',
    material: 'Textured Stoneware, Brass & Linen Shade',
    description:
      'Organic stacked pebble column lamp accented with warm brass rings and a tailored pyramid shade.',
    image: '/images/lamps-decor/lamp-pebble-lifestyle.webp',
  },
  {
    id: 'lamp-loop-pair',
    category: 'Lamps & Lighting',
    name: 'Sculptural Open-Loop Floor & Table Lamps',
    material: 'Hand-Carved Mango Wood & Brass Socket',
    description:
      'Architectural hollow-loop timber silhouettes available in both floor-standing and tabletop heights.',
    image: '/images/lamps-decor/lamp-loop-pair.png',
  },
  {
    id: 'lamp-chalice-wood',
    category: 'Lamps & Lighting',
    name: 'Turned Chalice Timber Table Lamp',
    material: 'Solid Walnut-Stained Acacia & Brass',
    description:
      'Lathe-turned sculptural table lamp base with a tapered plinth, collar, and brass lamp holder.',
    image: '/images/lamps-decor/lamp-chalice-wood.png',
  },
  {
    id: 'lamp-ribbed-wood',
    category: 'Lamps & Lighting',
    name: 'Ribbed Beehive Solid Wood Lamp Base',
    material: 'Carved Mango / Acacia Wood & Brass',
    description:
      'Tactile horizontally grooved conical wooden table lamp base finished in deep matte espresso.',
    image: '/images/lamps-decor/lamp-ribbed-wood.png',
  },
  {
    id: 'decor-abstract-pair',
    category: 'Sculptural Decor',
    name: 'Pierced Organic Timber Sculptures (Set of 2)',
    material: 'Carved Solid Wood & Iron Stand',
    description:
      'Modernist hand-carved abstract forms mounted on slender matte-iron rods and solid wood plinths.',
    image: '/images/lamps-decor/decor-abstract-pair.png',
  },
  {
    id: 'decor-elephants',
    category: 'Sculptural Decor',
    name: 'Hand-Carved Timber Elephant Pair',
    material: 'Natural Mango Wood & Iron Plinth',
    description:
      'Artisan-carved raised-trunk elephants celebrating traditional Indian woodcraft on minimal bases.',
    image: '/images/lamps-decor/decor-elephants.png',
  },
  {
    id: 'decor-squirrels',
    category: 'Sculptural Decor',
    name: 'Carved Timber Squirrel Figurines (Set of 2)',
    material: 'Hand-Carved Acacia / Mango Wood',
    description:
      'Whimsical tabletop woodland sculptures carved from solid timber in a warm hand-rubbed finish.',
    image: '/images/lamps-decor/decor-squirrels.png',
  },
];
