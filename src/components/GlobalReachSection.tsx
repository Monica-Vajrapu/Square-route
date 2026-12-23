import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { GLOBAL_MARKETS, type MarketCountry } from '../data/carbonData';

interface GlobalReachSectionProps {
  onOpenQuote: (preset?: {
    tab?: 'quote' | 'sample' | 'technical';
    destination?: string;
    application?: string;
  }) => void;
}

type RegionFilter = 'Key Target Markets' | MarketCountry['region'] | 'All Markets';

const REGION_TABS: RegionFilter[] = [
  'Key Target Markets',
  'Europe',
  'Asia & Middle East',
  'Americas',
  'Africa & Oceania',
  'All Markets',
];

// Origin hub (South India export corridor)
const INDIA_HUB = { x: 682, y: 274 };

export function GlobalReachSection({ onOpenQuote }: GlobalReachSectionProps) {
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('Key Target Markets');
  const [selectedCountry, setSelectedCountry] = useState<string>('Germany');

  const visibleMarkets = useMemo(() => {
    if (regionFilter === 'Key Target Markets') {
      return GLOBAL_MARKETS.filter((m) => m.isKeyTarget);
    }
    if (regionFilter === 'All Markets') {
      return GLOBAL_MARKETS;
    }
    return GLOBAL_MARKETS.filter((m) => m.region === regionFilter);
  }, [regionFilter]);

  const activeMarket =
    visibleMarkets.find((m) => m.name === selectedCountry) ?? visibleMarkets[0];

  return (
    <section id="global-reach" className="py-16 lg:py-24 bg-[#F6F7F4] border-b border-[#DCE1D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DCE1D9]">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-px w-6 bg-[#C6983F]" aria-hidden="true" />
              <p className="text-xs font-semibold text-[#8B6318] tracking-wide">
                Global Export Footprint
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B261F] tracking-tight leading-[1.12]">
              Serving industrial buyers, utilities, and mines across 30 countries worldwide.
            </h2>
          </div>
          <p className="text-sm text-[#4A5852] max-w-md leading-relaxed">
            Regular container shipments from Indian ports to major filtration, desalination,
            petrochemical, and gold-recovery hubs across Europe, North America, the Middle East,
            Asia-Pacific, and Africa.
          </p>
        </div>

        {/* Region Filter Tabs (Swipeable single row on mobile) */}
        <div
          role="tablist"
          aria-label="Filter export markets by region"
          className="mt-6 sm:mt-8 flex overflow-x-auto no-scrollbar sm:flex-wrap gap-2 pb-1"
        >
          {REGION_TABS.map((tab) => {
            const active = regionFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setRegionFilter(tab)}
                className={`px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0B261F] text-white border-[#0B261F] shadow-md shadow-[#061713]/15'
                    : 'bg-white text-[#44524C] border-[#DCE1D9] hover:border-[#0E3B2E]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Architectural Shipping Corridor Map + Active Corridor Spotlight */}
          <div className="lg:col-span-7 bg-[#061713] rounded-xl p-5 sm:p-6 border border-[#164E3E]/60 surface-dark-glow flex flex-col justify-between shadow-xl shadow-[#061713]/15">
            <div>
              <div className="flex items-center justify-between text-xs text-[#B7C7C0] mb-3">
                <span>Export Origin: India (FOB &amp; CIF Container Corridors)</span>
                <span className="font-mono text-[#DFB664] tabular-nums">
                  {visibleMarkets.length} Markets Displayed
                </span>
              </div>

              <svg
                viewBox="0 0 1000 490"
                className="w-full h-auto"
                role="img"
                aria-label="Global activated carbon export corridors from India"
              >
                {[100, 200, 300, 400].map((y) => (
                  <line
                    key={`lat-${y}`}
                    x1="20"
                    y1={y}
                    x2="980"
                    y2={y}
                    stroke="#FFFFFF"
                    strokeOpacity="0.06"
                    strokeDasharray="3 5"
                  />
                ))}
                {[160, 320, 480, 640, 800].map((x) => (
                  <line
                    key={`lon-${x}`}
                    x1={x}
                    y1="20"
                    x2={x}
                    y2="470"
                    stroke="#FFFFFF"
                    strokeOpacity="0.06"
                    strokeDasharray="3 5"
                  />
                ))}

                {/* Simplified clean continental silhouettes */}
                <g fill="#103127" stroke="#1E4B3E" strokeWidth="1.2">
                  <path d="M90,110 L175,90 L265,105 L295,145 L255,195 L235,230 L215,260 L195,255 L175,220 L130,195 L105,155 Z" />
                  <path d="M245,280 L295,285 L340,330 L325,390 L285,455 L265,440 L255,365 L235,315 Z" />
                  <path d="M465,125 L520,105 L575,112 L590,145 L560,188 L525,202 L485,195 L468,165 Z" />
                  <path d="M468,215 L540,210 L592,245 L588,315 L555,410 L515,418 L485,350 L460,285 Z" />
                  <path d="M585,120 L740,110 L865,145 L880,215 L830,275 L765,325 L725,295 L690,305 L665,265 L615,265 L585,220 Z" />
                  <path d="M842,195 L860,192 L856,222 L838,220 Z" />
                  <path d="M775,355 L855,345 L885,390 L865,435 L790,425 L765,390 Z" />
                </g>

                {/* Shipping Arcs from India to Visible Markets */}
                {visibleMarkets.map((market) => {
                  const midX = (INDIA_HUB.x + market.coords.x) / 2;
                  const midY = Math.min(INDIA_HUB.y, market.coords.y) - 44;
                  const isActive = activeMarket?.name === market.name;
                  return (
                    <path
                      key={`arc-${market.name}`}
                      d={`M ${INDIA_HUB.x} ${INDIA_HUB.y} Q ${midX} ${midY} ${market.coords.x} ${market.coords.y}`}
                      fill="none"
                      stroke={isActive ? '#F4CF7B' : '#DFB664'}
                      strokeWidth={isActive ? 2.4 : 1.05}
                      strokeOpacity={isActive ? 0.98 : 0.36}
                    />
                  );
                })}

                {/* India Origin Marker */}
                <g>
                  <circle cx={INDIA_HUB.x} cy={INDIA_HUB.y} r="10" fill="#DFB664" fillOpacity="0.22" />
                  <circle cx={INDIA_HUB.x} cy={INDIA_HUB.y} r="4.8" fill="#DFB664" />
                  <text
                    x={INDIA_HUB.x - 14}
                    y={INDIA_HUB.y + 21}
                    fill="#FFFFFF"
                    fontSize="11.5"
                    fontWeight="600"
                    fontFamily="Public Sans, sans-serif"
                  >
                    INDIA
                  </text>
                </g>

                {/* Destination Market Pins */}
                {visibleMarkets.map((market) => {
                  const isActive = activeMarket?.name === market.name;
                  return (
                    <g
                      key={`pin-${market.name}`}
                      onMouseEnter={() => setSelectedCountry(market.name)}
                      onClick={() => setSelectedCountry(market.name)}
                      className="cursor-pointer"
                    >
                      {isActive && (
                        <circle
                          cx={market.coords.x}
                          cy={market.coords.y}
                          r="11"
                          fill="#DFB664"
                          fillOpacity="0.22"
                        />
                      )}
                      <circle
                        cx={market.coords.x}
                        cy={market.coords.y}
                        r={isActive ? 5.8 : market.isKeyTarget ? 4.2 : 3.2}
                        fill={isActive ? '#FFFFFF' : '#DFB664'}
                        stroke="#061713"
                        strokeWidth="1.2"
                      />
                      {(isActive || market.isKeyTarget) && (
                        <text
                          x={market.coords.x + 9}
                          y={market.coords.y + 4}
                          fill={isActive ? '#FFFFFF' : '#D7E2DD'}
                          fontSize={isActive ? '12' : '10'}
                          fontWeight={isActive ? '600' : '500'}
                          fontFamily="Public Sans, sans-serif"
                        >
                          {market.name}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Interactive Active Corridor Bar */}
            {activeMarket && (
              <div className="mt-4 pt-4 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-mono text-[#DFB664]">
                    Active Export Corridor · India → {activeMarket.name} ({activeMarket.region})
                  </p>
                  <p className="text-xs sm:text-sm text-white mt-0.5">{activeMarket.focus}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onOpenQuote({
                      tab: 'quote',
                      destination: activeMarket.name,
                      application: activeMarket.focus,
                    })
                  }
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-2 text-xs font-semibold text-[#061713] bg-[#DFB664] hover:bg-[#E9C478] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Quote CIF {activeMarket.name}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Right: Structured Market Directory */}
          <div className="lg:col-span-5 bg-white border border-[#DCE1D9] rounded-xl p-6 surface-elevated flex flex-col">
            <div className="flex items-baseline justify-between gap-2 pb-4 border-b border-[#DCE1D9]">
              <h3 className="font-display text-xl font-semibold text-[#0B261F]">{regionFilter}</h3>
              <span className="font-mono text-xs text-[#617069] tabular-nums">
                {visibleMarkets.length} {visibleMarkets.length === 1 ? 'country' : 'countries'}
              </span>
            </div>

            <ul className="mt-3 divide-y divide-[#ECEFE9] max-h-[395px] overflow-y-auto pr-1">
              {visibleMarkets.map((market) => {
                const isActive = activeMarket?.name === market.name;
                return (
                  <li key={market.name}>
                    <button
                      type="button"
                      onMouseEnter={() => setSelectedCountry(market.name)}
                      onClick={() => setSelectedCountry(market.name)}
                      className={`w-full text-left py-3 px-3 rounded-lg transition-colors cursor-pointer ${
                        isActive ? 'bg-[#0B261F] text-white' : 'hover:bg-[#F6F7F4] text-[#111A16]'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="font-semibold text-sm">{market.name}</span>
                        <span
                          className={`text-xs ${isActive ? 'text-[#DFB664]' : 'text-[#617069]'}`}
                        >
                          {market.region}
                        </span>
                      </div>
                      <p
                        className={`mt-0.5 text-xs ${
                          isActive ? 'text-[#C7D3CE]' : 'text-[#4A5852]'
                        }`}
                      >
                        {market.focus}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
