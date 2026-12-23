import { BrandMark } from './BrandMark';
import { CLIENT_ASSETS } from '../data/carbonData';

interface FooterProps {
  onViewProfileSheet: () => void;
}

export function Footer({ onViewProfileSheet }: FooterProps) {
  return (
    <footer className="bg-[#061511] text-[#B7C7C0] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-3">
            <a href="#top" className="inline-flex items-center gap-2.5 text-white">
              <BrandMark className="w-7 h-6 text-[#D7AE5E]" />
              <span className="font-display text-lg font-bold tracking-tight">
                Square Route Activated Carbon
              </span>
            </a>
            <p className="text-xs sm:text-sm text-[#9BB5AA] leading-relaxed max-w-md">
              Indian manufacturing, sourcing, laboratory quality assurance, and global FOB/CIF
              export partner for coconut shell, coal, and wood-based activated carbon.
            </p>
            <p className="text-xs font-mono text-[#D7AE5E]">
              NSF/ANSI/CAN 61 · ISO 9001 · ISO 14001 · ISPM 15 Export Palletised
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-xs sm:text-sm">
            <h4 className="font-display text-sm font-semibold text-white">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About &amp; Why Choose Us
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-white transition-colors">
                  Products &amp; Feedstocks
                </a>
              </li>
              <li>
                <a href="#specifications" className="hover:text-white transition-colors">
                  ASTM Technical Data Sheets
                </a>
              </li>
              <li>
                <a href="#applications" className="hover:text-white transition-colors">
                  Industrial Applications
                </a>
              </li>
              <li>
                <a href="#supply-chain" className="hover:text-white transition-colors">
                  Supply Chain &amp; Packaging
                </a>
              </li>
              <li>
                <a href="#global-reach" className="hover:text-white transition-colors">
                  Global Export Reach
                </a>
              </li>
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
                <a href="#inquiry" className="text-[#D7AE5E] hover:underline">
                  Request Quotation or Lab Sample →
                </a>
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
