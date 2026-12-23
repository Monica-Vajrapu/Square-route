import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  onOpenQuote: (preset?: { tab?: 'quote' | 'sample' | 'technical'; product?: string }) => void;
}

const NAV_ITEMS = [
  { label: 'Products', href: '#products' },
  { label: 'Specifications', href: '#specifications' },
  { label: 'Applications', href: '#applications' },
  { label: 'Supply Chain', href: '#supply-chain' },
  { label: 'Global Reach', href: '#global-reach' },
];

export function Header({ onOpenQuote }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F8F9F7]/95 backdrop-blur-md border-b border-[#E1E5DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 text-[#0B261F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm"
        >
          <BrandMark className="w-7 h-6 text-[#0E3B2E]" />
          <span className="font-display text-lg font-bold tracking-tight text-[#0B261F] whitespace-nowrap shrink-0">
            Square Route
          </span>
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#44524C]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#0B261F] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#C6983F]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenQuote({ tab: 'quote' })}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#0E3B2E] hover:bg-[#081C17] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Request Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-[#0B261F] hover:bg-[#E1E5DF]/60 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#F8F9F7] border-t border-[#E1E5DF] px-4 py-4 space-y-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-2 text-sm font-medium text-[#111A16] hover:bg-[#E1E5DF]/50 rounded-md"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenQuote({ tab: 'quote' });
            }}
            className="w-full mt-2 py-2.5 px-4 text-sm font-medium text-white bg-[#0E3B2E] hover:bg-[#081C17] rounded-md transition-colors cursor-pointer"
          >
            Request Quote
          </button>
        </div>
      )}
    </header>
  );
}
