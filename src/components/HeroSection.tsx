import { useEffect, useRef, useState, type TouchEvent } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Download, FileText } from 'lucide-react';
import { CLIENT_ASSETS, HERO_METRICS, PDF_IMAGES, TDS_GRADES } from '../data/carbonData';
import type { PageId } from '../types/navigation';

interface HeroSectionProps {
  onNavigate: (page: PageId) => void;
  onOpenQuote: (preset?: {
    tab?: 'quote' | 'sample' | 'technical';
    product?: string;
    grade?: string;
  }) => void;
  onViewProfileSheet: () => void;
}

const FEATURED_HERO_GRADES = [
  TDS_GRADES[1], // 1000 IV
  TDS_GRADES[3], // 1100 IV
  TDS_GRADES[4], // 1200 IV
  TDS_GRADES[6], // 1600 IV Super
];

const HERO_SCENES = [
  {
    id: 'export',
    label: 'Global Export',
    image: PDF_IMAGES.palletizationTruck,
    alt: 'ISPM 15 export palletised activated carbon container loading',
  },
  {
    id: 'water',
    label: 'Water Treatment',
    image: PDF_IMAGES.appWater,
    alt: 'Industrial potable and wastewater treatment facility',
  },
  {
    id: 'air',
    label: 'Air & Gas',
    image: PDF_IMAGES.appAirGas,
    alt: 'Industrial air, biogas, and vapour phase purification facility',
  },
  {
    id: 'energy',
    label: 'Super Carbon',
    image: PDF_IMAGES.appSuperBatteries,
    alt: 'High-surface-area Super Carbon for energy storage and supercapacitors',
  },
];

export function HeroSection({ onNavigate, onOpenQuote, onViewProfileSheet }: HeroSectionProps) {
  const [selectedGradeIdx, setSelectedGradeIdx] = useState(1); // EFC 8x30 1100 IV
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const activeGrade = FEATURED_HERO_GRADES[selectedGradeIdx];

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % HERO_SCENES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const goPrev = () =>
    setSceneIdx((prev) => (prev - 1 + HERO_SCENES.length) % HERO_SCENES.length);
  const goNext = () =>
    setSceneIdx((prev) => (prev + 1) % HERO_SCENES.length);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current !== null) {
      const deltaX = e.changedTouches[0].clientX - touchStartX.current;
      if (Math.abs(deltaX) > 40) {
        if (deltaX < 0) goNext();
        else goPrev();
      }
      touchStartX.current = null;
    }
    setIsPaused(false);
  };

  return (
    <section id="top" className="bg-white text-[#111A16]">
      {/* TOP FULL-BLEED SLIDING IMAGE CAROUSEL STAGE: Swipeable on mobile + 3D floating title at bottom edge */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative w-full h-[320px] sm:h-[450px] lg:h-[520px] bg-[#061713] shadow-[0_20px_44px_-18px_rgba(6,23,19,0.38)] overflow-hidden group"
      >
        {/* Horizontal Sliding Track */}
        <div
          className="absolute inset-0 flex h-full w-full transition-transform duration-700 ease-in-out will-change-transform"
          style={{ transform: `translateX(-${sceneIdx * 100}%)` }}
        >
          {HERO_SCENES.map((scene) => (
            <div key={scene.id} className="relative w-full h-full shrink-0">
              <img
                src={scene.image}
                alt={scene.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          ))}
        </div>

        {/* Subtle gradient at top (navbar clarity) & bottom rim (crisp 3D white title pop) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,22,18,0.45) 0%, rgba(6,22,18,0.08) 38%, rgba(6,22,18,0.18) 58%, rgba(6,22,18,0.86) 100%)',
          }}
          aria-hidden="true"
        />

        {/* Desktop Prev / Next Slide Controls (hidden on mobile where users swipe cleanly) */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="hidden sm:flex absolute left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/30 hover:bg-black/55 backdrop-blur-sm border border-white/20 text-white items-center justify-center opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="hidden sm:flex absolute right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/30 hover:bg-black/55 backdrop-blur-sm border border-white/20 text-white items-center justify-center opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Desktop Scene Switcher (Hidden on tiny phones to prevent clutter over the image) */}
        <div className="hidden sm:flex relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-26 justify-end">
          <div className="flex items-center gap-5 text-xs font-medium">
            {HERO_SCENES.map((scene, idx) => (
              <button
                key={scene.id}
                type="button"
                onClick={() => setSceneIdx(idx)}
                className={`pb-0.5 border-b-2 transition-colors whitespace-nowrap cursor-pointer drop-shadow-xs ${
                  idx === sceneIdx
                    ? 'text-[#F1D28E] border-[#DFB664] font-semibold'
                    : 'text-white/85 border-transparent hover:text-white'
                }`}
              >
                {scene.label}
              </button>
            ))}
          </div>
        </div>

        {/* HERO HEADLINE: Complete headline sits cleanly inside image on mobile; upper half of 3D seam-overlay on desktop */}
        <div className="absolute inset-x-0 bottom-0 z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-5 sm:pb-3.5">
          <div className="flex items-center justify-between gap-3 mb-1.5 sm:mb-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="h-0.5 w-5 sm:w-7 bg-[#DFB664] shrink-0" aria-hidden="true" />
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#F1D28E] drop-shadow-xs truncate">
                Square Route · India Export
              </p>
            </div>

            {/* Clean Slide Progress Indicators (visible on all screens including mobile!) */}
            <div className="flex items-center gap-1.5 shrink-0" aria-label="Slide indicators">
              {HERO_SCENES.map((scene, idx) => (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setSceneIdx(idx)}
                  aria-label={`Go to ${scene.label} slide`}
                  className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === sceneIdx ? 'w-6 sm:w-7 bg-[#DFB664]' : 'w-2 bg-white/45 hover:bg-white/75'
                  }`}
                />
              ))}
            </div>
          </div>

          <h1
            className="font-display text-[1.85rem] sm:text-[3.3rem] lg:text-[4.45rem] font-semibold leading-[1.04] sm:leading-[0.98] tracking-[-0.025em] text-white"
            style={{
              textShadow: '0 10px 28px rgba(0, 0, 0, 0.58), 0 2px 6px rgba(0, 0, 0, 0.38)',
            }}
          >
            Precision-Activated Carbon
            <span className="block sm:hidden italic text-[#F1D28E] mt-0.5">
              for Global Industry.
            </span>
          </h1>
        </div>
      </div>

      {/* LOWER HALF OF THE 3D OVERLAY HEADING: Desktop/Tablet only (hidden on mobile where full title sits inside image) */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          aria-hidden="true"
          className="hidden sm:block -mt-3.5 lg:-mt-5 font-display italic sm:text-[3.1rem] lg:text-[4.25rem] font-semibold leading-[1.04] tracking-[-0.025em] text-[#0E5A42]"
          style={{
            textShadow:
              '0 12px 24px rgba(7, 29, 23, 0.14), 0 -2px 0 rgba(255, 255, 255, 0.92), 0 2px 0 rgba(255, 255, 255, 0.92)',
          }}
        >
          for Global Industry.
        </div>

        {/* ALL REMAINING MATTER CONTINUES CLEANLY ON THE WHITE PAGE BELOW */}
        <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pb-8 sm:pb-10 border-b border-[#ECEFEA]">
          {/* Left 7 Columns: Core Description, CTAs & Direct Authentic PDFs */}
          <div className="lg:col-span-7 space-y-5">
            <p className="text-sm sm:text-base lg:text-lg text-[#3B4A44] leading-relaxed max-w-2xl">
              One accountable Indian partner from coconut shell sourcing and rotary-kiln steam
              activation to batch-wise ASTM laboratory testing, private-label packaging, and FOB or
              CIF container delivery across 30 countries.
            </p>

            {/* Clean Full-Width Mobile CTAs -> Inline on Tablet/Desktop */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenQuote({ tab: 'quote' })}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#0E5A42] hover:bg-[#093E2D] rounded-full transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-[#0E5A42]/20 whitespace-nowrap cursor-pointer"
              >
                Request Manufacturing Quote
                <ArrowRight className="w-4 h-4 text-[#DFB664]" />
              </button>

              <button
                type="button"
                onClick={() => onOpenQuote({ tab: 'sample', grade: activeGrade.code })}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#0B261F] bg-[#F5F7F4] hover:bg-[#E7ECE8] border border-[#CBD4CE] rounded-full transition-colors whitespace-nowrap cursor-pointer"
              >
                Request Lab Sample
              </button>
            </div>

            {/* Clean PDF Links: neatly grouped chips on mobile, pipe-separated on desktop */}
            <div className="pt-1 flex flex-wrap items-center gap-2 sm:gap-x-5 sm:gap-y-2 text-xs font-medium text-[#3B4842]">
              <a
                href={CLIENT_ASSETS.tdsPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:p-0 bg-[#F6F7F4] sm:bg-transparent border border-[#E2E7E1] sm:border-0 rounded-lg hover:text-[#0E5A42] transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 text-[#8D661C]" />
                TDS (PDF)
              </a>
              <span className="hidden sm:inline text-[#CBD2C8]" aria-hidden="true">
                |
              </span>
              <a
                href={CLIENT_ASSETS.brochurePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:p-0 bg-[#F6F7F4] sm:bg-transparent border border-[#E2E7E1] sm:border-0 rounded-lg hover:text-[#0E5A42] transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 text-[#8D661C]" />
                Brochure (PDF)
              </a>
              <span className="hidden sm:inline text-[#CBD2C8]" aria-hidden="true">
                |
              </span>
              <button
                type="button"
                onClick={onViewProfileSheet}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:p-0 bg-[#F6F7F4] sm:bg-transparent border border-[#E2E7E1] sm:border-0 rounded-lg hover:text-[#0E5A42] transition-colors whitespace-nowrap cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-[#8D661C]" />
                Capability Profile
              </button>
            </div>
          </div>

          {/* Right 5 Columns: Open Editorial Live ASTM Spec Readout on White Page */}
          <div className="lg:col-span-5 pt-6 border-t border-[#E6EAE5] lg:pt-0 lg:border-t-0 lg:border-l lg:border-[#E2E7E1] lg:pl-8 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-[#8D661C]">
                  Flagship EFC 8 × 30 GAC
                </p>
                <h2 className="mt-0.5 font-display text-lg sm:text-xl font-semibold text-[#0B261F]">
                  {activeGrade.code}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('specifications')}
                className="text-xs font-semibold text-[#0E5A42] hover:underline whitespace-nowrap cursor-pointer shrink-0"
              >
                All 7 TDS →
              </button>
            </div>

            <div
              role="tablist"
              aria-label="Select flagship iodine grade"
              className="grid grid-cols-4 border-b border-[#E2E7E1]"
            >
              {FEATURED_HERO_GRADES.map((grade, idx) => {
                const isActive = idx === selectedGradeIdx;
                return (
                  <button
                    key={grade.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedGradeIdx(idx)}
                    className={`pb-2 text-xs sm:text-sm font-mono transition-colors whitespace-nowrap cursor-pointer border-b-2 -mb-px text-center ${
                      isActive
                        ? 'text-[#0E5A42] border-[#0E5A42] font-semibold'
                        : 'text-[#617069] border-transparent hover:text-[#0B261F]'
                    }`}
                  >
                    {grade.iodineNumber} IV
                  </button>
                );
              })}
            </div>

            <dl className="grid grid-cols-2 gap-x-5 gap-y-3 pt-1">
              <div>
                <dt className="text-[11px] text-[#617069]">Iodine (D 4607)</dt>
                <dd className="font-mono text-sm sm:text-base font-semibold text-[#0B261F] tabular-nums mt-0.5">
                  {activeGrade.iodineSpec}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-[#617069]">CTC (D 3467)</dt>
                <dd className="font-mono text-sm sm:text-base font-semibold text-[#0E5A42] tabular-nums mt-0.5">
                  {activeGrade.ctcActivity}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-[#617069]">Density (D 2854)</dt>
                <dd className="font-mono text-sm font-semibold text-[#0B261F] tabular-nums mt-0.5">
                  {activeGrade.apparentDensity}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-[#617069]">Hardness (D 3802)</dt>
                <dd className="font-mono text-sm font-semibold text-[#0B261F] tabular-nums mt-0.5">
                  {activeGrade.ballPanHardness}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* 4-Metric Quantitative Strip + Certifications Bar on White Canvas */}
        <div className="py-7 sm:py-8 grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-6 lg:gap-0 lg:divide-x lg:divide-[#DCE1D9] border-b border-[#ECEFEA]">
          {HERO_METRICS.map((metric, idx) => (
            <div key={metric.value} className={idx === 0 ? 'lg:pr-6' : idx === 3 ? 'lg:pl-6' : 'lg:px-6'}>
              <div className="flex items-baseline gap-1.5 flex-wrap">
                <span className="font-display text-lg sm:text-2xl font-semibold text-[#0B261F] tabular-nums">
                  {metric.value}
                </span>
                <span className="font-mono text-[10px] sm:text-[11px] font-semibold text-[#8D661C] uppercase">
                  {metric.unit}
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-[#55635D] mt-1 leading-snug">{metric.label}</p>
            </div>
          ))}
        </div>

        <div className="py-7 sm:py-8 text-center">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#6B7872]">
            Certified Manufacturing Standards &amp; Accreditations
          </p>
          <div className="mt-4 flex justify-center">
            <img
              src={PDF_IMAGES.certificationsStrip}
              alt="Official certifications: India Water Quality Association, NSF/ANSI/CAN 61, URS ISO 9001 UKAS, URS ISO 14001 UKAS"
              referrerPolicy="no-referrer"
              className="h-10 sm:h-14 max-w-full w-auto object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
