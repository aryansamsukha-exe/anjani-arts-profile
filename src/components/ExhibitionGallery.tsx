import { Camera } from 'lucide-react';
import { EXHIBITION_GALLERY } from '../data/profileData';

export function ExhibitionGallery() {
  const featured = EXHIBITION_GALLERY.slice(0, 2);
  const secondary = EXHIBITION_GALLERY.slice(2);

  return (
    <section
      id="exhibitions"
      className="print-page-break py-16 sm:py-20 print:py-10 px-6 sm:px-10 lg:px-14 print:px-6 bg-[#F3EFE9]/50 border-b border-[#1C1917]/10"
    >
      <div className="max-w-6xl mx-auto space-y-10 print:space-y-6">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 print:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-6 print:col-span-6 space-y-2">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#B57C3C] font-semibold">
              <Camera className="w-3.5 h-3.5" />
              Trade Shows &amp; Buyer Showcases
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#1C1917] leading-[1.08]">
              Exhibition{' '}
              <span className="italic text-[#B57C3C] font-normal">
                Galleries
              </span>
            </h2>
          </div>

          <div className="lg:col-span-6 print:col-span-6">
            <p className="text-sm sm:text-base print:text-sm text-[#57534E] leading-relaxed">
              Moments from our international trade fair pavilions—showcasing
              seasonal furniture, sculptural lighting canopies, and hand-carved
              decor collections to global buyers and design houses.
            </p>
          </div>
        </div>

        {/* Top 2-Column Featured Pavilion Photos */}
        <div className="grid grid-cols-1 md:grid-cols-2 print:grid-cols-2 gap-5 print:gap-4">
          {featured.map((photo) => (
            <figure
              key={photo.src}
              className="print-avoid-break rounded-sm overflow-hidden border border-[#1C1917]/10 bg-white shadow-sm print:shadow-none"
            >
              <img
                src={photo.src}
                alt={photo.caption}
                className="w-full h-64 sm:h-80 print:h-60 object-cover"
              />
              <figcaption className="px-4 py-3 text-xs font-medium text-[#44403C] border-t border-[#1C1917]/10">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Bottom 4-Photo Curated Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 print:grid-cols-4 gap-4 print:gap-3">
          {secondary.map((photo) => (
            <figure
              key={photo.src}
              className="print-avoid-break rounded-sm overflow-hidden border border-[#1C1917]/10 bg-white shadow-sm print:shadow-none flex flex-col"
            >
              <img
                src={photo.src}
                alt={photo.caption}
                className="w-full h-44 sm:h-48 print:h-40 object-cover"
              />
              <figcaption className="px-3 py-2.5 text-[11px] leading-snug text-[#57534E] border-t border-[#1C1917]/10 flex-1">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
