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

const PORE_VISUAL_WIDTHS: Record<'coconut' | 'coal' | 'wood', { micro: number; meso: number; macro: number }> = {
  coconut: { micro: 82, meso: 13, macro: 5 },
  coal: { micro: 54, meso: 32, macro: 14 },
  wood: { micro: 26, meso: 44, macro: 30 },
};

export function ProductPortfolio({ onOpenQuote }: ProductPortfolioProps) {
  const [activeFormId, setActiveFormId] = useState<'gac' | 'pac' | 'eac'>('gac');
  const activeForm = PRODUCT_FORMS.find((f) => f.id === activeFormId) ?? PRODUCT_FORMS[0];

  return (
    <section id="products" className="py-16 lg:py-24 bg-white border-b border-[#DCE1D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#DCE1D9]">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-px w-6 bg-[#C6983F]" aria-hidden="true" />
              <p className="text-xs font-semibold text-[#8B6318] tracking-wide">
                Product Portfolio &amp; Feedstock Capabilities
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B261F] tracking-tight leading-[1.12]">
              Three physical forms engineered across three raw material bases.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#4A5852] max-w-md leading-relaxed">
            Every order is manufactured to buyer-approved particle size, iodine number, CTC
            activity, ash limit, and pH specification—including Acid-Washed (AW) and Chemically
            Impregnated (IMC) finishes.
          </p>
        </div>

        {/* Interactive Form Selector + Detailed Engineering Showcase */}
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
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer flex items-center gap-4 ${
                    isSelected
                      ? 'bg-[#0B261F] text-white border-[#0B261F] shadow-lg shadow-[#061713]/15'
                      : 'bg-[#F6F7F4] text-[#111A16] border-[#DCE1D9] hover:border-[#0E3B2E]/60 hover:bg-white'
                  }`}
                >
                  <img
                    src={form.image}
                    alt={form.imageAlt}
                    referrerPolicy="no-referrer"
                    className={`w-18 h-16 rounded-lg object-contain bg-white p-1.5 shrink-0 border ${
                      isSelected ? 'border-[#DFB664]/50' : 'border-[#DCE1D9]'
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className={`font-mono text-xs font-semibold ${
                          isSelected ? 'text-[#DFB664]' : 'text-[#8B6318]'
                        }`}
                      >
                        0{index + 1}. {form.code}
                      </span>
                      <span
                        className={`font-mono text-[11px] tabular-nums whitespace-nowrap ${
                          isSelected ? 'text-[#B7C7C0]' : 'text-[#55635D]'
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

          {/* Right: Active Form Deep Profile with Large Material Showcase Banner */}
          <div className="lg:col-span-8 bg-white border border-[#DCE1D9] rounded-xl overflow-hidden surface-elevated">
            {/* Full-Width High-Impact Material Studio Header (Authentic PDF Specimen) */}
            <div className="relative h-56 sm:h-60 w-full bg-gradient-to-b from-white via-[#F6F8F5] to-[#EAEFE9] overflow-hidden group border-b border-[#DCE1D9]">
              <img
                src={activeForm.image}
                alt={activeForm.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain object-center p-6 pb-20 transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061713]/92 via-[#061713]/35 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <p className="text-xs text-[#DFB664] font-medium">
                    Available Feedstocks: {activeForm.rawMaterials.join(' · ')}
                  </p>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-white">
                    {activeForm.name} ({activeForm.code})
                  </h3>
                </div>
                <span className="font-mono text-xs text-white/90 whitespace-nowrap">
                  {activeForm.meshRange}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-sm sm:text-base text-[#3E4C46] leading-relaxed">
                {activeForm.description}
              </p>

              {/* Technical Range Bar */}
              <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-y border-[#DCE1D9]">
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
                      <li key={use} className="flex items-start gap-2.5 text-sm text-[#2E3B35]">
                        <Check className="w-4 h-4 text-[#0E3B2E] shrink-0 mt-0.5" />
                        <span>{use}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-xs text-[#617069]">
                    Reference Grades:{' '}
                    <span className="font-mono text-[#0B261F] font-medium">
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
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0E3B2E] hover:bg-[#061713] rounded-md transition-colors whitespace-nowrap cursor-pointer"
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
                    className="w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-[#0B261F] bg-[#ECEFE9] hover:bg-[#DCE1D9] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Request {activeForm.code} Sample
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Raw Material Bases Comparison Row with Pore Distribution Visualizers */}
        <div className="mt-16">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
            <h3 className="font-display text-2xl font-semibold text-[#0B261F]">
              Raw Material Bases &amp; Pore Architecture
            </h3>
            <p className="text-xs text-[#55635D]">
              Acid-Washed (pH 4–7, ≤ 1% Ash) · Impregnated (KI + KOH, Phosphoric Acid, NaOH)
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RAW_MATERIAL_BASES.map((base, idx) => {
              const pores = PORE_VISUAL_WIDTHS[base.id];
              return (
                <div
                  key={base.id}
                  className="bg-[#F6F7F4] border border-[#DCE1D9] hover:border-[#C6983F]/70 rounded-xl p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 surface-elevated"
                >
                  <div>
                    <div className="flex items-center gap-4 pb-4 border-b border-[#DCE1D9]">
                      <img
                        src={base.image}
                        alt={base.name}
                        referrerPolicy="no-referrer"
                        className="w-20 h-20 rounded-xl object-contain border border-[#DCE1D9] shrink-0 bg-white p-1.5"
                      />
                      <div>
                        <span className="font-mono text-xs text-[#8B6318] font-semibold">
                          0{idx + 1}. Feedstock
                        </span>
                        <h4 className="mt-0.5 font-display text-lg font-semibold text-[#0B261F]">
                          {base.name}
                        </h4>
                        <span className="font-mono text-xs text-[#0E3B2E] font-medium tabular-nums">
                          {base.iodineCapability}
                        </span>
                      </div>
                    </div>

                    <p className="mt-4 text-xs font-semibold text-[#0B261F]">{base.poreStructure}</p>

                    {/* Micro / Meso / Macro Pore Distribution Visual Bar */}
                    <div className="mt-2.5 space-y-1">
                      <div className="h-2 w-full rounded-full overflow-hidden flex bg-[#DCE1D9]">
                        <div
                          style={{ width: `${pores.micro}%` }}
                          className="bg-[#0B261F]"
                          title="Micropores"
                        />
                        <div
                          style={{ width: `${pores.meso}%` }}
                          className="bg-[#C6983F]"
                          title="Mesopores"
                        />
                        <div
                          style={{ width: `${pores.macro}%` }}
                          className="bg-[#7F988E]"
                          title="Macropores"
                        />
                      </div>
                      <div className="flex items-center justify-between text-[10px] font-mono text-[#617069]">
                        <span>Micro {pores.micro}%</span>
                        <span>Meso {pores.meso}%</span>
                        <span>Macro {pores.macro}%</span>
                      </div>
                    </div>

                    <p className="mt-3.5 text-sm text-[#44524C] leading-relaxed">
                      {base.strengths}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#DCE1D9] flex items-center justify-between gap-3">
                    <p className="text-xs text-[#55635D] leading-snug">{base.idealFor}</p>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenQuote({
                          tab: 'quote',
                          rawMaterial: base.name,
                        })
                      }
                      className="text-xs font-semibold text-[#0E3B2E] hover:text-[#8B6318] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Specify →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* High-Contrast Specimen Tray Exhibit Bar */}
        <div className="mt-12 bg-[#0B261F] text-white rounded-xl p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center surface-dark-glow border border-[#164E3E]/60">
          <div className="lg:col-span-4 flex items-center gap-4">
            <div className="w-24 h-24 rounded-lg bg-white p-2 flex items-center justify-center shrink-0">
              <img
                src={PDF_IMAGES.coconutCarbonEmblem}
                alt="Coconut shell based granular steam activated carbon from brochure"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#DFB664]">Brochure Specimen Exhibit</p>
              <h4 className="font-display text-lg font-semibold text-white mt-0.5">
                Real Mesh &amp; Granule Textures
              </h4>
              <p className="text-xs text-[#BFD0C9] mt-1 leading-relaxed">
                From fine-milled PAC to coarse vapour and CIL gold recovery granules.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { img: PDF_IMAGES.sampleBowl1, title: 'Fine Powdered / -200 Mesh', sub: 'PAC & Acid-Washed Series' },
              { img: PDF_IMAGES.sampleBowl2, title: 'Medium Granular (8×30 / 12×40)', sub: 'Potable Water & Cartridge GAC' },
              { img: PDF_IMAGES.sampleBowl3, title: 'Coarse Granular (4×8 / 6×12)', sub: 'Air, Gas & CIL Gold Recovery' },
            ].map((sample) => (
              <div
                key={sample.title}
                className="flex items-center gap-3.5 p-3.5 rounded-lg bg-[#0E3027] border border-white/10"
              >
                <div className="w-16 h-14 rounded-md bg-white p-1 flex items-center justify-center shrink-0">
                  <img
                    src={sample.img}
                    alt={sample.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white leading-snug">{sample.title}</p>
                  <p className="text-[11px] text-[#AFC1B9] mt-0.5">{sample.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
