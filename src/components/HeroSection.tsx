import { useEffect, useState } from 'react';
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

  return (
    <section id="top" className="bg-white text-[#111A16]">
      {/* TOP FULL-BLEED SLIDING IMAGE CAROUSEL STAGE: Smooth horizontal slide + 3D floating title at bottom edge */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative w-full h-[380px] sm:h-[460px] lg:h-[520px] bg-[#061713] shadow-[0_24px_48px_-18px_rgba(6,23,19,0.38)] overflow-hidden group"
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

        {/* Subtle gradient only at top (for navbar clarity) & bottom rim (for crisp 3D white title pop) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,22,18,0.42) 0%, rgba(6,22,18,0.08) 38%, rgba(6,22,18,0.18) 60%, rgba(6,22,18,0.82) 100%)',
          }}
          aria-hidden="true"
        />

        {/* Prev / Next Subtle Slide Controls */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/30 hover:bg-black/55 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-all cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/30 hover:bg-black/55 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-all cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Scene Switcher neatly at upper-right below floating navbar */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-26 flex justify-end">
          <div className="flex flex-wrap items-center gap-4 sm:gap-5 text-xs font-medium">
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

        {/* UPPER HALF OF THE 3D OVERLAY HEADING: Anchored directly at the bottom rim of the image — NO background box */}
        <div className="absolute inset-x-0 bottom-0 z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-2.5 sm:pb-3.5">
          <div className="flex items-center justify-between gap-4 mb-2">
            <div className="flex items-center gap-2.5">
              <span className="h-0.5 w-7 bg-[#DFB664]" aria-hidden="true" />
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#F1D28E] drop-shadow-xs">
                Square Route Activated Carbon · India Manufacturing &amp; Global Export
              </p>
            </div>

            {/* Minimal Horizontal Slide Progress Bars */}
            <div className="hidden sm:flex items-center gap-1.5" aria-label="Slide indicators">
              {HERO_SCENES.map((scene, idx) => (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setSceneIdx(idx)}
                  aria-label={`Go to ${scene.label} slide`}
                  className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === sceneIdx ? 'w-7 bg-[#DFB664]' : 'w-2.5 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </div>

          <h1
            className="font-display text-[clamp(2.35rem,5.2vw,4.5rem)] font-semibold leading-[0.96] tracking-[-0.03em] text-white"
            style={{
              textShadow: '0 10px 28px rgba(0, 0, 0, 0.55), 0 2px 6px rgba(0, 0, 0, 0.35)',
            }}
          >
            Precision-Activated Carbon
          </h1>
        </div>
      </div>

      {/* LOWER HALF OF THE 3D OVERLAY HEADING: Breaks right across the image seam onto the white page in 3D relief */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="-mt-2.5 sm:-mt-4 lg:-mt-5 font-display italic text-[clamp(2.25rem,4.9vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.025em] text-[#0E5A42]"
          style={{
            textShadow:
              '0 14px 28px rgba(7, 29, 23, 0.16), 0 -2px 0 rgba(255, 255, 255, 0.92), 0 2px 0 rgba(255, 255, 255, 0.92)',
          }}
        >
          for Global Industry.
        </div>

        {/* ALL REMAINING MATTER CONTINUES CLEANLY ON THE WHITE PAGE BELOW (NOT ON THE IMAGE) */}
        <div className="mt-7 sm:mt-9 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pb-10 border-b border-[#ECEFEA]">
          {/* Left 7 Columns: Core Description, CTAs & Direct Authentic PDFs */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-base sm:text-lg text-[#3B4A44] leading-relaxed max-w-2xl">
              One accountable Indian partner from coconut shell sourcing and rotary-kiln steam
              activation to batch-wise ASTM laboratory testing, private-label packaging, and FOB or
              CIF container delivery across 30 countries.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenQuote({ tab: 'quote' })}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#0E5A42] hover:bg-[#093E2D] rounded-full transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-[#0E5A42]/20 whitespace-nowrap cursor-pointer"
              >
                Request Manufacturing Quote
                <ArrowRight className="w-4 h-4 text-[#DFB664]" />
              </button>

              <button
                type="button"
                onClick={() => onOpenQuote({ tab: 'sample', grade: activeGrade.code })}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#0B261F] bg-[#F5F7F4] hover:bg-[#E7ECE8] border border-[#CBD4CE] rounded-full transition-colors whitespace-nowrap cursor-pointer"
              >
                Request Lab Sample
              </button>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#3B4842]">
              <a
                href={CLIENT_ASSETS.tdsPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#0E5A42] transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 text-[#8D661C]" />
                Technical Data Sheets (PDF)
              </a>
              <span className="text-[#CBD2C8]" aria-hidden="true">
                |
              </span>
              <a
                href={CLIENT_ASSETS.brochurePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#0E5A42] transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 text-[#8D661C]" />
                Product Brochure (PDF)
              </a>
              <span className="text-[#CBD2C8]" aria-hidden="true">
                |
              </span>
              <button
                type="button"
                onClick={onViewProfileSheet}
                className="inline-flex items-center gap-1.5 hover:text-[#0E5A42] transition-colors whitespace-nowrap cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-[#8D661C]" />
                Capability Profile Sheet
              </button>
            </div>
          </div>

          {/* Right 5 Columns: Open Editorial Live ASTM Spec Readout on the White Page */}
          <div className="lg:col-span-5 lg:border-l lg:border-[#E2E7E1] lg:pl-8 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-[#8D661C]">
                  Flagship EFC 8 × 30 GAC
                </p>
                <h2 className="mt-0.5 font-display text-xl font-semibold text-[#0B261F]">
                  {activeGrade.code}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('specifications')}
                className="text-xs font-semibold text-[#0E5A42] hover:underline whitespace-nowrap cursor-pointer"
              >
                All 7 ASTM TDS →
              </button>
            </div>

            <div
              role="tablist"
              aria-label="Select flagship iodine grade"
              className="flex items-center gap-5 border-b border-[#E2E7E1]"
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
                    className={`pb-2 text-xs sm:text-sm font-mono transition-colors whitespace-nowrap cursor-pointer border-b-2 -mb-px ${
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

            <dl className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-x-6 gap-y-3.5 pt-1">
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
        <div className="py-8 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#DCE1D9] border-b border-[#ECEFEA]">
          {HERO_METRICS.map((metric, idx) => (
            <div key={metric.value} className={idx === 0 ? 'lg:pr-6' : idx === 3 ? 'lg:pl-6' : 'lg:px-6'}>
              <div className="flex items-baseline gap-1.5 flex-wrap">
                <span className="font-display text-xl sm:text-2xl font-semibold text-[#0B261F] tabular-nums">
                  {metric.value}
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#8D661C] uppercase">
                  {metric.unit}
                </span>
              </div>
              <p className="text-xs text-[#55635D] mt-1 leading-snug">{metric.label}</p>
            </div>
          ))}
        </div>

        <div className="py-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6B7872]">
            Certified Manufacturing Standards &amp; Accreditations
          </p>
          <div className="mt-4 flex justify-center">
            <img
              src={PDF_IMAGES.certificationsStrip}
              alt="Official certifications: India Water Quality Association, NSF/ANSI/CAN 61, URS ISO 9001 UKAS, URS ISO 14001 UKAS"
              referrerPolicy="no-referrer"
              className="h-12 sm:h-14 w-auto object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
