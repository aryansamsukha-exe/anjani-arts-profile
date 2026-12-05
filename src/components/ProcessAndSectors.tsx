import { Building2 } from 'lucide-react';
import { PROCESS_OVERVIEW, PROCESS_STEPS, SECTORS } from '../data/profileData';

export function ProcessAndSectors() {
  return (
    <div>
      {/* Editorial Process Spread — inspired by warm alabaster craftsmanship layout */}
      <section
        id="process"
        className="print-page-break py-16 sm:py-20 print:py-10 px-6 sm:px-10 lg:px-14 print:px-6 print:min-h-[268mm] print:flex print:items-center bg-[#FAF8F5] border-b border-[#1C1917]/10"
      >
        <div className="max-w-6xl mx-auto space-y-12 print:space-y-8">
          {/* Top Split: Heading + Lead Copy on Left, Large Sunlit Interior Photo on Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 print:grid-cols-12 gap-8 lg:gap-12 print:gap-8 items-start">
            <div className="lg:col-span-5 print:col-span-5 space-y-6 print:space-y-4 pt-2">
              <span className="inline-block text-[11px] uppercase tracking-[0.22em] text-[#B57C3C] font-semibold">
                {PROCESS_OVERVIEW.eyebrow}
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] print:text-4xl font-medium text-[#1C1917] leading-[1.08] tracking-tight">
                {PROCESS_OVERVIEW.heading}
              </h2>
              <p className="text-sm sm:text-base print:text-sm text-[#57534E] leading-relaxed max-w-sm">
                {PROCESS_OVERVIEW.lead}
              </p>
            </div>

            <div className="lg:col-span-7 print:col-span-7">
              <div className="rounded-sm overflow-hidden border border-[#1C1917]/10 bg-[#E8E2D9] shadow-sm print:shadow-none">
                <img
                  src={PROCESS_OVERVIEW.heroImage}
                  alt={PROCESS_OVERVIEW.heroAlt}
                  className="w-full h-[320px] sm:h-[400px] print:h-[340px] object-cover"
                />
              </div>
            </div>
          </div>

          {/* Bottom 4-Column Visual Step Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 print:grid-cols-4 gap-6 print:gap-4 pt-2">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="print-avoid-break flex flex-col space-y-3"
              >
                {/* Number + Hairline Rule */}
                <div className="flex items-center gap-3">
                  <span className="font-serif text-3xl sm:text-4xl text-[#B57C3C] font-normal leading-none">
                    {item.step}
                  </span>
                  <span className="h-px flex-1 bg-[#1C1917]/10" aria-hidden="true" />
                </div>

                {/* Step Title */}
                <h3 className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#1C1917]">
                  {item.title}
                </h3>

                {/* Step Photograph */}
                <div className="rounded-sm overflow-hidden border border-[#1C1917]/10 bg-[#E8E2D9] aspect-[4/3]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Concise Caption */}
                <p className="text-xs sm:text-[13px] text-[#57534E] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors Served */}
      <section
        id="sectors"
        className="print-page-break py-14 sm:py-16 print:py-10 px-6 sm:px-10 lg:px-14 print:px-6 print:min-h-[268mm] print:flex print:items-center border-b border-[#1C1917]/10"
      >
        <div className="max-w-6xl mx-auto space-y-10 print:space-y-5">
          <div className="max-w-2xl space-y-2">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#B57C3C] font-semibold">
              Clientele &amp; Trade Partnerships
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1917]">
              Spaces We Transform
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {SECTORS.map((sector) => (
              <div
                key={sector.title}
                className="print-avoid-break p-6 rounded-sm bg-white border border-[#1C1917]/10 space-y-3"
              >
                <div className="flex items-center gap-2.5 text-[#1C1917]">
                  <Building2 className="w-4 h-4 text-[#B57C3C] shrink-0" />
                  <h3 className="font-serif text-2xl font-semibold">
                    {sector.title}
                  </h3>
                </div>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  {sector.description}
                </p>
                <div className="pt-2 text-[11px] uppercase tracking-[0.14em] text-[#8C5B23] font-semibold">
                  {sector.deliverables}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
