import { useMemo, useState } from 'react';
import { ArrowRight, Check, Download, Search } from 'lucide-react';
import {
  CLIENT_ASSETS,
  GAC_DEFINITION,
  PDF_IMAGES,
  QUALITY_PARAMETERS,
  SERIES_MATRIX,
  SIEVE_CONVERSIONS,
  TDS_GRADES,
  TYPICAL_SPECS_OVERVIEW,
  type SeriesGradeRow,
} from '../data/carbonData';

interface TechnicalExplorerProps {
  onOpenQuote: (preset?: {
    tab?: 'quote' | 'sample' | 'technical';
    product?: string;
    grade?: string;
    mesh?: string;
  }) => void;
}

type SpecTab = 'tds' | 'matrix' | 'sieve-qc' | 'typical';
type SeriesFilter = 'All' | SeriesGradeRow['series'];

const ASTM_TDS_ROWS = [
  { label: 'Particle Size Distribution', method: 'ASTM D 2862', key: 'particleSizeDist' as const },
  { label: 'Apparent Density', method: 'ASTM D 2854', key: 'apparentDensity' as const },
  { label: 'Moisture Content', method: 'ASTM D 2867', key: 'moisture' as const },
  { label: 'Total Ash Content', method: 'ASTM D 2866', key: 'totalAsh' as const },
  { label: 'CTC Activity', method: 'ASTM D 3467', key: 'ctcActivity' as const },
  { label: 'Iodine Number', method: 'ASTM D 4607', key: 'iodineSpec' as const },
  { label: 'Ball Pan Hardness', method: 'ASTM D 3802', key: 'ballPanHardness' as const },
  { label: 'pH Value', method: 'ASTM D 3838', key: 'ph' as const },
];

const COMMON_MESH_PRESETS = [
  { label: '4 × 8', upper: '4', lower: '8', note: 'Vapour phase & coarse air filters' },
  { label: '6 × 12', upper: '6', lower: '12', note: 'CIL / CIP gold recovery' },
  { label: '8 × 30', upper: '8', lower: '30', note: 'Standard municipal & potable water' },
  { label: '12 × 40', upper: '12', lower: '40', note: 'High-rate water & residential filters' },
  { label: '20 × 60', upper: '20', lower: '60', note: 'Point-of-use & fine cartridge beds' },
];

export function TechnicalExplorer({ onOpenQuote }: TechnicalExplorerProps) {
  const [activeTab, setActiveTab] = useState<SpecTab>('tds');

  // Tab 1: TDS comparison selection (allow 1 to 3 grades)
  const [selectedTdsIds, setSelectedTdsIds] = useState<string[]>([
    'efc-1000',
    'efc-1100',
    'efc-1200',
  ]);

  // Tab 2: Full series matrix filters
  const [seriesFilter, setSeriesFilter] = useState<SeriesFilter>('All');
  const [minIodine, setMinIodine] = useState<number>(800);
  const [searchQuery, setSearchQuery] = useState('');

  // Tab 3: Sieve converter state
  const [upperSieve, setUpperSieve] = useState('8');
  const [lowerSieve, setLowerSieve] = useState('30');

  const toggleTdsGrade = (id: string) => {
    setSelectedTdsIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const comparedGrades = useMemo(
    () => TDS_GRADES.filter((g) => selectedTdsIds.includes(g.id)),
    [selectedTdsIds]
  );

  const filteredSeries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERIES_MATRIX.filter((row) => {
      if (seriesFilter !== 'All' && row.series !== seriesFilter) return false;
      if (row.iodine < minIodine) return false;
      if (
        q &&
        !row.product.toLowerCase().includes(q) &&
        !row.meshSizes.toLowerCase().includes(q) &&
        !(row.extraNote ?? '').toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [seriesFilter, minIodine, searchQuery]);

  const upperMm = SIEVE_CONVERSIONS.find((s) => s.sieve === upperSieve)?.mm ?? '2.36';
  const lowerMm = SIEVE_CONVERSIONS.find((s) => s.sieve === lowerSieve)?.mm ?? '0.60';

  return (
    <section id="specifications" className="py-16 lg:py-24 bg-white border-b border-[#DCE1D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Authentic Document Links */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DCE1D9]">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-2.5">
              <span className="h-px w-6 bg-[#C6983F]" />
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8D661C]">
                Technical Specifications &amp; Laboratory Standards
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B261F] tracking-tight">
              Verified ASTM data sheets, full 24-grade matrix, and sieve tooling.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={CLIENT_ASSETS.tdsPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-[#0B261F] bg-[#F6F7F4] hover:bg-[#ECEFEA] border border-[#DCE1D9] rounded-md transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4 text-[#0E3B2E]" />
              Download TDS (PDF)
            </a>
            <a
              href={CLIENT_ASSETS.brochurePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-[#0B261F] bg-[#F6F7F4] hover:bg-[#ECEFEA] border border-[#DCE1D9] rounded-md transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4 text-[#0E3B2E]" />
              Full Brochure (PDF)
            </a>
          </div>
        </div>

        {/* GAC Technical Note from Technical Data Sheet PDF */}
        <div className="mt-6 bg-[#F6F7F4] border border-[#DCE1D9] rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <img
            src={PDF_IMAGES.coconutCarbonEmblem}
            alt="Coconut shell based granular steam activated carbon emblem"
            referrerPolicy="no-referrer"
            className="w-20 h-20 object-contain bg-white rounded-lg border border-[#DCE1D9] p-1.5 shrink-0 shadow-xs"
          />
          <div>
            <h3 className="text-xs font-semibold text-[#0B261F]">
              About Granular Activated Carbon (GAC) &amp; Micropore Adsorption
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[#44524C] leading-relaxed">
              {GAC_DEFINITION}
            </p>
          </div>
        </div>

        {/* Segmented Control Tabs (Swipeable single row on mobile) */}
        <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3 sm:gap-4">
          <div
            role="tablist"
            aria-label="Technical specification views"
            className="flex overflow-x-auto no-scrollbar sm:inline-flex sm:flex-wrap items-center gap-1 p-1 bg-[#F1F3F0] rounded-lg border border-[#E1E5DF] max-w-full"
          >
            {[
              { id: 'tds' as const, label: 'EFC 8×30 TDS (7)' },
              { id: 'matrix' as const, label: 'Series Matrix (24)' },
              { id: 'sieve-qc' as const, label: 'Mesh & 20 QC Tests' },
              { id: 'typical' as const, label: 'Typical Export Specs' },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 sm:px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'bg-[#0B261F] text-white' : 'text-[#44524C] hover:text-[#0B261F]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-[#617069]">
            Certifications: NSF/ANSI/CAN 61 · ISO 9001 · ISO 14001 · Batch COA Provided
          </p>
        </div>

        {/* TAB 1: EFC 8x30 TDS Comparator */}
        {activeTab === 'tds' && (
          <div className="mt-8 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-[#F8F9F7] border border-[#E1E5DF] rounded-lg p-4">
              <div className="flex items-center gap-4">
                <img
                  src={PDF_IMAGES.activatedCarbonPile}
                  alt="Coconut shell based granular steam activated carbon"
                  referrerPolicy="no-referrer"
                  className="hidden sm:block w-24 h-12 object-contain rounded bg-white border border-[#E1E5DF] p-1 shrink-0"
                />
                <div>
                  <h3 className="text-sm font-semibold text-[#0B261F]">
                    Select up to 3 Coconut Shell 8 × 30 Steam-Activated Grades to Compare
                  </h3>
                  <p className="text-xs text-[#617069] mt-0.5">
                    Exact specifications from all 7 Technical Data Sheet PDFs (2.360 mm × 0.600 mm)
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {TDS_GRADES.map((grade) => {
                  const selected = selectedTdsIds.includes(grade.id);
                  return (
                    <button
                      key={grade.id}
                      type="button"
                      onClick={() => toggleTdsGrade(grade.id)}
                      aria-pressed={selected}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                        selected
                          ? 'bg-[#0E3B2E] text-white border-[#0E3B2E]'
                          : 'bg-white text-[#3B4842] border-[#CBD2C8] hover:border-[#0E3B2E]'
                      }`}
                    >
                      {selected && <Check className="w-3.5 h-3.5 text-[#D7AE5E]" />}
                      {grade.iodineNumber} IV
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Side-by-Side ASTM Spec Table */}
            <p className="sm:hidden text-[11px] font-mono text-[#617069]">
              Swipe table horizontally to compare grades →
            </p>
            <div className="overflow-x-auto surface-elevated rounded-2xl">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="bg-[#061713] text-white">
                    <th className="py-3.5 px-5 text-xs font-semibold tracking-wide">
                      Characters / Parameter
                    </th>
                    <th className="py-3.5 px-4 text-xs font-semibold tracking-wide text-[#DFB664]">
                      Test Methods
                    </th>
                    {comparedGrades.map((grade) => (
                      <th
                        key={grade.id}
                        className="py-3.5 px-5 text-xs font-semibold font-mono text-white border-l border-white/10"
                      >
                        <div>{grade.code}</div>
                        <div className="text-[11px] font-sans font-normal text-[#B7C7C0] mt-0.5">
                          CTC {grade.ctcActivity} · {grade.meshMm}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E1E5DF] text-sm">
                  {ASTM_TDS_ROWS.map((row, rowIndex) => (
                    <tr
                      key={row.label}
                      className={rowIndex % 2 === 0 ? 'bg-white' : 'bg-[#F8F9F7]'}
                    >
                      <td className="py-3.5 px-5 font-medium text-[#111A16]">{row.label}</td>
                      <td className="py-3.5 px-4 font-mono text-xs text-[#617069] whitespace-nowrap">
                        {row.method}
                      </td>
                      {comparedGrades.map((grade) => (
                        <td
                          key={grade.id}
                          className="py-3.5 px-5 font-mono text-xs sm:text-sm text-[#0B261F] font-medium tabular-nums border-l border-[#E1E5DF]"
                        >
                          {grade[row.key]}
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr className="bg-[#F1F3F0]/70">
                    <td className="py-4 px-5 font-medium text-[#111A16]">Recommended Use</td>
                    <td className="py-4 px-4 text-xs text-[#617069]">Field Fit</td>
                    {comparedGrades.map((grade) => (
                      <td
                        key={grade.id}
                        className="py-4 px-5 text-xs text-[#3B4842] leading-relaxed border-l border-[#E1E5DF]"
                      >
                        <p>{grade.idealApplication}</p>
                        <button
                          type="button"
                          onClick={() =>
                            onOpenQuote({
                              tab: 'quote',
                              product: 'Granular Activated Carbon (GAC)',
                              grade: grade.code,
                              mesh: '8 × 30 US Mesh',
                            })
                          }
                          className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#0E3B2E] hover:text-[#8D661C] cursor-pointer"
                        >
                          Request quote for {grade.iodineNumber} IV
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: Full Product Series Matrix (All 24 Brochure Grades) */}
        {activeTab === 'matrix' && (
          <div className="mt-8 space-y-5">
            {/* Filter Controls */}
            <div className="bg-[#F8F9F7] border border-[#E1E5DF] rounded-lg p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    'All',
                    'Granular (G)',
                    'Acid Wash (AW)',
                    'Powdered (PAC)',
                    'Impregnated (IMC)',
                  ] as SeriesFilter[]
                ).map((series) => (
                  <button
                    key={series}
                    type="button"
                    onClick={() => setSeriesFilter(series)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                      seriesFilter === series
                        ? 'bg-[#0E3B2E] text-white border-[#0E3B2E]'
                        : 'bg-white text-[#44524C] border-[#CBD2C8] hover:border-[#0E3B2E]'
                    }`}
                  >
                    {series}
                  </button>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4 w-full lg:w-auto">
                <label className="flex items-center justify-between sm:justify-start gap-2.5 text-xs text-[#3B4842]">
                  <span className="whitespace-nowrap">
                    Min Iodine: <strong className="font-mono tabular-nums">{minIodine} mg/g</strong>
                  </span>
                  <input
                    type="range"
                    min={800}
                    max={2000}
                    step={100}
                    value={minIodine}
                    onChange={(e) => setMinIodine(Number(e.target.value))}
                    className="w-32 sm:w-28 accent-[#0E3B2E] cursor-pointer"
                  />
                </label>

                <div className="relative w-full sm:w-48">
                  <Search className="w-3.5 h-3.5 text-[#617069] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter grade or mesh..."
                    aria-label="Filter grades or mesh sizes"
                    className="pl-8 pr-3 py-2 sm:py-1.5 text-xs bg-white border border-[#CBD2C8] rounded-md text-[#111A16] placeholder:text-[#7A8781] w-full"
                  />
                </div>
              </div>
            </div>

            {/* Matrix Table */}
            <div className="overflow-x-auto surface-elevated rounded-2xl">
              <table className="w-full text-left border-collapse min-w-[740px]">
                <thead>
                  <tr className="bg-[#061713] text-white text-xs">
                    <th className="py-3 px-4 font-semibold">Product Grade</th>
                    <th className="py-3 px-4 font-semibold">Type / Loading</th>
                    <th className="py-3 px-4 font-semibold">Iodine Value / pH / MBV</th>
                    <th className="py-3 px-4 font-semibold">Apparent Density</th>
                    <th className="py-3 px-4 font-semibold">Available Particle Size (US Mesh)</th>
                    <th className="py-3 px-4 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E1E5DF] text-xs sm:text-sm">
                  {filteredSeries.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-10 text-center text-sm text-[#617069]">
                        No grades match the selected filters.{' '}
                        <button
                          type="button"
                          onClick={() => {
                            setSeriesFilter('All');
                            setMinIodine(800);
                            setSearchQuery('');
                          }}
                          className="text-[#0E3B2E] font-semibold underline cursor-pointer"
                        >
                          Reset filters
                        </button>
                      </td>
                    </tr>
                  ) : (
                    filteredSeries.map((row, idx) => (
                      <tr
                        key={row.product}
                        className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F8F9F7]'}
                      >
                        <td className="py-3 px-4 font-mono font-semibold text-[#0B261F] whitespace-nowrap">
                          {row.product}
                        </td>
                        <td className="py-3 px-4 text-[#44524C] whitespace-nowrap">
                          <div>{row.type}</div>
                          {row.extraNote && (
                            <div className="text-[11px] text-[#8D661C] font-medium">
                              {row.extraNote}
                            </div>
                          )}
                        </td>
                        <td className="py-3 px-4 font-mono text-[#0B261F] tabular-nums whitespace-nowrap">
                          {row.iodineLabel}
                        </td>
                        <td className="py-3 px-4 font-mono text-[#44524C] tabular-nums whitespace-nowrap">
                          {row.apparentDensity}
                        </td>
                        <td className="py-3 px-4 font-mono text-xs text-[#44524C]">
                          {row.meshSizes}
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() =>
                              onOpenQuote({
                                tab: 'quote',
                                grade: row.product,
                                product:
                                  row.series === 'Powdered (PAC)'
                                    ? 'Powdered Activated Carbon (PAC)'
                                    : row.series === 'Impregnated (IMC)'
                                    ? 'Impregnated Carbon (IMC Series)'
                                    : row.series === 'Acid Wash (AW)'
                                    ? 'Acid-Washed Carbon (AW Series)'
                                    : 'Granular Activated Carbon (GAC)',
                              })
                            }
                            className="text-xs font-semibold text-[#0E3B2E] hover:text-[#8D661C] cursor-pointer"
                          >
                            Quote →
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: Interactive Sieve / Mesh Converter + 20 ASTM/JIS Quality Parameters */}
        {activeTab === 'sieve-qc' && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Interactive Mesh Range Calculator */}
            <div className="lg:col-span-5 bg-[#F8F9F7] border border-[#E1E5DF] rounded-xl p-6">
              <p className="text-xs font-semibold text-[#8D661C]">Particle Sizing Utility</p>
              <h3 className="mt-1 font-display text-xl font-bold text-[#0B261F]">
                US Mesh to Millimeter Converter
              </h3>
              <p className="mt-2 text-xs text-[#55635D] leading-relaxed">
                Select upper and lower US Sieve numbers to verify exact nominal aperture openings in
                millimeters before specifying your contract batch.
              </p>

              {/* Quick Presets */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {COMMON_MESH_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setUpperSieve(preset.upper);
                      setLowerSieve(preset.lower);
                    }}
                    className={`px-2.5 py-1 text-xs font-mono rounded border transition-colors cursor-pointer ${
                      upperSieve === preset.upper && lowerSieve === preset.lower
                        ? 'bg-[#0E3B2E] text-white border-[#0E3B2E]'
                        : 'bg-white text-[#3B4842] border-[#CBD2C8] hover:border-[#0E3B2E]'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="upper-sieve"
                    className="block text-xs font-medium text-[#3B4842] mb-1.5"
                  >
                    Coarse Limit (Upper Mesh)
                  </label>
                  <select
                    id="upper-sieve"
                    value={upperSieve}
                    onChange={(e) => setUpperSieve(e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono bg-white border border-[#CBD2C8] rounded-md text-[#0B261F]"
                  >
                    {SIEVE_CONVERSIONS.map((s) => (
                      <option key={s.sieve} value={s.sieve}>
                        Mesh {s.sieve} ({s.mm} mm)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="lower-sieve"
                    className="block text-xs font-medium text-[#3B4842] mb-1.5"
                  >
                    Fine Limit (Lower Mesh)
                  </label>
                  <select
                    id="lower-sieve"
                    value={lowerSieve}
                    onChange={(e) => setLowerSieve(e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono bg-white border border-[#CBD2C8] rounded-md text-[#0B261F]"
                  >
                    {SIEVE_CONVERSIONS.map((s) => (
                      <option key={s.sieve} value={s.sieve}>
                        Mesh {s.sieve} ({s.mm} mm)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Calculated Result */}
              <div className="mt-5 p-4 bg-[#0B261F] text-white rounded-lg">
                <div className="text-xs text-[#B7C7C0]">Selected Particle Specification</div>
                <div className="mt-1 flex items-baseline justify-between gap-4">
                  <span className="font-mono text-xl font-semibold text-[#D7AE5E] tabular-nums">
                    {upperSieve} × {lowerSieve} US Mesh
                  </span>
                  <span className="font-mono text-sm text-white tabular-nums">
                    {upperMm} mm – {lowerMm} mm
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onOpenQuote({
                      tab: 'quote',
                      mesh: `${upperSieve} × ${lowerSieve} US Mesh (${upperMm}–${lowerMm} mm)`,
                    })
                  }
                  className="mt-4 w-full py-2 px-3 text-xs font-semibold text-[#081C17] bg-[#D7AE5E] hover:bg-[#E2BD75] rounded-md transition-colors cursor-pointer"
                >
                  Request Quote for {upperSieve} × {lowerSieve} Mesh
                </button>
              </div>

              {/* Compact Reference Grid */}
              <div className="mt-5">
                <p className="text-xs font-medium text-[#44524C] mb-2">
                  Complete Brochure Sieve Number to mm Reference
                </p>
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-1.5">
                  {SIEVE_CONVERSIONS.map((entry) => (
                    <div
                      key={entry.sieve}
                      className="bg-white border border-[#E1E5DF] rounded px-2 py-1.5 text-center"
                    >
                      <div className="font-mono text-[11px] font-semibold text-[#0B261F]">
                        {entry.sieve}
                      </div>
                      <div className="font-mono text-[10px] text-[#617069] tabular-nums">
                        {entry.mm}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: 20 Quality Parameters Table */}
            <div className="lg:col-span-7">
              <div className="flex items-baseline justify-between gap-4 mb-3">
                <h3 className="font-display text-xl font-bold text-[#0B261F]">
                  20 In-House Laboratory Quality Parameters
                </h3>
                <span className="text-xs text-[#617069]">ASTM · JIS · Speakman · IS Norms</span>
              </div>
              <div className="overflow-x-auto border border-[#E1E5DF] rounded-xl">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#0B261F] text-white text-xs">
                      <th className="py-2.5 px-3 font-semibold w-10">Sl.</th>
                      <th className="py-2.5 px-3 font-semibold">Parameter</th>
                      <th className="py-2.5 px-3 font-semibold">Unit</th>
                      <th className="py-2.5 px-3 font-semibold">Test Method</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E1E5DF] text-xs">
                    {QUALITY_PARAMETERS.map((qp, idx) => (
                      <tr key={qp.no} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F8F9F7]'}>
                        <td className="py-2 px-3 font-mono text-[#617069] tabular-nums">
                          {String(qp.no).padStart(2, '0')}
                        </td>
                        <td className="py-2 px-3 font-medium text-[#111A16]">{qp.parameter}</td>
                        <td className="py-2 px-3 font-mono text-[#44524C]">{qp.unit}</td>
                        <td className="py-2 px-3 font-mono text-[#0E3B2E] font-medium whitespace-nowrap">
                          {qp.method}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: Typical Commercial & Technical Export Specifications (All 15 Rows) */}
        {activeTab === 'typical' && (
          <div className="mt-8 space-y-4">
            <div className="overflow-x-auto surface-elevated rounded-2xl">
              <table className="w-full text-left border-collapse min-w-[540px]">
                <thead>
                  <tr className="bg-[#061713] text-white text-xs">
                    <th className="py-3.5 px-5 font-semibold">Parameter</th>
                    <th className="py-3.5 px-5 font-semibold text-[#DFB664]">
                      Unit / Export Specification
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E1E5DF] text-sm">
                  {TYPICAL_SPECS_OVERVIEW.map((row, idx) => (
                    <tr
                      key={row.parameter}
                      className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F8F9F7]'}
                    >
                      <td className="py-3 px-5 font-medium text-[#111A16]">{row.parameter}</td>
                      <td className="py-3 px-5 font-mono text-xs sm:text-sm text-[#0B261F] tabular-nums">
                        {row.spec}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#617069]">
              *Actual specifications vary by grade and application. Detailed ASTM technical data
              sheets and pre-production laboratory samples are provided with every quotation.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
