import { FileDown, BookOpen, Globe } from 'lucide-react';

interface TopBarProps {
  brochureMode: boolean;
  onToggleMode: () => void;
  onExportPdf: () => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'Overview' },
  { href: '#materials', label: 'Materials' },
  { href: '#collections', label: 'Collections' },
  { href: '#showcase', label: 'Showcase' },
  { href: '#process', label: 'Process' },
  { href: '#global', label: 'Global' },
  { href: '#exhibitions', label: 'Exhibitions' },
  { href: '#contact', label: 'Contact' },
];

export function TopBar({ brochureMode, onToggleMode, onExportPdf }: TopBarProps) {
  return (
    <header className="no-print fixed top-0 inset-x-0 z-50 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#1C1917]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Official Brand Logo */}
        <a href="#top" className="flex items-center shrink-0">
          <img
            src="/images/anjani-logo.png"
            alt="Anjani Art"
            className="h-11 w-auto object-contain"
          />
        </a>

        {/* Navigation Links — single line, no wrap */}
        <nav className="hidden xl:flex items-center gap-5 text-[11px] uppercase tracking-[0.14em] font-medium text-[#57534E]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap hover:text-[#B57C3C] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions: Mode Toggle + PDF Export — single line, shrink-0 */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleMode}
            className="whitespace-nowrap inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border border-[#1C1917]/15 bg-white hover:bg-[#F3EFE9] text-[#1C1917] transition-colors cursor-pointer"
            title="Switch between full-width website and A4 brochure preview"
          >
            {brochureMode ? (
              <>
                <Globe className="w-3.5 h-3.5 text-[#B57C3C] shrink-0" />
                <span className="hidden sm:inline">Website View</span>
              </>
            ) : (
              <>
                <BookOpen className="w-3.5 h-3.5 text-[#B57C3C] shrink-0" />
                <span className="hidden sm:inline">A4 Brochure</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onExportPdf}
            className="whitespace-nowrap inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#1C1917] hover:bg-[#B57C3C] text-[#FAF8F5] transition-colors shadow-sm cursor-pointer"
            title="Opens print dialog — choose 'Save as PDF' for a clean A4 brochure"
          >
            <FileDown className="w-3.5 h-3.5 shrink-0" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>
    </header>
  );
}
