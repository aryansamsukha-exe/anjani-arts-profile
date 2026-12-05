import { COMPANY_PROFILE } from '../data/profileData';

const CAPABILITIES = [
  {
    num: '01',
    title: 'New Product Development',
    detail: 'Bespoke prototyping & exclusive trade collections',
  },
  {
    num: '02',
    title: 'Kiln Seasoning & Joinery',
    detail: 'Precision-crafted Mango & Acacia hardwoods',
  },
  {
    num: '03',
    title: 'In-House Finishing & QC',
    detail: 'Hand-rubbed oils, stone honing & brass patina',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="print-page-break py-16 sm:py-20 print:py-10 px-6 sm:px-10 lg:px-14 print:px-6 print:min-h-[268mm] print:flex print:items-center bg-[#F3EFE9]/55 border-b border-[#1C1917]/10"
    >
      <div className="print-avoid-break max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 print:grid-cols-12 gap-10 lg:gap-14 print:gap-8 items-center">
        {/* Left: Framed Woodworking Factory Photograph */}
        <div className="lg:col-span-6 print:col-span-5">
          <div className="relative rounded-sm overflow-hidden border border-[#1C1917]/12 bg-[#E8E2D9] shadow-lg print:shadow-none">
            <img
              src="/images/factory-craftsman.jpg"
              alt="Anjani Arts craftsperson shaping solid hardwood in our in-house factory"
              className="w-full h-[380px] sm:h-[480px] print:h-[380px] object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-[#1C1917]/90 backdrop-blur-sm text-[#FAF8F5] px-4 py-3 rounded-sm border border-[#FAF8F5]/10">
              <span className="block text-[10px] uppercase tracking-[0.22em] text-[#D49B57] font-semibold">
                In-House Manufacturing Unit
              </span>
              <span className="block font-serif text-base mt-0.5">
                Seasoning · Prototyping · Finishing
              </span>
            </div>
          </div>
        </div>

        {/* Right: Minimalist Editorial Narrative & 3 Clean Hairline Pillars */}
        <div className="lg:col-span-6 print:col-span-7 space-y-7 print:space-y-4">
          <div className="space-y-3">
            <span className="inline-block text-[11px] uppercase tracking-[0.22em] text-[#B57C3C] font-semibold">
              00 / About The Brand
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#1C1917] leading-[1.08] tracking-tight">
              Crafted Under{' '}
              <span className="italic text-[#B57C3C]">One Roof</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#44403C] leading-relaxed">
            {COMPANY_PROFILE.aboutMinimalCopy}
          </p>

          {/* 3 Minimalist Hairline Capability Rows */}
          <div className="divide-y divide-[#1C1917]/10 border-y border-[#1C1917]/10">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.num}
                className="py-3.5 flex items-baseline justify-between gap-4"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-sm text-[#B57C3C] font-semibold">
                    {cap.num}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-[#1C1917]">
                    {cap.title}
                  </span>
                </div>
                <span className="text-xs text-[#78716C] text-right">
                  {cap.detail}
                </span>
              </div>
            ))}
          </div>

          {/* Signature Motto */}
          <p className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#1C1917]">
            {COMPANY_PROFILE.aboutMottoLine1}{' '}
            <span className="text-[#B57C3C]">·</span>{' '}
            {COMPANY_PROFILE.aboutMottoLine2}
          </p>
        </div>
      </div>
    </section>
  );
}
