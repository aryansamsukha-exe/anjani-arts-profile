import { useState } from 'react';
import { Eye, Layers, Ruler, Sparkles } from 'lucide-react';
import {
  FURNITURE_RANGE,
  type FurnitureRangeItem,
  SIGNATURE_PRODUCTS,
} from '../data/profileData';

const RANGE_CATEGORIES: Array<'All' | FurnitureRangeItem['category']> = [
  'All',
  'TVC & Cabinets',
  'Tables & Stools',
  'Bookshelves',
  'Stands & Mirrors',
  'Pet Furniture',
];

export function SignatureShowcase() {
  const [viewMode, setViewMode] = useState<'studio' | 'lifestyle'>('studio');
  const [activeCategory, setActiveCategory] = useState<'All' | FurnitureRangeItem['category']>('All');

  const filteredRange =
    activeCategory === 'All'
      ? FURNITURE_RANGE
      : FURNITURE_RANGE.filter((item) => item.category === activeCategory);

  return (
    <section
      id="showcase"
      className="print-page-break py-14 sm:py-18 print:py-8 px-6 sm:px-10 lg:px-14 print:px-6 bg-[#FAF8F5] border-b border-[#1C1917]/10"
    >
      <div className="max-w-6xl mx-auto space-y-14 print:space-y-8">
        {/* Header + Interactive Studio / Lifestyle Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#B57C3C] font-semibold">
              Signature Furniture Range
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#1C1917] leading-tight">
              Crafted in Mango Wood
            </h2>
            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
              Explore our signature dining, bedroom, storage, and accent silhouettes—crafted in
              solid Mango &amp; Acacia wood, natural stone, and brushed metal.
            </p>
          </div>

          <div className="no-print inline-flex p-1 rounded-full bg-[#F3EFE9] border border-[#1C1917]/10 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('studio')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${viewMode === 'studio'
                ? 'bg-[#1C1917] text-[#FAF8F5]'
                : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
            >
              <Eye className="w-3.5 h-3.5" />
              Studio Product View
            </button>
            <button
              type="button"
              onClick={() => setViewMode('lifestyle')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${viewMode === 'lifestyle'
                ? 'bg-[#1C1917] text-[#FAF8F5]'
                : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Lifestyle View
            </button>
          </div>
        </div>

        {/* 1. Signature Dining & Bedroom Suites */}
        <div className="space-y-10">
          {SIGNATURE_PRODUCTS.map((product) => (
            <article
              key={product.id}
              className="print-avoid-break bg-white border border-[#1C1917]/10 rounded-sm overflow-hidden shadow-sm"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 print:grid-cols-12">
                {/* Visual Gallery Side */}
                <div className="lg:col-span-7 print:col-span-7 bg-[#F3EFE9]/60 p-4 sm:p-6 print:p-4 flex flex-col gap-4 print:gap-3 justify-between">
                  <div className="rounded-sm overflow-hidden border border-[#1C1917]/10 bg-white">
                    <img
                      src={
                        viewMode === 'lifestyle' && product.lifestyleImage
                          ? product.lifestyleImage
                          : product.studioImages[0].src
                      }
                      alt={product.name}
                      className={`w-full h-72 sm:h-96 print:h-72 ${
                        viewMode === 'lifestyle' && product.lifestyleImage
                          ? 'object-cover'
                          : 'object-contain p-3'
                      }`}
                    />
                  </div>

                  {/* Thumbnail Strip: Studio Cutouts (+ Lifestyle if available) */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 print:grid-cols-3 gap-3 print:gap-2.5">
                    {product.studioImages.map((img) => (
                      <div
                        key={img.src}
                        className="rounded-sm overflow-hidden border border-[#1C1917]/10 bg-white"
                      >
                        <img
                          src={img.src}
                          alt={img.label}
                          className="w-full h-24 sm:h-28 print:h-24 object-contain p-1.5"
                        />
                      </div>
                    ))}
                    {product.lifestyleImage && (
                      <div className="rounded-sm overflow-hidden border border-[#1C1917]/10 bg-[#FAF8F5]">
                        <img
                          src={product.lifestyleImage}
                          alt={`${product.name} interior styling`}
                          className="w-full h-24 sm:h-28 print:h-24 object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Specification & Story Side */}
                <div className="lg:col-span-5 print:col-span-5 p-6 sm:p-8 print:p-6 flex flex-col justify-between space-y-6 print:space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] uppercase tracking-[0.2em] text-[#B57C3C] font-semibold">
                        {product.code}
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.14em] text-[#78716C] font-medium">
                        {product.collection}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] leading-snug">
                      {product.name}
                    </h3>

                    <p className="text-sm text-[#57534E] leading-relaxed">
                      {product.description}
                    </p>

                    <div className="p-4 rounded-sm bg-[#FAF8F5] border border-[#1C1917]/10 space-y-2.5 text-xs">
                      <div className="flex items-start gap-2.5">
                        <Layers className="w-4 h-4 text-[#B57C3C] shrink-0 mt-0.5" />
                        <div>
                          <span className="uppercase tracking-[0.14em] text-[#78716C] block text-[10px]">
                            Primary Material
                          </span>
                          <span className="font-semibold text-[#1C1917]">
                            {product.material}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <Ruler className="w-4 h-4 text-[#B57C3C] shrink-0 mt-0.5" />
                        <div>
                          <span className="uppercase tracking-[0.14em] text-[#78716C] block text-[10px]">
                            Standard Dimensions
                          </span>
                          <span className="font-medium text-[#1C1917]">
                            {product.dimensions}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#1C1917]/10 space-y-1.5">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#78716C] font-semibold">
                      Craftsmanship Details
                    </span>
                    <ul className="space-y-1 text-xs text-[#292524]">
                      {product.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#B57C3C] shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* 2. Extended Furniture Catalogue: TVC Cabinets, Bookshelves, Stools, Stands, Mirrors & Pet Furniture */}
        <div className="space-y-6 pt-4 border-t border-[#1C1917]/10 print:break-before-page print:border-t-0 print:pt-2">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#B57C3C] font-semibold">
                Extended Product Catalogue
              </span>
              <h3 className="font-serif text-2xl sm:text-4xl font-medium text-[#1C1917]">
                TVC Cabinets, Tables, Bookshelves, Stands, Mirrors &amp; Pet Furniture
              </h3>
            </div>

            {/* Category Filter Pills (web only; print shows all) */}
            <div className="no-print flex flex-wrap gap-1.5">
              {RANGE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${activeCategory === cat
                    ? 'bg-[#1C1917] text-[#FAF8F5]'
                    : 'bg-white border border-[#1C1917]/15 text-[#57534E] hover:border-[#B57C3C]'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 print:grid-cols-2 gap-5 print:gap-5">
            {filteredRange.map((item) => (
              <div
                key={item.id}
                className="print-avoid-break flex flex-col bg-white border border-[#1C1917]/10 rounded-sm overflow-hidden shadow-sm hover:border-[#B57C3C]/50 transition-colors"
              >
                <div className="bg-white aspect-[4/3] overflow-hidden border-b border-[#1C1917]/10">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain p-2"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-5 bg-[#F3EFE9] text-[#1C1917]">
                      <svg
                        viewBox="0 0 220 140"
                        className="w-full h-28 stroke-[#7A5438] fill-none"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        {/* Elevated Timber & Cane Pet Daybed */}
                        <rect x="18" y="54" width="110" height="44" rx="8" fill="#E8E2D9" />
                        <path d="M18 68 H128" />
                        <path d="M32 68 V98 M48 68 V98 M64 68 V98 M80 68 V98 M96 68 V98 M112 68 V98" strokeOpacity="0.45" />
                        <rect x="26" y="46" width="94" height="16" rx="7" fill="#FAF8F5" />
                        <line x1="28" y1="98" x2="28" y2="114" />
                        <line x1="118" y1="98" x2="118" y2="114" />
                        {/* Elevated Brass-Bowl Feeder */}
                        <rect x="144" y="76" width="60" height="16" rx="3" fill="#E8E2D9" />
                        <ellipse cx="160" cy="76" rx="11" ry="4" fill="#B57C3C" stroke="#8C5B23" />
                        <ellipse cx="188" cy="76" rx="11" ry="4" fill="#B57C3C" stroke="#8C5B23" />
                        <line x1="150" y1="92" x2="150" y2="114" />
                        <line x1="198" y1="92" x2="198" y2="114" />
                      </svg>
                      <span className="mt-2 text-[10px] uppercase tracking-[0.2em] text-[#8C5B23] font-semibold">
                        Custom Pet Collection · CAD &amp; Bespoke
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between space-y-2.5">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#B57C3C] font-semibold">
                      {item.category}
                    </span>
                    <h4 className="font-serif text-lg font-semibold text-[#1C1917] leading-snug">
                      {item.name}
                    </h4>
                    <p className="text-xs text-[#57534E] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-[#1C1917]/10 text-[11px] font-medium text-[#1C1917]">
                    {item.material}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
