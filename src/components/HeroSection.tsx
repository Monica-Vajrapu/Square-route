import { useState } from 'react';
import { ArrowRight, Download, FileText } from 'lucide-react';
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

export function HeroSection({ onNavigate, onOpenQuote, onViewProfileSheet }: HeroSectionProps) {
  const [selectedIdx, setSelectedIdx] = useState(1); // Default EFC 8x30 1100 IV
  const activeGrade = FEATURED_HERO_GRADES[selectedIdx];

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-[#FCFDFB] via-[#F4F6F1] to-[#E8EEE9] text-[#111A16]"
    >
      {/* Subtle architectural warm brass & emerald illumination */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 65% 55% at 88% 8%, rgba(198, 152, 63, 0.14), transparent 65%), radial-gradient(ellipse 50% 45% at 10% 90%, rgba(14, 59, 46, 0.08), transparent 65%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Crisp Editorial Proposition + Proof Metrics */}
          <div className="lg:col-span-6 space-y-7">
            <div>
              <div className="flex items-center gap-2.5 mb-5">
                <span className="h-0.5 w-8 bg-[#C6983F]" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#8D661C]">
                  India Export Partner · Contract Manufacturing · ASTM QA
                </p>
              </div>

              <h1 className="font-display text-[clamp(2.45rem,4.4vw,3.85rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#071D17]">
                Activated carbon{' '}
                <span className="text-[#145542] italic font-semibold">engineered to spec,</span>{' '}
                delivered worldwide.
              </h1>

              <p className="mt-5 text-base sm:text-[1.05rem] text-[#3F4E48] leading-relaxed max-w-xl">
                Square Route Activated Carbon manages Indian raw material sourcing, rotary-kiln
                steam activation, batch-wise ASTM laboratory testing, private-label packaging, and
                FOB or CIF container exports under one accountable partner.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenQuote({ tab: 'quote' })}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#0B261F] hover:bg-[#061713] rounded-lg transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-[#0B261F]/20 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Request Manufacturing Quote
                  <ArrowRight className="w-4 h-4 text-[#DFB664]" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenQuote({ tab: 'sample', grade: activeGrade.code })}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#0B261F] bg-white hover:bg-[#F6F7F4] border border-[#CBD2C8] hover:border-[#0B261F] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
                >
                  Request Lab Sample
                </button>
              </div>
            </div>

            {/* 2x2 Architectural Quantitative Proof Grid (No dead vertical void!) */}
            <div className="pt-6 border-t border-[#D6DDD4] grid grid-cols-2 gap-x-6 gap-y-5">
              {HERO_METRICS.map((metric) => (
                <div key={metric.value} className="space-y-1">
                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <span className="font-display text-xl sm:text-2xl font-semibold text-[#0B261F] tabular-nums">
                      {metric.value}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#8D661C] uppercase">
                      {metric.unit}
                    </span>
                  </div>
                  <p className="text-xs text-[#55635D] leading-snug">{metric.label}</p>
                </div>
              ))}
            </div>

            {/* Authentic PDF Documentation Links */}
            <div className="pt-5 border-t border-[#D6DDD4] flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs font-medium text-[#3B4842]">
              <a
                href={CLIENT_ASSETS.tdsPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#0B261F] transition-colors whitespace-nowrap"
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
                className="inline-flex items-center gap-1.5 hover:text-[#0B261F] transition-colors whitespace-nowrap"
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
                className="inline-flex items-center gap-1.5 hover:text-[#0B261F] transition-colors whitespace-nowrap cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-[#8D661C]" />
                Capability Profile Sheet
              </button>
            </div>
          </div>

          {/* Right Column: Clean HD Visual Bento + Interactive Obsidian ASTM Spec Console */}
          <div className="lg:col-span-6 space-y-4">
            {/* Top 2-Tile High-Resolution Authentic Brochure Visual Strip (Zero Chopped Text!) */}
            <div className="grid grid-cols-12 gap-3.5">
              <div className="col-span-5 bg-white border border-[#DCE1D9] rounded-2xl p-3 flex flex-col justify-between shadow-sm overflow-hidden">
                <div className="h-28 sm:h-32 flex items-center justify-center">
                  <img
                    src={PDF_IMAGES.coconutPalmCarbon}
                    alt="100% coconut shell steam-activated carbon granules"
                    referrerPolicy="no-referrer"
                    className="max-h-full w-auto object-contain"
                  />
                </div>
                <div className="pt-2 border-t border-[#ECEFEA]">
                  <p className="text-[11px] font-semibold text-[#0B261F] leading-tight">
                    Coconut Shell GAC
                  </p>
                  <p className="text-[10px] font-mono text-[#617069]">98% Min Hardness</p>
                </div>
              </div>

              <div className="col-span-7 relative rounded-2xl overflow-hidden border border-[#DCE1D9] shadow-sm bg-[#081F19] min-h-[168px] sm:min-h-[184px] group">
                <img
                  src={PDF_IMAGES.palletizationTruck}
                  alt="ISPM 15 export palletised activated carbon container loading"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061713]/88 via-[#061713]/25 to-transparent" />
                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2 text-white">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-[#DFB664]">
                      Global Container Export
                    </p>
                    <p className="text-xs sm:text-sm font-semibold leading-snug">
                      FOB Indian Port &amp; CIF Worldwide
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('global-reach')}
                    className="text-[11px] font-semibold text-[#DFB664] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    30 Countries →
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Elevated Obsidian-Emerald Live ASTM Grade Inspector */}
            <div className="rounded-2xl bg-[#071D17] surface-dark-glow text-white border border-[#0B261F] p-5 sm:p-6 shadow-2xl shadow-[#071D17]/20">
              <div className="flex flex-wrap items-end justify-between gap-3 pb-4 border-b border-white/10">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#DFB664]">
                    Live ASTM Technical Spec Inspector · 8 × 30 Mesh
                  </p>
                  <h2 className="mt-0.5 font-display text-xl font-semibold text-white">
                    {activeGrade.code}
                  </h2>
                </div>
                <span className="font-mono text-xs text-[#B7C7C0] tabular-nums">
                  {activeGrade.meshMm}
                </span>
              </div>

              {/* 4-Grade Interactive Tabs */}
              <div
                role="tablist"
                aria-label="Select flagship iodine grade"
                className="mt-4 grid grid-cols-4 gap-1.5 p-1 bg-[#04120E] rounded-lg border border-white/10"
              >
                {FEATURED_HERO_GRADES.map((grade, idx) => {
                  const isActive = idx === selectedIdx;
                  return (
                    <button
                      key={grade.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedIdx(idx)}
                      className={`py-2 px-2 text-xs font-mono font-medium rounded-md transition-all duration-150 whitespace-nowrap cursor-pointer ${
                        isActive
                          ? 'bg-[#DFB664] text-[#061713] font-semibold shadow-xs'
                          : 'text-[#B7C7C0] hover:text-white'
                      }`}
                    >
                      {grade.iodineNumber} IV
                    </button>
                  );
                })}
              </div>

              {/* 3x2 Tabular Spec Readout */}
              <dl className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-x-5 gap-y-3.5 pt-1">
                <div>
                  <dt className="text-[11px] text-[#9BB5AA]">Iodine (D 4607)</dt>
                  <dd className="mt-0.5 font-mono text-sm sm:text-base font-semibold text-white tabular-nums">
                    {activeGrade.iodineSpec}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#9BB5AA]">CTC (D 3467)</dt>
                  <dd className="mt-0.5 font-mono text-sm sm:text-base font-semibold text-[#DFB664] tabular-nums">
                    {activeGrade.ctcActivity}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#9BB5AA]">Density (D 2854)</dt>
                  <dd className="mt-0.5 font-mono text-sm font-semibold text-white tabular-nums">
                    {activeGrade.apparentDensity}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#9BB5AA]">Hardness (D 3802)</dt>
                  <dd className="mt-0.5 font-mono text-sm font-semibold text-white tabular-nums">
                    {activeGrade.ballPanHardness}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#9BB5AA]">Ash (D 2866)</dt>
                  <dd className="mt-0.5 font-mono text-xs sm:text-sm text-[#DCE7E2] tabular-nums">
                    {activeGrade.totalAsh}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#9BB5AA]">pH (D 3838)</dt>
                  <dd className="mt-0.5 font-mono text-xs sm:text-sm text-[#DCE7E2] tabular-nums">
                    {activeGrade.ph}
                  </dd>
                </div>
              </dl>

              {/* Dual Activity Progress Bars */}
              <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <div className="flex items-center justify-between text-[11px] text-[#B7C7C0] mb-1">
                    <span>Iodine Adsorption</span>
                    <span className="font-mono tabular-nums text-[#DFB664]">
                      {activeGrade.iodineNumber} / 1600
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-[#04120E] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#C6983F] to-[#E9C478] transition-all duration-300"
                      style={{
                        width: `${Math.min(100, (activeGrade.iodineNumber / 1600) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[11px] text-[#B7C7C0] mb-1">
                    <span>CTC Vapour Activity</span>
                    <span className="font-mono tabular-nums text-white">
                      {activeGrade.ctcMinNum}% Min
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-[#04120E] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#4FA389] transition-all duration-300"
                      style={{ width: `${Math.min(100, activeGrade.ctcMinNum)}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('specifications')}
                  className="text-xs font-medium text-[#DFB664] hover:underline whitespace-nowrap cursor-pointer"
                >
                  Compare all 7 ASTM sheets →
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenQuote({
                      tab: 'quote',
                      product: 'Granular Activated Carbon (GAC)',
                      grade: activeGrade.code,
                    })
                  }
                  className="text-xs font-semibold text-white hover:text-[#DFB664] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Quote this grade →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Authentic PDF Certifications Bar */}
      <div className="bg-white border-y border-[#DCE1D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="text-center md:text-left">
            <p className="text-xs font-semibold text-[#0B261F] tracking-wide">
              Certified Manufacturing Partner Accreditations
            </p>
            <p className="text-xs text-[#55635D] mt-0.5">
              India Water Quality Association · NSF/ANSI/CAN 61 · URS ISO 9001 &amp; ISO 14001 (UKAS)
            </p>
          </div>
          <img
            src={PDF_IMAGES.certificationsStrip}
            alt="Official certifications: India Water Quality Association, NSF/ANSI/CAN 61, URS ISO 9001 UKAS, URS ISO 14001 UKAS"
            referrerPolicy="no-referrer"
            className="h-11 sm:h-13 w-auto object-contain"
          />
        </div>
      </div>
    </section>
  );
}
