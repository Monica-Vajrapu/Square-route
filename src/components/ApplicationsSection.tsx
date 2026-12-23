import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  APPLICATION_VERTICALS,
  LIQUID_PHASE_MATRIX,
  VAPOUR_PHASE_MATRIX,
} from '../data/carbonData';

interface ApplicationsSectionProps {
  onOpenQuote: (preset?: {
    tab?: 'quote' | 'sample' | 'technical';
    application?: string;
    grade?: string;
  }) => void;
}

export function ApplicationsSection({ onOpenQuote }: ApplicationsSectionProps) {
  const [activeAppId, setActiveAppId] = useState(APPLICATION_VERTICALS[0].id);
  const [phaseView, setPhaseView] = useState<'vapour' | 'liquid'>('vapour');

  const activeApp =
    APPLICATION_VERTICALS.find((a) => a.id === activeAppId) ?? APPLICATION_VERTICALS[0];

  const activePhaseRows = phaseView === 'vapour' ? VAPOUR_PHASE_MATRIX : LIQUID_PHASE_MATRIX;

  return (
    <section id="applications" className="py-16 lg:py-24 bg-[#F6F7F4] border-b border-[#DCE1D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DCE1D9]">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-px w-6 bg-[#C6983F]" aria-hidden="true" />
              <p className="text-xs font-semibold text-[#8B6318] tracking-wide">
                Industrial Applications &amp; Adsorption Engineering
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B261F] tracking-tight leading-[1.12]">
              Application-specific carbon grades across liquid and vapour phases.
            </h2>
          </div>
          <p className="text-sm text-[#4A5852] max-w-md leading-relaxed">
            Explore complete brochure specification tables across water treatment (standard and acid
            wash), air and gas odour control, metallurgical gold circuits, super activated carbon,
            and cigarette filter media.
          </p>
        </div>

        {/* Vertical Selector Bar (Clean single-row swipe on mobile) */}
        <div
          role="tablist"
          aria-label="Industrial applications"
          className="mt-6 sm:mt-8 flex overflow-x-auto no-scrollbar sm:flex-wrap gap-2 pb-1"
        >
          {APPLICATION_VERTICALS.map((app) => {
            const isSelected = app.id === activeAppId;
            return (
              <button
                key={app.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveAppId(app.id)}
                className={`px-3.5 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-medium rounded-lg border transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#0B261F] text-white border-[#0B261F] shadow-md shadow-[#061713]/15'
                    : 'bg-white text-[#3B4842] border-[#DCE1D9] hover:border-[#0E3B2E]'
                }`}
              >
                {app.name}
              </button>
            );
          })}
        </div>

        {/* Active Application Panel */}
        <div className="mt-5 sm:mt-6 bg-white border border-[#DCE1D9] rounded-xl p-4 sm:p-8 surface-elevated">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div>
                <p className="text-xs text-[#8B6318] font-semibold">
                  {activeApp.phase} · {activeApp.appearance}
                </p>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#0B261F]">
                  {activeApp.name}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#3E4C46] leading-relaxed">
                  {activeApp.summary}
                </p>
              </div>

              {/* Authentic Brochure Visual Showcase */}
              {activeApp.secondaryImage ? (
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl overflow-hidden border border-[#DCE1D9] bg-white h-44 group">
                    <img
                      src={activeApp.image}
                      alt={activeApp.imageAlt}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${
                        activeApp.imageFit === 'cover' ? 'object-cover' : 'object-contain p-2'
                      }`}
                    />
                  </div>
                  <div className="rounded-xl overflow-hidden border border-[#DCE1D9] bg-white h-44 group">
                    <img
                      src={activeApp.secondaryImage}
                      alt={`${activeApp.name} brochure reference`}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${
                        activeApp.id === 'gold' ? 'object-cover' : 'object-contain p-2'
                      }`}
                    />
                  </div>
                </div>
              ) : (
                <div className="rounded-xl overflow-hidden border border-[#DCE1D9] bg-[#F6F7F4]/50 p-4">
                  <img
                    src={activeApp.image}
                    alt={activeApp.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-48 sm:h-52 object-contain"
                  />
                </div>
              )}

              <ul className="space-y-2 pt-2 border-t border-[#E1E5DF]">
                {activeApp.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#2E3B35]">
                    <Check className="w-4 h-4 text-[#0E3B2E] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onOpenQuote({
                      tab: 'sample',
                      application: activeApp.name,
                    })
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#0E3B2E] hover:bg-[#081C17] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  Request {activeApp.name} Sample
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenQuote({
                      tab: 'technical',
                      application: activeApp.name,
                    })
                  }
                  className="inline-flex items-center px-4 py-2.5 text-sm font-medium text-[#0B261F] bg-[#F1F3F0] hover:bg-[#E1E5DF] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  Discuss Spec
                </button>
              </div>
            </div>

            {/* Specification Data Tables */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="mb-3">
                  <h4 className="text-sm font-semibold text-[#0B261F]">{activeApp.specTitle}</h4>
                  <p className="text-xs font-mono text-[#617069] mt-1">
                    Appearance: {activeApp.appearance} · Meshes: {activeApp.meshRange}
                  </p>
                </div>

                <div className="overflow-x-auto border border-[#E1E5DF] rounded-lg">
                  <table className="w-full text-left border-collapse min-w-[480px]">
                    <thead>
                      <tr className="bg-[#0B261F] text-white text-xs">
                        <th className="py-3 px-4 font-semibold">Parameter</th>
                        {activeApp.columns.map((col) => (
                          <th
                            key={col}
                            className="py-3 px-3 font-mono font-semibold text-[#D7AE5E] whitespace-nowrap border-l border-white/10"
                          >
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E1E5DF] text-xs">
                      {activeApp.rows.map((row, idx) => (
                        <tr key={row.label} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F8F9F7]'}>
                          <td className="py-3 px-4 font-medium text-[#111A16] whitespace-nowrap">
                            {row.label}
                          </td>
                          {row.values.map((val, cIdx) => (
                            <td
                              key={cIdx}
                              className="py-3 px-3 font-mono text-[#2E3B35] tabular-nums whitespace-nowrap border-l border-[#E1E5DF]"
                            >
                              {val}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Optional Secondary Specification Table (e.g., Acid Wash Water Treatment) */}
              {activeApp.secondarySpec && (
                <div>
                  <div className="mb-3">
                    <h4 className="text-sm font-semibold text-[#0B261F]">
                      {activeApp.secondarySpec.title}
                    </h4>
                    <p className="text-xs font-mono text-[#617069] mt-1">
                      Appearance: {activeApp.secondarySpec.appearance} · Meshes:{' '}
                      {activeApp.secondarySpec.meshRange}
                    </p>
                  </div>

                  <div className="overflow-x-auto border border-[#E1E5DF] rounded-lg">
                    <table className="w-full text-left border-collapse min-w-[480px]">
                      <thead>
                        <tr className="bg-[#0E3B2E] text-white text-xs">
                          <th className="py-3 px-4 font-semibold">Parameter</th>
                          {activeApp.secondarySpec.columns.map((col) => (
                            <th
                              key={col}
                              className="py-3 px-3 font-mono font-semibold text-[#D7AE5E] whitespace-nowrap border-l border-white/10"
                            >
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E1E5DF] text-xs">
                        {activeApp.secondarySpec.rows.map((row, idx) => (
                          <tr
                            key={row.label}
                            className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F8F9F7]'}
                          >
                            <td className="py-3 px-4 font-medium text-[#111A16] whitespace-nowrap">
                              {row.label}
                            </td>
                            {row.values.map((val, cIdx) => (
                              <td
                                key={cIdx}
                                className="py-3 px-3 font-mono text-[#2E3B35] tabular-nums whitespace-nowrap border-l border-[#E1E5DF]"
                              >
                                {val}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Brochure Page 12: Complete Vapour Phase & Liquid Phase Industry Reference Matrix */}
        <div className="mt-10 sm:mt-12 bg-white border border-[#E1E5DF] rounded-xl p-4 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 sm:pb-6 border-b border-[#E1E5DF]">
            <div>
              <p className="text-xs font-semibold text-[#8D661C]">
                Domestic &amp; Industrial Use Directory
              </p>
              <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0B261F]">
                Complete Vapour Phase &amp; Liquid Phase Industry Matrix
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Filter industry matrix by phase"
              className="grid grid-cols-2 sm:inline-flex p-1 bg-[#F1F3F0] rounded-lg border border-[#E1E5DF] w-full sm:w-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={phaseView === 'vapour'}
                onClick={() => setPhaseView('vapour')}
                className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  phaseView === 'vapour'
                    ? 'bg-[#0B261F] text-white'
                    : 'text-[#44524C] hover:text-[#0B261F]'
                }`}
              >
                Vapour Phase (7)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={phaseView === 'liquid'}
                onClick={() => setPhaseView('liquid')}
                className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  phaseView === 'liquid'
                    ? 'bg-[#0B261F] text-white'
                    : 'text-[#44524C] hover:text-[#0B261F]'
                }`}
              >
                Liquid Phase (6)
              </button>
            </div>
          </div>

          <div className="mt-6 overflow-x-auto border border-[#E1E5DF] rounded-lg">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-[#0B261F] text-white text-xs">
                  <th className="py-3 px-4 font-semibold">Recommended Product</th>
                  <th className="py-3 px-4 font-semibold">Industry</th>
                  <th className="py-3 px-4 font-semibold">Process Description</th>
                  <th className="py-3 px-4 font-semibold">Typical Use</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E1E5DF] text-xs sm:text-sm">
                {activePhaseRows.map((row, idx) => (
                  <tr
                    key={row.industry + row.product}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F8F9F7]'}
                  >
                    <td className="py-3.5 px-4 font-mono text-xs font-semibold text-[#0E3B2E] whitespace-nowrap">
                      {row.product}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-[#0B261F] whitespace-nowrap">
                      {row.industry}
                    </td>
                    <td className="py-3.5 px-4 text-[#44524C] leading-relaxed">
                      {row.description}
                    </td>
                    <td className="py-3.5 px-4 text-[#2E3B35] leading-relaxed">
                      {row.typicalUse}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
