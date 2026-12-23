import { useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { CLIENT_ASSETS } from '../data/carbonData';

interface DocumentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DocumentModal({ isOpen, onClose }: DocumentModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Square Route Activated Carbon Capability Profile"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#081C17]/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-[#E1E5DF]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-[#E1E5DF] flex items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-base sm:text-lg font-bold text-[#0B261F]">
              Square Route Activated Carbon — Export Capability Overview
            </h3>
            <p className="text-xs text-[#617069]">
              Official one-page overview · Download accompanying ASTM TDS &amp; Brochure PDFs below
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close document preview"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#44524C] hover:bg-[#F1F3F0] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-4 sm:p-6 bg-[#F8F9F7] flex-1">
          <img
            src={CLIENT_ASSETS.profileSheet}
            alt="Square Route Activated Carbon capability overview showing products, raw materials, export services, supply chain process, technical specifications, and target markets"
            referrerPolicy="no-referrer"
            className="w-full h-auto rounded-lg border border-[#E1E5DF]"
          />
        </div>

        <div className="px-5 py-3.5 border-t border-[#E1E5DF] bg-white flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={CLIENT_ASSETS.tdsPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0B261F] bg-[#F1F3F0] hover:bg-[#E1E5DF] rounded-md transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Technical Data Sheet (PDF)
            </a>
            <a
              href={CLIENT_ASSETS.brochurePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0B261F] bg-[#F1F3F0] hover:bg-[#E1E5DF] rounded-md transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Product Brochure (PDF)
            </a>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#0E3B2E] hover:bg-[#081C17] rounded-md transition-colors cursor-pointer"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
}
