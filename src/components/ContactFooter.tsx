import { Clock, FileDown, Globe, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_PROFILE } from '../data/profileData';

interface ContactFooterProps {
  onExportPdf: () => void;
}

export function ContactFooter({ onExportPdf }: ContactFooterProps) {
  const { contact } = COMPANY_PROFILE;

  return (
    <footer
      id="contact"
      className="py-14 sm:py-16 print:py-10 px-6 sm:px-10 lg:px-14 print:px-6 print:min-h-[268mm] print:flex print:items-center bg-[#F3EFE9]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="print-avoid-break grid grid-cols-1 lg:grid-cols-12 print:grid-cols-12 gap-10 print:gap-6 items-start bg-[#FAF8F5] border border-[#1C1917]/12 rounded-sm p-6 sm:p-10 print:p-6 shadow-sm print:shadow-none">
          {/* Left Callout */}
          <div className="lg:col-span-5 print:col-span-5 space-y-4">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#B57C3C] font-semibold">
              Studio &amp; Trade Desk
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1917] leading-tight">
              Let’s Craft Your Next Space Together
            </h2>
            <p className="text-sm text-[#57534E] leading-relaxed">
              Visit our studio to experience material swatches in person, or share your
              architectural drawings and BOQ for a tailored quotation.
            </p>

            <div className="no-print pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onExportPdf}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1C1917] hover:bg-[#B57C3C] text-[#FAF8F5] text-xs uppercase tracking-[0.15em] font-semibold transition-colors cursor-pointer"
              >
                <FileDown className="w-3.5 h-3.5" />
                Save Profile as PDF
              </button>
            </div>
          </div>

          {/* Right Contact Grid */}
          <div className="lg:col-span-7 print:col-span-7 grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-6 print:gap-4 pt-2 lg:pt-0 lg:pl-8 print:pl-6 lg:border-l print:border-l border-[#1C1917]/10">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#78716C] font-semibold">
                <MapPin className="w-3.5 h-3.5 text-[#B57C3C]" />
                Studio &amp; Workshop
              </div>
              <p className="text-sm font-medium text-[#1C1917]">{contact.studioName}</p>
              <p className="text-xs text-[#57534E] leading-relaxed">
                {contact.addressLine1}
                <br />
                {contact.addressLine2}
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#78716C] font-semibold">
                <Phone className="w-3.5 h-3.5 text-[#B57C3C]" />
                Direct Line
              </div>
              <p className="text-sm font-medium text-[#1C1917]">{contact.phone}</p>
              <div className="flex items-center gap-1.5 text-xs text-[#57534E]">
                <Clock className="w-3 h-3 text-[#B57C3C]" />
                <span>{contact.hours}</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#78716C] font-semibold">
                <Mail className="w-3.5 h-3.5 text-[#B57C3C]" />
                Email &amp; Trade Quotes
              </div>
              <a
                href={`mailto:${contact.email}`}
                className="block text-sm font-medium text-[#1C1917] hover:text-[#B57C3C]"
              >
                {contact.email}
              </a>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#78716C] font-semibold">
                <Globe className="w-3.5 h-3.5 text-[#B57C3C]" />
                Digital Presence
              </div>
              <p className="text-sm font-medium text-[#1C1917]">{contact.website}</p>
              <p className="inline-flex items-center gap-1.5 text-xs text-[#57534E]">
                <Instagram className="w-3 h-3 text-[#B57C3C]" />
                {contact.instagram}
              </p>
            </div>
          </div>
        </div>

        {/* Colophon */}
        <div className="mt-8 pt-6 border-t border-[#1C1917]/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] uppercase tracking-[0.18em] text-[#78716C]">
          <span>© 2026 {COMPANY_PROFILE.brandName}. All Rights Reserved.</span>
          <span>Bespoke Furniture · Architectural Lighting · Curated Decor</span>
        </div>
      </div>
    </footer>
  );
}
