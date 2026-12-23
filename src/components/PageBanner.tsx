import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import type { PageId } from '../types/navigation';

interface PageBannerProps {
  pageLabel: string;
  kicker: string;
  title: string;
  summary: string;
  highlightMetrics?: { label: string; value: string }[];
  onNavigate: (page: PageId) => void;
}

export function PageBanner({
  pageLabel,
  kicker,
  title,
  summary,
  highlightMetrics,
  onNavigate,
}: PageBannerProps) {
  return (
    <section className="bg-[#061713] surface-dark-glow text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-8 sm:pt-24 sm:pb-10 lg:pt-28 lg:pb-14">
        {/* Prominent Back to Home button + breadcrumb on every subpage */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-3 text-xs text-[#9BB5AA] mb-6">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-white bg-white/10 hover:bg-[#DFB664] hover:text-[#061713] border border-white/20 hover:border-[#DFB664] rounded-md transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-white/30" aria-hidden="true" />
          <span className="text-[#DFB664] font-medium">{pageLabel}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2.5 mb-2.5">
              <span className="h-px w-6 bg-[#DFB664]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#DFB664]">
                {kicker}
              </p>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-white leading-[1.1]">
              {title}
            </h1>
            <p className="mt-3.5 text-sm sm:text-base text-[#C4D3CC] leading-relaxed max-w-2xl">
              {summary}
            </p>
          </div>

          {highlightMetrics && highlightMetrics.length > 0 && (
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-6 pt-4 lg:pt-0 border-t lg:border-t-0 border-white/10">
              {highlightMetrics.map((m) => (
                <div key={m.label}>
                  <div className="font-display text-xl sm:text-2xl font-semibold text-[#DFB664] tabular-nums">
                    {m.value}
                  </div>
                  <div className="text-xs text-[#9BB5AA] mt-0.5">{m.label}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

interface SubpageFooterStripProps {
  prevPage?: { id: PageId; label: string };
  nextPage?: { id: PageId; label: string };
  onNavigate: (page: PageId) => void;
  onOpenQuote?: () => void;
}

export function SubpageFooterStrip({
  prevPage,
  nextPage,
  onNavigate,
  onOpenQuote,
}: SubpageFooterStripProps) {
  return (
    <section className="bg-[#F6F7F4] border-t border-[#DCE1D9] py-8 sm:py-10 pb-20 sm:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 sm:gap-6">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-[#0B261F] bg-white hover:bg-[#ECEFEA] border border-[#DCE1D9] rounded-md transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#0E3B2E]" />
            Back to Home
          </button>

          {prevPage && (
            <button
              type="button"
              onClick={() => onNavigate(prevPage.id)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-[#44524C] hover:text-[#0B261F] transition-colors cursor-pointer"
            >
              Prev: {prevPage.label}
            </button>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
          {nextPage && (
            <button
              type="button"
              onClick={() => onNavigate(nextPage.id)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#0B261F] bg-white hover:bg-[#ECEFEA] border border-[#CBD2C8] rounded-md transition-colors cursor-pointer"
            >
              Next: {nextPage.label}
              <ArrowRight className="w-4 h-4 text-[#0E3B2E]" />
            </button>
          )}

          {onOpenQuote && (
            <button
              type="button"
              onClick={onOpenQuote}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#061713] bg-[#DFB664] hover:bg-[#E9C478] rounded-md transition-all duration-200 hover:-translate-y-px shadow-sm cursor-pointer"
            >
              Request Export Quote
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
