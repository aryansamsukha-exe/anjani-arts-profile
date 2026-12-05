import { ArrowDownRight, Sparkles } from 'lucide-react';
import { COMPANY_PROFILE } from '../data/profileData';

export function CoverHero() {
  return (
    <section
      id="top"
      className="print-page-break pt-24 pb-12 sm:pt-28 sm:pb-16 px-6 sm:px-10 lg:px-14 print:pt-4 print:pb-6 print:px-6 print:min-h-[268mm] print:flex print:flex-col print:justify-between border-b border-[#1C1917]/10"
    >
      <div className="max-w-6xl mx-auto w-full print:flex-1 print:flex print:flex-col print:justify-between">
        {/* Top Editorial Meta Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 print:pb-4 print:mb-6 border-b border-[#1C1917]/10 text-[11px] uppercase tracking-[0.22em] text-[#78716C] font-medium">
          <span className="inline-flex items-center gap-2 text-[#1C1917]">
            <Sparkles className="w-3.5 h-3.5 text-[#B57C3C]" />
            {COMPANY_PROFILE.editionLabel}
          </span>
          <span>{COMPANY_PROFILE.established} · Furniture · Lighting · Decor</span>
        </div>

        {/* Main Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 print:grid-cols-12 gap-8 lg:gap-12 print:gap-8 items-center print:my-auto">
          <div className="lg:col-span-6 print:col-span-6 space-y-6 print:space-y-5">
            <img
              src="/images/anjani-logo.png"
              alt="Anjani Art Logo"
              className="h-16 sm:h-20 print:h-16 w-auto object-contain"
            />

            <div className="inline-block px-3 py-1 rounded-full bg-[#B57C3C]/12 text-[#8C5B23] text-[11px] uppercase tracking-[0.2em] font-semibold">
              Design &amp; Manufacturing House
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl print:text-6xl font-medium tracking-tight leading-[1.03] text-[#1C1917]">
              {COMPANY_PROFILE.brandName}
            </h1>

            <p className="font-serif font-bold text-2xl sm:text-3xl print:text-2xl text-[#1C1917] leading-snug tracking-tight">
              {COMPANY_PROFILE.tagline}
            </p>

            <p className="text-sm sm:text-base print:text-sm text-[#57534E] leading-relaxed max-w-xl">
              {COMPANY_PROFILE.subtitle}
            </p>

            <div className="no-print pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#collections"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1C1917] text-[#FAF8F5] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#B57C3C] transition-colors"
              >
                Explore Collections
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#1C1917]/20 text-[#1C1917] text-xs uppercase tracking-[0.16em] font-semibold hover:border-[#B57C3C] hover:text-[#B57C3C] transition-colors"
              >
                Studio &amp; Trade Enquiries
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 print:col-span-6">
            <div className="relative rounded-sm overflow-hidden border border-[#1C1917]/10 shadow-xl print:shadow-none bg-[#E8E2D9]">
              <img
                src="/images/hero-atelier.jpg"
                alt="Anjani Arts bespoke teakwood, travertine marble, and brass chandelier living room"
                className="w-full h-[360px] sm:h-[460px] print:h-[520px] object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#1C1917]/80 via-[#1C1917]/30 to-transparent p-5 text-[#FAF8F5]">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#E8E2D9]/80">
                  Signature Living Atelier
                </p>
                <p className="font-serif text-lg mt-0.5">
                  Teakwood, Honed Travertine &amp; Cast Brass Lighting
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Key Metrics Bar */}
        <div className="print-avoid-break grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-6 mt-12 pt-8 print:mt-8 print:pt-6 border-t border-[#1C1917]/10">
          {COMPANY_PROFILE.stats.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917]">
                {stat.value}
              </div>
              <div className="text-xs uppercase tracking-[0.14em] text-[#78716C]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
