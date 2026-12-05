import { MATERIAL_PILLARS } from '../data/profileData';

export function MaterialsSection() {
  return (
    <section
      id="materials"
      className="print-page-break py-14 sm:py-18 print:py-10 px-6 sm:px-10 lg:px-14 print:px-6 print:min-h-[268mm] print:flex print:items-center border-b border-[#1C1917]/10"
    >
      <div className="max-w-6xl mx-auto space-y-10 print:space-y-8">
        {/* Section Header + Editorial Flat-lay */}
        <div className="grid grid-cols-1 lg:grid-cols-12 print:grid-cols-12 gap-8 print:gap-6 items-center">
          <div className="lg:col-span-5 print:col-span-5 space-y-4">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#B57C3C] font-semibold">
              Material Palette
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1917] leading-tight">
              A Dialogue of Timber, Stone, Metal &amp; Weave
            </h2>
            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
              Unlike single-medium workshops, Anjani Arts brings four distinct material crafts
              under one roof—pairing <strong className="font-semibold text-[#1C1917]">Mango &amp; Acacia wood</strong> with{' '}
              <strong className="font-semibold text-[#1C1917]">natural stone &amp; marble</strong>,{' '}
              <strong className="font-semibold text-[#1C1917]">cast brass</strong>, and{' '}
              <strong className="font-semibold text-[#1C1917]">handwoven cane</strong> for seamless
              furniture, lighting, and decor.
            </p>

            {/* Highlighted Signature Materials Strip */}
            <div className="flex flex-wrap gap-2 pt-1">
              {['Mango Wood', 'Acacia Wood', 'Natural Stone & Marble', 'Cast Brass & Iron', 'Rattan & Cane'].map(
                (item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-full bg-[#1C1917] text-[#FAF8F5] text-[11px] uppercase tracking-[0.14em] font-semibold"
                  >
                    {item}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="lg:col-span-7 print:col-span-7">
            <div className="rounded-sm overflow-hidden border border-[#1C1917]/10 shadow-md print:shadow-none bg-[#E8E2D9]">
              <img
                src="/images/materials-craft.jpg"
                alt="Solid teakwood, travertine marble, natural rattan cane, antique brass, and linen swatches"
                className="w-full h-64 sm:h-80 print:h-64 object-cover"
              />
            </div>
          </div>
        </div>

        {/* 4 Material Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 print:grid-cols-2 gap-5 print:gap-5">
          {MATERIAL_PILLARS.map((mat) => (
            <div
              key={mat.id}
              className="print-avoid-break flex flex-col justify-between p-5 rounded-sm bg-white border border-[#1C1917]/10 hover:border-[#B57C3C]/50 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span
                    className="w-7 h-7 rounded-full border border-[#1C1917]/15 shadow-inner"
                    style={{ backgroundColor: mat.swatchHex }}
                    aria-hidden="true"
                  />
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#78716C] font-medium">
                    In-House Craft
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                    {mat.name}
                  </h3>
                  <p className="text-xs text-[#B57C3C] font-medium mt-0.5">
                    {mat.subtitle}
                  </p>
                </div>

                <p className="text-xs text-[#57534E] leading-relaxed">
                  {mat.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#1C1917]/10 space-y-2.5">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-[#78716C] mb-1">
                    Signature Finishes
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {mat.finishes.map((finish) => (
                      <span
                        key={finish}
                        className="text-[11px] px-2 py-0.5 rounded-sm bg-[#FAF8F5] border border-[#1C1917]/10 text-[#44403C]"
                      >
                        {finish}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
