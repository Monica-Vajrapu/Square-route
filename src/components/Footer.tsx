import { BrandMark } from './BrandMark';
import { CLIENT_ASSETS } from '../data/carbonData';
import type { PageId } from '../types/navigation';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenQuote: (preset?: { tab?: 'quote' | 'sample' | 'technical' }) => void;
  onViewProfileSheet: () => void;
}

const FOOTER_PAGE_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'products', label: 'Products & Feedstocks' },
  { id: 'specifications', label: 'ASTM Technical Specifications' },
  { id: 'applications', label: 'Industrial Applications' },
  { id: 'supply-chain', label: 'Supply Chain & Packaging' },
  { id: 'global-reach', label: 'Global Export Reach' },
];

export function Footer({ onNavigate, onOpenQuote, onViewProfileSheet }: FooterProps) {
  return (
    <footer className="bg-[#05120E] text-[#B7C7C0] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2.5 text-white cursor-pointer text-left"
            >
              <BrandMark className="w-7 h-6 text-[#DFB664]" />
              <span className="font-display text-lg font-bold tracking-tight">
                Square Route Activated Carbon
              </span>
            </button>
            <p className="text-xs sm:text-sm text-[#9BB5AA] leading-relaxed max-w-md">
              Indian manufacturing, sourcing, laboratory quality assurance, and global FOB/CIF
              export partner for coconut shell, coal, and wood-based activated carbon.
            </p>
            <p className="text-xs font-mono text-[#DFB664]">
              NSF/ANSI/CAN 61 · ISO 9001 · ISO 14001 · ISPM 15 Export Palletised
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-xs sm:text-sm">
            <h4 className="font-display text-sm font-semibold text-white">Pages</h4>
            <ul className="space-y-2">
              {FOOTER_PAGE_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-xs sm:text-sm">
            <h4 className="font-display text-sm font-semibold text-white">
              Technical Documentation
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href={CLIENT_ASSETS.tdsPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  EFC 8×30 Technical Data Sheets (PDF)
                </a>
              </li>
              <li>
                <a
                  href={CLIENT_ASSETS.brochurePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Activated Carbon Product Brochure (PDF)
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onViewProfileSheet}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Company Export Capability Profile
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenQuote({ tab: 'quote' })}
                  className="text-[#DFB664] hover:underline cursor-pointer text-left"
                >
                  Request Quotation or Lab Sample →
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#7F988E]">
          <p>© {new Date().getFullYear()} Square Route Activated Carbon. All rights reserved.</p>
          <p>Manufactured in India · Delivered Worldwide (FOB / CIF)</p>
        </div>
      </div>
    </footer>
  );
}
