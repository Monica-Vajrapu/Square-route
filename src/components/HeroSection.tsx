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
    <section id="top" className="bg-[#061713] text-[#F5F7F5] relative overflow-hidden">
      {/* Subtle architectural brass/emerald atmospheric illumination */}
      <div className="absolute inset-0 surface-dark-glow pointer-events-none" aria-hidden="true" />
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.055]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #DFB664 1px, transparent 1px), linear-gradient(to bottom, #DFB664 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: High-Impact Editorial Proposition */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="h-px w-8 bg-[#DFB664]" aria-hidden="true" />
                <p className="text-xs sm:text-sm font-medium text-[#DFB664] tracking-wide">
                  India Export Partner · Contract Manufacturing · ASTM Quality Assurance
                </p>
              </div>

              <h1 className="font-display text-[clamp(2.4rem,4.3vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-white max-w-2xl">
                Activated carbon engineered to your specs, delivered worldwide.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[#C7D3CE] leading-relaxed max-w-xl tracking-[0.005em]">
                Square Route Activated Carbon coordinates raw material sourcing, rotary-kiln steam
                activation, batch-wise ASTM laboratory testing, private-label packaging, and FOB or
                CIF container exports from India—giving international buyers one accountable partner.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenQuote({ tab: 'quote' })}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#061713] bg-[#DFB664] hover:bg-[#E9C478] rounded-md transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer shadow-lg shadow-black/25"
                >
                  Request Manufacturing Quote
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenQuote({ tab: 'sample', grade: activeGrade.code })}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-white border border-white/25 hover:border-[#DFB664]/70 hover:bg-white/6 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Request Lab Sample
                </button>
              </div>
            </div>

            {/* Direct Authentic Documentation Bar */}
            <div className="mt-10 pt-6 border-t border-white/12 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs sm:text-sm text-[#B7C7C0]">
              <a
                href={CLIENT_ASSETS.tdsPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-white transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4 text-[#DFB664]" />
                Technical Data Sheets (PDF)
              </a>
              <span className="text-white/25" aria-hidden="true">
                ·
              </span>
              <a
                href={CLIENT_ASSETS.brochurePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-white transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4 text-[#DFB664]" />
                Product Brochure (PDF)
              </a>
              <span className="text-white/25" aria-hidden="true">
                ·
              </span>
              <button
                type="button"
                onClick={onViewProfileSheet}
                className="inline-flex items-center gap-2 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#DFB664]" />
                View Capability Profile Sheet
              </button>
            </div>
          </div>

          {/* Right Column: Elevated Export Showcase & Interactive ASTM Grade Inspector */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex-1 rounded-xl bg-[#0B261F]/90 backdrop-blur-sm border border-[#DFB664]/20 overflow-hidden flex flex-col justify-between shadow-2xl shadow-black/40">
              {/* Real Carbon & Container Port Visual */}
              <div className="relative h-44 sm:h-48 w-full bg-[#061713] overflow-hidden border-b border-white/10 group">
                <img
                  src={PDF_IMAGES.heroExportVisual}
                  alt="Activated carbon granules and international container port shipment"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B261F] via-[#0B261F]/40 to-transparent" />
                <div className="absolute bottom-3.5 left-6 right-6 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[11px] text-[#DFB664] font-medium tracking-wide">
                      Flagship Coconut Shell GAC · 8 × 30 Mesh
                    </p>
                    <h2 className="font-display text-xl font-semibold text-white">
                      {activeGrade.code}
                    </h2>
                  </div>
                  <span className="font-mono text-xs text-[#DFB664] tabular-nums whitespace-nowrap">
                    {activeGrade.meshMm}
                  </span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Grade Selector Tabs */}
                  <div
                    role="tablist"
                    aria-label="Select flagship iodine grade"
                    className="grid grid-cols-4 gap-1.5 p-1 bg-[#061713] rounded-lg border border-white/10"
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
                              ? 'bg-[#DFB664] text-[#061713] font-semibold'
                              : 'text-[#B7C7C0] hover:text-white'
                          }`}
                        >
                          {grade.iodineNumber} IV
                        </button>
                      );
                    })}
                  </div>

                  {/* Live Spec Telemetry Grid */}
                  <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3.5 border-t border-white/10 pt-4">
                    <div>
                      <dt className="text-xs text-[#9BB5AA]">Iodine Number (D 4607)</dt>
                      <dd className="mt-0.5 font-mono text-base font-semibold text-white tabular-nums">
                        {activeGrade.iodineSpec}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#9BB5AA]">CTC Activity (D 3467)</dt>
                      <dd className="mt-0.5 font-mono text-base font-semibold text-[#DFB664] tabular-nums">
                        {activeGrade.ctcActivity}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#9BB5AA]">Apparent Density (D 2854)</dt>
                      <dd className="mt-0.5 font-mono text-sm sm:text-base font-semibold text-white tabular-nums">
                        {activeGrade.apparentDensity}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#9BB5AA]">Ball Pan Hardness (D 3802)</dt>
                      <dd className="mt-0.5 font-mono text-sm sm:text-base font-semibold text-white tabular-nums">
                        {activeGrade.ballPanHardness}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#9BB5AA]">Total Ash (D 2866)</dt>
                      <dd className="mt-0.5 font-mono text-xs sm:text-sm text-[#E2EAE6] tabular-nums">
                        {activeGrade.totalAsh}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#9BB5AA]">pH Value (D 3838)</dt>
                      <dd className="mt-0.5 font-mono text-xs sm:text-sm text-[#E2EAE6] tabular-nums">
                        {activeGrade.ph}
                      </dd>
                    </div>
                  </dl>

                  {/* Dual Activity Gauges */}
                  <div className="mt-4 pt-4 border-t border-white/10 space-y-2.5">
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#B7C7C0] mb-1">
                        <span>Iodine Adsorption Index</span>
                        <span className="font-mono tabular-nums text-[#DFB664]">
                          {activeGrade.iodineNumber} / 1600 mg/g
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-[#061713] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#C6983F] to-[#E9C478] transition-all duration-300"
                          style={{
                            width: `${Math.min(100, (activeGrade.iodineNumber / 1600) * 100)}%`,
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-xs text-[#B7C7C0] mb-1">
                        <span>CTC Vapour Activity</span>
                        <span className="font-mono tabular-nums text-white">
                          {activeGrade.ctcMinNum}% Min
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-[#061713] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#4F9A83] transition-all duration-300"
                          style={{ width: `${Math.min(100, activeGrade.ctcMinNum)}%` }}
                        />
                      </div>
                    </div>

                    <p className="pt-1 text-xs text-[#B7C7C0] leading-relaxed">
                      {activeGrade.idealApplication}
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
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

        {/* Full-Width 4-Column Quantitative Proof Strip Below Hero Split */}
        <div className="mt-14 pt-9 border-t border-white/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-white/10">
          {HERO_METRICS.map((metric, idx) => (
            <div
              key={metric.value}
              className={`space-y-1.5 ${idx === 0 ? 'lg:pr-7' : idx === 3 ? 'lg:pl-7' : 'lg:px-7'}`}
            >
              <div className="flex items-baseline gap-2">
                <span className="font-display text-2xl sm:text-[1.7rem] font-semibold text-[#DFB664] tabular-nums">
                  {metric.value}
                </span>
                <span className="font-mono text-xs text-white/85 whitespace-nowrap">
                  {metric.unit}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#AFC1B9] leading-snug">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Authentic PDF Certifications Bar */}
      <div className="bg-white border-b border-[#DCE1D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-5">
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
            className="h-12 sm:h-14 w-auto object-contain"
          />
        </div>
      </div>
    </section>
  );
}
