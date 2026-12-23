import { ArrowRight } from 'lucide-react';
import { PDF_IMAGES } from '../data/carbonData';
import type { PageId } from '../types/navigation';

interface HomeDirectorySectionProps {
  onNavigate: (page: PageId) => void;
  onOpenQuote: (preset?: { tab?: 'quote' | 'sample' | 'technical' }) => void;
}

interface PageGateway {
  id: PageId;
  code: string;
  heading: string;
  metric: string;
  summary: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  ctaLabel: string;
  isStudioCutout?: boolean;
}

const PAGE_GATEWAYS: PageGateway[] = [
  {
    id: 'products',
    code: '01',
    heading: 'Products',
    metric: 'GAC · PAC · EAC · 3 Feedstocks',
    summary:
      'Coconut shell, coal, and wood-based activated carbon in granular, powdered, extruded pellet, acid-washed, and chemically impregnated grades.',
    highlights: [
      'US Mesh 4×8 to 325 Mesh',
      'Pore distribution comparison',
      'Brochure mesh sample exhibits',
    ],
    image: PDF_IMAGES.coconutCarbonEmblem,
    imageAlt: 'Coconut shell granular activated carbon showcase',
    ctaLabel: 'Open Products Page',
    isStudioCutout: true,
  },
  {
    id: 'specifications',
    code: '02',
    heading: 'Specifications',
    metric: '7 ASTM TDS · 24 Grades · 20 QC Tests',
    summary:
      'Interactive side-by-side EFC 8×30 ASTM comparator (900–1600 IV), complete 24-grade series matrix, US Mesh-to-mm converter, and Typical Export Specs.',
    highlights: [
      'ASTM D 4607, D 3467, D 3802',
      'NSF/ANSI/CAN 61 & ISO 9001/14001',
      'Direct official PDF downloads',
    ],
    image: PDF_IMAGES.activatedCarbonPile,
    imageAlt: 'Steam-activated coconut shell carbon laboratory specimen',
    ctaLabel: 'Open Specifications Page',
    isStudioCutout: true,
  },
  {
    id: 'applications',
    code: '03',
    heading: 'Applications',
    metric: '5 Core Sectors · 13 Industrial Uses',
    summary:
      'Engineered media across potable & industrial water treatment, air & biogas purification, CIL/CIP gold recovery, EDLC Super Carbon, and filter beds.',
    highlights: [
      'Vapour & Liquid phase matrices',
      'Super Carbon up to 2000+ IV',
      'Application-to-grade matching',
    ],
    image: PDF_IMAGES.appWater,
    imageAlt: 'Industrial water and effluent purification facility',
    ctaLabel: 'Open Applications Page',
  },
  {
    id: 'supply-chain',
    code: '04',
    heading: 'Supply Chain',
    metric: '8-Stage Chain · 9 Export Services',
    summary:
      'End-to-end Indian manufacturing coordination from coconut shell carbonization and rotary-kiln activation to ISPM 15 palletization and container loading.',
    highlights: [
      '25 kg HDPE & 500–1,000 kg FIBC',
      'Private-label & SGS/Intertek inspection',
      'Complete export documentation',
    ],
    image: PDF_IMAGES.rotaryKiln,
    imageAlt: 'Rotary kiln high-temperature steam activation plant',
    ctaLabel: 'Open Supply Chain Page',
  },
  {
    id: 'global-reach',
    code: '05',
    heading: 'Global Reach',
    metric: '30 Countries · 5 Continents',
    summary:
      'Active FOB Indian port and CIF destination port container corridors serving Europe, North & South America, Middle East, Africa, and Asia-Pacific.',
    highlights: [
      'Interactive trade corridor map',
      '20ft FCL & 40ft HC scheduling',
      'One-click CIF port quotations',
    ],
    image: PDF_IMAGES.palletizationTruck,
    imageAlt: 'Palletized activated carbon export cargo loading',
    ctaLabel: 'Open Global Reach Page',
  },
];

export function HomeDirectorySection({ onNavigate, onOpenQuote }: HomeDirectorySectionProps) {
  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-[#F6F7F4] border-b border-[#DCE1D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 pb-7 sm:pb-9 border-b border-[#DCE1D9]">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="h-px w-6 bg-[#C6983F]" />
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8D661C]">
                Explore Dedicated Sections
              </p>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#0B261F] tracking-tight">
              Navigate straight to specifications, product grades, applications, or export logistics.
            </h2>
          </div>
          <p className="text-sm text-[#55635D] max-w-md">
            Click any heading or card below to open its dedicated page with full interactive tables,
            brochure photography, and verified ASTM documentation.
          </p>
        </div>

        {/* 6-Tile Half-Image / Half-Page Overlapping Card Grid */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {PAGE_GATEWAYS.map((item) => (
            <article key={item.id} className="group flex flex-col">
              {/* Top Image Frame */}
              <button
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`block w-full text-left relative h-44 sm:h-56 rounded-2xl overflow-hidden shadow-md cursor-pointer ${
                  item.isStudioCutout
                    ? 'bg-gradient-to-br from-white via-[#F6F7F4] to-[#E6EDE7] border border-[#DCE1D9]'
                    : 'bg-[#061713]'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.05] ${
                    item.isStudioCutout ? 'object-contain p-4 pb-10 sm:p-5 sm:pb-14' : 'object-cover object-center'
                  }`}
                />
                <div
                  className={`absolute inset-0 ${
                    item.isStudioCutout
                      ? 'bg-gradient-to-t from-[#0B261F]/40 via-transparent to-transparent'
                      : 'bg-gradient-to-t from-[#061713]/75 via-[#061713]/15 to-transparent'
                  }`}
                />
                <div
                  className={`absolute top-3.5 left-4 font-mono text-xs font-semibold ${
                    item.isStudioCutout ? 'text-[#8D661C]' : 'text-[#DFB664]'
                  }`}
                >
                  {item.code}
                </div>
              </button>

              {/* Overlapping Matter Card: Half over Image, Half over Page */}
              <div className="relative z-10 mx-2.5 sm:mx-3.5 -mt-10 sm:-mt-16 flex-1 bg-white rounded-2xl border border-[#DCE1D9] shadow-lg shadow-[#0B261F]/8 p-4 sm:p-6 flex flex-col justify-between transition-all duration-200 group-hover:-translate-y-1 group-hover:shadow-xl">
                <div>
                  <p className="font-mono text-[11px] font-semibold text-[#8D661C] tracking-wide">
                    {item.metric}
                  </p>

                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#0B261F]">
                    <button
                      type="button"
                      onClick={() => onNavigate(item.id)}
                      className="text-left hover:text-[#8D661C] transition-colors inline-flex items-center gap-2 cursor-pointer"
                    >
                      {item.heading}
                      <ArrowRight className="w-4 h-4 text-[#C6983F] transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  </h3>

                  <p className="mt-2.5 text-sm text-[#44524C] leading-relaxed">{item.summary}</p>

                  <ul className="mt-4 pt-3.5 border-t border-[#ECEFEA] space-y-1.5 text-xs text-[#3B4842]">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-[#C6983F] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="w-full py-2.5 px-4 text-xs sm:text-sm font-semibold text-[#0B261F] bg-[#F6F7F4] group-hover:bg-[#0B261F] group-hover:text-white border border-[#DCE1D9] group-hover:border-[#0B261F] rounded-lg transition-colors flex items-center justify-between cursor-pointer"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}

          {/* 6th Card: Matching Overlapping Dark Export Desk Card */}
          <article className="group flex flex-col">
            <div className="relative h-44 sm:h-56 rounded-2xl overflow-hidden shadow-md bg-[#061713]">
              <img
                src={PDF_IMAGES.handsCarbonSprout}
                alt="Sustainable Indian coconut shell activated carbon supply"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061713]/85 via-[#061713]/25 to-transparent" />
              <div className="absolute top-3.5 left-4 font-mono text-xs font-semibold text-[#DFB664]">
                06
              </div>
            </div>

            <div className="relative z-10 mx-2.5 sm:mx-3.5 -mt-10 sm:-mt-16 flex-1 bg-[#071D17] surface-dark-glow text-white rounded-2xl border border-[#DFB664]/30 shadow-xl shadow-black/20 p-4 sm:p-6 flex flex-col justify-between transition-all duration-200 group-hover:-translate-y-1">
              <div>
                <p className="font-mono text-[11px] font-semibold text-[#DFB664] tracking-wide">
                  FOB · CIF · Pre-Production Samples
                </p>

                <h3 className="mt-1.5 font-display text-2xl font-semibold text-white leading-snug">
                  <button
                    type="button"
                    onClick={() => onOpenQuote({ tab: 'quote' })}
                    className="text-left hover:text-[#DFB664] transition-colors cursor-pointer"
                  >
                    Export Quote &amp; Sample Desk
                  </button>
                </h3>

                <p className="mt-2.5 text-sm text-[#C4D3CC] leading-relaxed">
                  Submit your target Iodine Value, CTC activity, US mesh range, and discharge port
                  for matched factory pricing and COA lab samples.
                </p>

                <dl className="mt-4 pt-3.5 border-t border-white/12 space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-[#9BB5AA]">Container Load</dt>
                    <dd className="font-mono text-white">20ft (10–12 MT) · 40ft HC</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-[#9BB5AA]">Documentation</dt>
                    <dd className="font-mono text-[#DFB664]">COA · COO · SDS · ISPM 15</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-5 space-y-2">
                <button
                  type="button"
                  onClick={() => onOpenQuote({ tab: 'quote' })}
                  className="w-full py-2.5 px-4 text-xs sm:text-sm font-semibold text-[#061713] bg-[#DFB664] hover:bg-[#E9C478] rounded-lg transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span>Request Manufacturing Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenQuote({ tab: 'sample' })}
                  className="w-full py-2 px-4 text-xs font-medium text-white border border-white/20 hover:border-[#DFB664]/70 hover:bg-white/6 rounded-lg transition-colors text-center cursor-pointer"
                >
                  Request Lab Sample
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
