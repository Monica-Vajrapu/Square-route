import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { PRIMARY_NAV_PAGES, type PageId } from '../types/navigation';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenQuote: (preset?: { tab?: 'quote' | 'sample' | 'technical'; product?: string }) => void;
}

export function Header({ currentPage, onNavigate, onOpenQuote }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F6F7F4]/95 backdrop-blur-md border-b border-[#DCE1D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2.5 text-[#0B261F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm cursor-pointer"
        >
          <BrandMark className="w-7 h-6 text-[#0E3B2E]" />
          <span className="font-display text-lg font-bold tracking-tight text-[#0B261F] whitespace-nowrap shrink-0">
            Square Route
          </span>
        </button>

        {/* Zone 2: Clean single-line multi-page navigation */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#44524C]"
        >
          {PRIMARY_NAV_PAGES.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={item.hash}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                  isActive
                    ? 'text-[#0B261F] font-semibold border-[#C6983F]'
                    : 'border-transparent hover:text-[#0B261F] hover:border-[#C6983F]/60'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenQuote({ tab: 'quote' })}
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 hover:-translate-y-px shadow-sm whitespace-nowrap shrink-0 cursor-pointer ${
              currentPage === 'quote'
                ? 'bg-[#DFB664] text-[#061713] font-semibold'
                : 'text-white bg-[#0B261F] hover:bg-[#061713]'
            }`}
          >
            Request Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-[#0B261F] hover:bg-[#DCE1D9]/60 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#F6F7F4] border-t border-[#DCE1D9] px-4 py-4 space-y-1.5">
          {PRIMARY_NAV_PAGES.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={item.hash}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`block py-2.5 px-3 text-sm rounded-md transition-colors ${
                  isActive
                    ? 'bg-[#0B261F] text-white font-semibold'
                    : 'font-medium text-[#111A16] hover:bg-[#DCE1D9]/50'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenQuote({ tab: 'quote' });
            }}
            className="w-full mt-2 py-2.5 px-4 text-sm font-semibold text-[#061713] bg-[#DFB664] hover:bg-[#E9C478] rounded-md transition-colors cursor-pointer"
          >
            Request Quote
          </button>
        </div>
      )}
    </header>
  );
}
