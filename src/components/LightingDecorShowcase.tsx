import { useState } from 'react';
import { LIGHTING_DECOR_RANGE, type LightingDecorItem } from '../data/profileData';

const CATEGORIES: Array<'All' | LightingDecorItem['category']> = [
  'All',
  'Lamps & Lighting',
  'Sculptural Decor',
];

export function LightingDecorShowcase() {
  const [activeCategory, setActiveCategory] = useState<'All' | LightingDecorItem['category']>('All');

  const items =
    activeCategory === 'All'
      ? LIGHTING_DECOR_RANGE
      : LIGHTING_DECOR_RANGE.filter((item) => item.category === activeCategory);

  return (
    <section
      id="lighting-decor"
      className="print-page-break py-14 sm:py-18 print:py-8 px-6 sm:px-10 lg:px-14 print:px-6 bg-[#F3EFE9]/50 border-b border-[#1C1917]/10"
    >
      <div className="max-w-6xl mx-auto space-y-10 print:space-y-7">
        {/* Header + Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#B57C3C] font-semibold">
              Lighting &amp; Decor Catalogue
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#1C1917] leading-tight">
              Sculptural Lamps &amp; Hand-Carved Decor
            </h2>
            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
              Lathe-turned Mango &amp; Acacia lamp bases, stone-and-brass bedside lighting,
              and hand-carved wooden sculptures designed to anchor consoles, side tables, and
              hospitality suites.
            </p>
          </div>

          <div className="no-print flex flex-wrap gap-1.5 self-start lg:self-auto">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#1C1917] text-[#FAF8F5]'
                    : 'bg-white border border-[#1C1917]/15 text-[#57534E] hover:border-[#B57C3C]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 print:grid-cols-2 gap-5 print:gap-5">
          {items.map((item) => (
            <article
              key={item.id}
              className="print-avoid-break flex flex-col bg-white border border-[#1C1917]/10 rounded-sm overflow-hidden shadow-sm hover:border-[#B57C3C]/50 transition-colors"
            >
              <div className="bg-[#FAF8F5] aspect-[4/3] overflow-hidden border-b border-[#1C1917]/10">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-contain p-2"
                />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between space-y-2.5">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#B57C3C] font-semibold">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-[#1C1917] leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#57534E] leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="pt-2 border-t border-[#1C1917]/10 text-[11px] font-medium text-[#1C1917]">
                  {item.material}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
