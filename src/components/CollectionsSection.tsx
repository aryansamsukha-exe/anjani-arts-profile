import { Check, Clock } from 'lucide-react';
import { COLLECTIONS } from '../data/profileData';

export function CollectionsSection() {
  return (
    <section
      id="collections"
      className="print-page-break py-14 sm:py-18 print:py-8 px-6 sm:px-10 lg:px-14 print:px-6 bg-[#F3EFE9]/40 border-b border-[#1C1917]/10"
    >
      <div className="max-w-6xl mx-auto space-y-12 print:space-y-8">
        {/* Section Heading */}
        <div className="max-w-2xl space-y-3">
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#B57C3C] font-semibold">
            Core Product Divisions
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#1C1917] leading-tight">
            Three Divisions, One Cohesive Aesthetic
          </h2>
          <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
            Every collection is available in standard catalogue proportions or fully customized
            to your project’s dimensions, finishes, and electrical specifications.
          </p>
        </div>

        {/* Alternating Collection Spreads */}
        <div className="space-y-10">
          {COLLECTIONS.map((col, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={col.id}
                className="print-avoid-break grid grid-cols-1 lg:grid-cols-12 print:grid-cols-12 gap-8 print:gap-6 items-center bg-[#FAF8F5] border border-[#1C1917]/10 rounded-sm p-5 sm:p-8 print:p-5 shadow-sm print:shadow-none"
              >
                {/* Image */}
                <div
                  className={`lg:col-span-6 print:col-span-5 ${
                    isReversed ? 'lg:order-2 print:order-2' : 'lg:order-1 print:order-1'
                  }`}
                >
                  <div className="rounded-sm overflow-hidden border border-[#1C1917]/10 bg-[#E8E2D9]">
                    <img
                      src={col.image}
                      alt={col.title}
                      className="w-full h-64 sm:h-80 print:h-64 object-cover"
                    />
                  </div>
                </div>

                {/* Details */}
                <div
                  className={`lg:col-span-6 print:col-span-7 space-y-5 print:space-y-3.5 ${
                    isReversed ? 'lg:order-1 print:order-1' : 'lg:order-2 print:order-2'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[#B57C3C] font-semibold">
                      {col.code}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full bg-[#F3EFE9] text-[#57534E] font-medium">
                      <Clock className="w-3 h-3 text-[#B57C3C]" />
                      {col.leadTime}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                      {col.title}
                    </h3>
                    <p className="font-serif italic text-lg text-[#78716C] mt-0.5">
                      {col.tagline}
                    </p>
                  </div>

                  <p className="text-sm text-[#57534E] leading-relaxed">
                    {col.description}
                  </p>

                  <ul className="space-y-2 pt-2 border-t border-[#1C1917]/10">
                    {col.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#292524]"
                      >
                        <Check className="w-4 h-4 text-[#B57C3C] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
