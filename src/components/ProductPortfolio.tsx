import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PDF_IMAGES, PRODUCT_FORMS, RAW_MATERIAL_BASES } from '../data/carbonData';

interface ProductPortfolioProps {
  onOpenQuote: (preset?: {
    tab?: 'quote' | 'sample' | 'technical';
    product?: string;
    rawMaterial?: string;
    grade?: string;
  }) => void;
}

export function ProductPortfolio({ onOpenQuote }: ProductPortfolioProps) {
  const [activeFormId, setActiveFormId] = useState<'gac' | 'pac' | 'eac'>('gac');
  const activeForm = PRODUCT_FORMS.find((f) => f.id === activeFormId) ?? PRODUCT_FORMS[0];

  return (
    <section id="products" className="py-16 lg:py-24 bg-[#F8F9F7] border-b border-[#E1E5DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E1E5DF]">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#8D661C] tracking-wide mb-2">
              Product Portfolio &amp; Feedstock Capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B261F] tracking-tight">
              Three physical forms engineered across three raw material bases.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#4A5852] max-w-md leading-relaxed">
            Every order is manufactured to buyer-approved particle size, iodine number, CTC
            activity, ash limit, and pH specification—including Acid-Washed (AW) and Chemically
            Impregnated (IMC) finishes.
          </p>
        </div>

        {/* Interactive Form Selector + Detailed Engineering Breakdown */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Form Switcher Cards with Real Thumbnail Previews */}
          <div className="lg:col-span-4 space-y-3" role="tablist" aria-label="Activated carbon forms">
            {PRODUCT_FORMS.map((form, index) => {
              const isSelected = form.id === activeFormId;
              return (
                <button
                  key={form.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFormId(form.id)}
                  className={`w-full text-left p-4 rounded-lg border transition-colors cursor-pointer flex items-center gap-4 ${
                    isSelected
                      ? 'bg-[#0B261F] text-white border-[#0B261F]'
                      : 'bg-white text-[#111A16] border-[#E1E5DF] hover:border-[#0E3B2E]/50'
                  }`}
                >
                  <img
                    src={form.image}
                    alt={form.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-16 h-14 rounded-md object-cover shrink-0 border border-black/10"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className={`font-mono text-xs font-semibold ${
                          isSelected ? 'text-[#D7AE5E]' : 'text-[#8D661C]'
                        }`}
                      >
                        0{index + 1}. {form.code}
                      </span>
                      <span
                        className={`font-mono text-[11px] tabular-nums whitespace-nowrap ${
                          isSelected ? 'text-[#B7C7C0]' : 'text-[#617069]'
                        }`}
                      >
                        {form.iodineRange}
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-base font-semibold truncate">
                      {form.name}
                    </h3>
                    <p
                      className={`mt-0.5 text-xs line-clamp-2 ${
                        isSelected ? 'text-[#C7D3CE]' : 'text-[#55635D]'
                      }`}
                    >
                      {form.tagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Active Form Deep Profile with Authentic Photography */}
          <div className="lg:col-span-8 bg-white border border-[#E1E5DF] rounded-xl p-6 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7">
                <p className="text-xs text-[#617069] font-medium">
                  Available Feedstocks: {activeForm.rawMaterials.join(' · ')}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-[#0B261F]">
                  {activeForm.name} ({activeForm.code})
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#44524C] leading-relaxed">
                  {activeForm.description}
                </p>
              </div>
              <div className="md:col-span-5">
                <div className="rounded-lg overflow-hidden border border-[#E1E5DF] bg-[#F8F9F7]">
                  <img
                    src={activeForm.image}
                    alt={activeForm.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-40 object-cover"
                  />
                  <div className="px-3 py-2 bg-white border-t border-[#E1E5DF] flex items-center justify-between text-[11px] font-mono text-[#44524C]">
                    <span>{activeForm.code} FORM</span>
                    <span>{activeForm.meshRange}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Technical Range Bar */}
            <dl className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-y border-[#E1E5DF]">
              <div>
                <dt className="text-xs text-[#617069]">Iodine Number</dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-[#0B261F] tabular-nums">
                  {activeForm.iodineRange}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#617069]">Particle / Pellet Size</dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-[#0B261F] tabular-nums">
                  {activeForm.meshRange}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#617069]">CTC Activity</dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-[#0B261F] tabular-nums">
                  {activeForm.ctcRange}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#617069]">Mechanical / Performance</dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-[#0B261F] tabular-nums">
                  {activeForm.hardness}
                </dd>
              </div>
            </dl>

            {/* Uses & Actions */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
              <div className="md:col-span-8">
                <h4 className="text-xs font-semibold text-[#0B261F] mb-3">
                  Primary Industrial Applications
                </h4>
                <ul className="space-y-2">
                  {activeForm.keyUses.map((use) => (
                    <li key={use} className="flex items-start gap-2.5 text-sm text-[#3B4842]">
                      <Check className="w-4 h-4 text-[#0E3B2E] shrink-0 mt-0.5" />
                      <span>{use}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-[#617069]">
                  Reference Grades:{' '}
                  <span className="font-mono text-[#111A16]">
                    {activeForm.recommendedGrades.join(' / ')}
                  </span>
                </p>
              </div>

              <div className="md:col-span-4 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onOpenQuote({
                      tab: 'quote',
                      product: `${activeForm.name} (${activeForm.code})`,
                    })
                  }
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#0E3B2E] hover:bg-[#081C17] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  Quote {activeForm.code}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenQuote({
                      tab: 'sample',
                      product: `${activeForm.name} (${activeForm.code})`,
                    })
                  }
                  className="w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-[#0B261F] bg-[#F1F3F0] hover:bg-[#E1E5DF] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  Request {activeForm.code} Sample
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Raw Material Bases Comparison Row with Real Feedstock Imagery */}
        <div className="mt-14">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
            <h3 className="font-display text-xl font-bold text-[#0B261F]">
              Raw Material Bases &amp; Specialty Surface Treatments
            </h3>
            <p className="text-xs text-[#617069]">
              Acid-Washed (pH 5–7, ≤ 1% Ash) · Impregnated (KI + KOH, Phosphoric Acid, NaOH)
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RAW_MATERIAL_BASES.map((base, idx) => (
              <div
                key={base.id}
                className="bg-white border border-[#E1E5DF] rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-4 pb-4 border-b border-[#E1E5DF]">
                    <img
                      src={base.image}
                      alt={base.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-lg object-cover border border-[#E1E5DF] shrink-0 bg-[#F8F9F7]"
                    />
                    <div>
                      <span className="font-mono text-xs text-[#8D661C] font-semibold">
                        0{idx + 1}. Feedstock
                      </span>
                      <h4 className="mt-0.5 font-display text-lg font-bold text-[#0B261F]">
                        {base.name}
                      </h4>
                      <span className="font-mono text-xs text-[#0E3B2E] tabular-nums">
                        {base.iodineCapability}
                      </span>
                    </div>
                  </div>
                  <p className="mt-4 text-xs font-medium text-[#4A5852]">{base.poreStructure}</p>
                  <p className="mt-2 text-sm text-[#44524C] leading-relaxed">{base.strengths}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#E1E5DF] flex items-center justify-between gap-3">
                  <p className="text-xs text-[#617069] leading-snug">{base.idealFor}</p>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenQuote({
                        tab: 'quote',
                        rawMaterial: base.name,
                      })
                    }
                    className="text-xs font-semibold text-[#0E3B2E] hover:text-[#8D661C] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Specify →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Brochure Carbon Grade Visual Strip */}
        <div className="mt-10 bg-white border border-[#E1E5DF] rounded-xl p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-4 flex items-center gap-4">
            <img
              src={PDF_IMAGES.coconutCarbonEmblem}
              alt="Coconut shell based granular steam activated carbon from brochure"
              referrerPolicy="no-referrer"
              className="w-24 h-24 object-contain shrink-0"
            />
            <div>
              <p className="text-xs font-semibold text-[#8D661C]">Brochure Reference Samples</p>
              <h4 className="font-display text-base font-bold text-[#0B261F] mt-0.5">
                Visual Mesh &amp; Granule Comparison
              </h4>
              <p className="text-xs text-[#55635D] mt-1 leading-relaxed">
                From coarse vapour-phase granules to fine-screened water and powdered media.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-3 gap-4">
            {[
              { img: PDF_IMAGES.sampleBowl1, title: 'Fine Powdered / -200 Mesh', sub: 'PAC & Acid-Washed Series' },
              { img: PDF_IMAGES.sampleBowl2, title: 'Medium Granular (8×30 / 12×40)', sub: 'Potable Water & Cartridge GAC' },
              { img: PDF_IMAGES.sampleBowl3, title: 'Coarse Granular (4×8 / 6×12)', sub: 'Air, Gas & CIL Gold Recovery' },
            ].map((sample) => (
              <div
                key={sample.title}
                className="flex flex-col sm:flex-row items-center gap-3 p-3 rounded-lg bg-[#F8F9F7] border border-[#E1E5DF]"
              >
                <img
                  src={sample.img}
                  alt={sample.title}
                  referrerPolicy="no-referrer"
                  className="w-16 h-14 object-contain shrink-0"
                />
                <div className="text-center sm:text-left min-w-0">
                  <p className="text-xs font-semibold text-[#0B261F] leading-snug">{sample.title}</p>
                  <p className="text-[11px] text-[#617069] mt-0.5">{sample.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
