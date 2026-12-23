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
    <>
      {/* Tap-outside backdrop when mobile menu is open */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-30 bg-black/30 backdrop-blur-[2px] lg:hidden"
          aria-hidden="true"
        />
      )}

      <header className="fixed top-2.5 sm:top-3.5 inset-x-0 z-40 px-3 sm:px-6 pointer-events-none">
        <div className="pointer-events-auto max-w-6xl mx-auto bg-white/95 backdrop-blur-md border border-[#E2E6E0] shadow-lg shadow-black/8 rounded-full h-13 sm:h-15 px-3.5 sm:px-6 flex items-center justify-between gap-3">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-2 text-[#0B261F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 rounded-full cursor-pointer"
          >
            <BrandMark className="w-5 h-5 sm:w-6 sm:h-5 text-[#0E5A42]" />
            <span className="font-display text-[15px] sm:text-lg font-bold tracking-tight text-[#0E5A42] whitespace-nowrap shrink-0">
              Square Route
            </span>
          </button>

          {/* Zone 2: Centered single-line desktop navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#2A3732]"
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
                  className={`transition-colors whitespace-nowrap shrink-0 py-1 ${
                    isActive
                      ? 'text-[#0E5A42] font-semibold'
                      : 'hover:text-[#0E5A42]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenQuote({ tab: 'quote' });
              }}
              className={`inline-flex items-center justify-center px-3.5 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold rounded-full transition-all duration-200 hover:-translate-y-px shadow-sm whitespace-nowrap shrink-0 cursor-pointer ${
                currentPage === 'quote'
                  ? 'bg-[#C6983F] text-[#061713]'
                  : 'bg-[#0E5A42] hover:bg-[#093E2D] text-white'
              }`}
            >
              <span className="sm:hidden">Quote</span>
              <span className="hidden sm:inline">Request Quote</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full text-[#0B261F] hover:bg-[#ECEFEA] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Dropdown Menu */}
        {mobileOpen && (
          <div className="pointer-events-auto lg:hidden max-w-6xl mx-auto mt-2 bg-white border border-[#DCE1D9] rounded-2xl shadow-2xl p-2.5 space-y-1">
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
                  className={`flex items-center justify-between py-2.5 px-4 text-sm rounded-xl transition-colors ${
                    isActive
                      ? 'bg-[#0E5A42] text-white font-semibold'
                      : 'font-medium text-[#111A16] hover:bg-[#F4F6F3]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#DFB664]" />}
                </a>
              );
            })}
          </div>
        )}
      </header>
    </>
  );
}
