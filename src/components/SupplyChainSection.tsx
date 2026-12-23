import { useState } from 'react';
import { Check } from 'lucide-react';
import {
  EXPORT_SERVICES,
  EXPORT_SUPPLY_STEPS,
  PACKAGING_BULLETS,
  PACKAGING_SPECS,
  PDF_IMAGES,
  PROCESS_CHAIN_LABELS,
  STEAM_PROCESS_STEPS,
} from '../data/carbonData';

const MANUFACTURING_GALLERY = [
  {
    step: '01',
    title: 'Renewable Coconut Shell Source',
    caption: 'Coconut Tree → Tender Coconut → Mature Coconut → Dense Tropical Shell',
    image: PDF_IMAGES.coconutPalmCarbon,
    fit: 'contain' as const,
  },
  {
    step: '02',
    title: 'Selected Shell Charcoal',
    caption: 'Controlled low-ash carbonization prior to steam activation',
    image: PDF_IMAGES.coconutCharcoal,
    fit: 'contain' as const,
  },
  {
    step: '03',
    title: 'Rotary Kiln Steam Activation',
    caption: 'High-temperature thermal steam activation up to 150 CTC / >2,000 IV',
    image: PDF_IMAGES.rotaryKiln,
    fit: 'cover' as const,
  },
  {
    step: '04',
    title: 'High-Activity Finished Carbon',
    caption: 'Eco-safe, microporous steam-activated carbon ready for ASTM QC',
    image: PDF_IMAGES.handsCarbonSprout,
    fit: 'contain' as const,
  },
];

export function SupplyChainSection() {
  const [flowMode, setFlowMode] = useState<'export' | 'steam'>('export');
  const activeSteps = flowMode === 'export' ? EXPORT_SUPPLY_STEPS : STEAM_PROCESS_STEPS;

  return (
    <section id="supply-chain" className="py-16 lg:py-24 bg-white border-b border-[#DCE1D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#DCE1D9]">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-px w-6 bg-[#C6983F]" aria-hidden="true" />
              <p className="text-xs font-semibold text-[#8B6318] tracking-wide">
                End-to-End Export Execution &amp; Manufacturing Supervision
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B261F] tracking-tight leading-[1.12]">
              Your local representative in India—from raw shell sourcing to destination port.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#4A5852] max-w-md leading-relaxed">
            International buyers rely on Square Route to eliminate fragmented factory coordination,
            supervise kiln runs, verify batch ASTM lab reports, and handle customs through FOB or
            CIF delivery.
          </p>
        </div>

        {/* Brochure Manufacturing Visual Storyboard (Real PDF Imagery) */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {MANUFACTURING_GALLERY.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-[#DCE1D9] hover:border-[#C6983F]/70 bg-white overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 surface-elevated group"
            >
              <div className="h-44 w-full bg-white border-b border-[#ECEFE9] overflow-hidden flex items-center justify-center">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className={
                    item.fit === 'cover'
                      ? 'w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]'
                      : 'w-full h-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.04]'
                  }
                />
              </div>
              <div className="p-4 flex-1 bg-[#F6F7F4]">
                <span className="font-mono text-xs font-semibold text-[#8B6318]">
                  Stage {item.step}
                </span>
                <h3 className="mt-1 font-display text-base font-semibold text-[#0B261F]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-[#4A5852] leading-snug">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Complete 8-Stage Brochure Process Chain Summary */}
        <div className="mt-5 p-4 bg-[#F6F7F4] border border-[#DCE1D9] rounded-xl">
          <p className="text-xs font-semibold text-[#0B261F] mb-1.5">
            Complete Coconut Shell Activated Carbon Lifecycle (Brochure Process Flow)
          </p>
          <p className="text-xs font-mono text-[#3E4C46] leading-relaxed">
            {PROCESS_CHAIN_LABELS.join(' → ')}
          </p>
        </div>

        {/* Interactive Process Flow Toggle */}
        <div className="mt-10 bg-[#061713] text-white rounded-xl p-6 sm:p-8 surface-dark-glow border border-[#164E3E]/60 shadow-xl shadow-[#061713]/15">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/12">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                {flowMode === 'export'
                  ? 'Square Route Export Supply Chain'
                  : 'Coconut Shell Rotary-Kiln Steam Activation'}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#B7C7C0]">
                {flowMode === 'export'
                  ? 'International Buyer → Quotation & Confirmation → Raw Material & Manufacturing → Supervision & QC → Packaging → Port & Customs → FOB / CIF'
                  : 'Thermal activation process delivering 800–2,000+ mg/g microporous carbon since 2008'}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Supply chain process view"
              className="inline-flex p-1 bg-[#0E2B23] rounded-lg border border-white/10 self-start md:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={flowMode === 'export'}
                onClick={() => setFlowMode('export')}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  flowMode === 'export'
                    ? 'bg-[#D7AE5E] text-[#081C17]'
                    : 'text-[#C7D3CE] hover:text-white'
                }`}
              >
                Export Supply Chain
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={flowMode === 'steam'}
                onClick={() => setFlowMode('steam')}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  flowMode === 'steam'
                    ? 'bg-[#D7AE5E] text-[#081C17]'
                    : 'text-[#C7D3CE] hover:text-white'
                }`}
              >
                Steam Activation Process
              </button>
            </div>
          </div>

          <ol className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeSteps.map((item) => (
              <li
                key={item.step + item.name}
                className="bg-[#0E2B23] border border-white/10 rounded-lg p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#D7AE5E]">
                    Step {item.step}
                  </span>
                  <h4 className="mt-1.5 font-display text-base font-semibold text-white">
                    {item.name}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-[#C1CFC8] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-6 pt-5 border-t border-white/12 flex flex-wrap items-center justify-between gap-4 text-xs text-[#B7C7C0]">
            <span>
              Delivery Terms: <strong className="text-white">FOB Indian Port</strong> (Delivery on
              board) · <strong className="text-white">CIF Destination Port</strong> (Freight &amp;
              marine cargo insurance included)
            </span>
            <span className="font-mono text-[#D7AE5E]">
              Docs: Commercial Invoice · Packing List · COO · Batch COA · SDS
            </span>
          </div>
        </div>

        {/* All 9 End-to-End Export Services (Clean 3x3 Editorial Grid) */}
        <div className="mt-14">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
            <h3 className="font-display text-2xl font-bold text-[#0B261F]">
              Our Services — End-to-End Export Solutions
            </h3>
            <span className="text-xs text-[#617069]">9 Integrated Supply Chain Capabilities</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8 border-t border-[#E1E5DF] pt-8">
            {EXPORT_SERVICES.map((svc) => (
              <div key={svc.num} className="space-y-2">
                <p className="font-mono text-xs font-semibold text-[#8D661C]">{svc.num}.</p>
                <h4 className="font-display text-base font-bold text-[#0B261F]">{svc.title}</h4>
                <p className="text-sm text-[#4A5852] leading-relaxed">{svc.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Export Packaging & Palletisation with Real Brochure Images + All 7 Checklist Specs */}
        <div className="mt-14 pt-12 border-t border-[#E1E5DF]">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
            <h3 className="font-display text-2xl font-bold text-[#0B261F]">
              Packaging, Palletisation &amp; Shipment
            </h3>
            <span className="text-xs font-mono text-[#617069]">
              ISPM 15 Certified · Safety Factor 5:1 FIBC · Custom Private Labelling
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PACKAGING_SPECS.map((pkg, idx) => (
              <div
                key={pkg.format}
                className="bg-[#F8F9F7] border border-[#E1E5DF] rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="h-52 w-full bg-white border-b border-[#E1E5DF] p-4 flex items-center justify-center">
                    <img
                      src={pkg.image}
                      alt={pkg.imageAlt}
                      referrerPolicy="no-referrer"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="p-6">
                    <span className="font-mono text-xs text-[#8D661C] font-semibold">
                      0{idx + 1}. Packaging Option
                    </span>
                    <h4 className="mt-1.5 font-display text-lg font-bold text-[#0B261F]">
                      {pkg.format}
                    </h4>
                    <p className="mt-2.5 text-sm text-[#44524C] leading-relaxed">{pkg.details}</p>
                  </div>
                </div>
                <p className="mx-6 mb-6 pt-4 border-t border-[#E1E5DF] text-xs text-[#617069]">
                  Typical Use: {pkg.useCase}
                </p>
              </div>
            ))}
          </div>

          {/* Exact 7 Packaging & Shipment Standard Points from Brochure Page 10 */}
          <div className="mt-6 bg-[#F8F9F7] border border-[#E1E5DF] rounded-xl p-6">
            <h4 className="text-xs font-semibold text-[#0B261F] mb-4">
              Standard Export Packaging &amp; Palletisation Specifications
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2.5">
              {PACKAGING_BULLETS.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#2E3B35]">
                  <Check className="w-4 h-4 text-[#0E3B2E] shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
