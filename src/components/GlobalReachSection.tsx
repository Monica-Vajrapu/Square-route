import { useMemo, useState } from 'react';
import { GLOBAL_MARKETS, type MarketCountry } from '../data/carbonData';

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

export function GlobalReachSection() {
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('Key Target Markets');
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);

  const visibleMarkets = useMemo(() => {
    if (regionFilter === 'Key Target Markets') {
      return GLOBAL_MARKETS.filter((m) => m.isKeyTarget);
    }
    if (regionFilter === 'All Markets') {
      return GLOBAL_MARKETS;
    }
    return GLOBAL_MARKETS.filter((m) => m.region === regionFilter);
  }, [regionFilter]);

  return (
    <section id="global-reach" className="py-16 lg:py-24 bg-[#F8F9F7] border-b border-[#E1E5DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E1E5DF]">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#8D661C] tracking-wide mb-2">
              Global Export Footprint
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B261F] tracking-tight">
              Serving industrial buyers, utilities, and mines across 30 countries worldwide.
            </h2>
          </div>
          <p className="text-sm text-[#4A5852] max-w-md leading-relaxed">
            Regular container shipments from Indian ports to major filtration, desalination,
            petrochemical, and gold-recovery hubs across Europe, North America, the Middle East,
            Asia-Pacific, and Africa.
          </p>
        </div>

        {/* Region Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter export markets by region"
          className="mt-8 flex flex-wrap gap-1.5"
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
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#0B261F] text-white border-[#0B261F]'
                    : 'bg-white text-[#44524C] border-[#E1E5DF] hover:border-[#0E3B2E]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Architectural Shipping Corridor Map SVG */}
          <div className="lg:col-span-7 bg-[#081C17] rounded-xl p-5 sm:p-6 border border-[#0E2B23]">
            <div className="flex items-center justify-between text-xs text-[#B7C7C0] mb-3">
              <span>Export Origin: India (FOB &amp; CIF Container Corridors)</span>
              <span className="font-mono text-[#D7AE5E] tabular-nums">
                {visibleMarkets.length} Markets Displayed
              </span>
            </div>

            <svg
              viewBox="0 0 1000 490"
              className="w-full h-auto"
              role="img"
              aria-label="Global activated carbon export corridors from India"
            >
              {/* Subtle latitude/longitude grid */}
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
              <g fill="#12342A" stroke="#1E4B3E" strokeWidth="1.2">
                {/* North America */}
                <path d="M90,110 L175,90 L265,105 L295,145 L255,195 L235,230 L215,260 L195,255 L175,220 L130,195 L105,155 Z" />
                {/* South America */}
                <path d="M245,280 L295,285 L340,330 L325,390 L285,455 L265,440 L255,365 L235,315 Z" />
                {/* Europe */}
                <path d="M465,125 L520,105 L575,112 L590,145 L560,188 L525,202 L485,195 L468,165 Z" />
                {/* Africa */}
                <path d="M468,215 L540,210 L592,245 L588,315 L555,410 L515,418 L485,350 L460,285 Z" />
                {/* Middle East & Asia */}
                <path d="M585,120 L740,110 L865,145 L880,215 L830,275 L765,325 L725,295 L690,305 L665,265 L615,265 L585,220 Z" />
                {/* Japan / East Asia Islands */}
                <path d="M842,195 L860,192 L856,222 L838,220 Z" />
                {/* Australia / Oceania */}
                <path d="M775,355 L855,345 L885,390 L865,435 L790,425 L765,390 Z" />
              </g>

              {/* Shipping Arcs from India to Visible Markets */}
              {visibleMarkets.map((market) => {
                const midX = (INDIA_HUB.x + market.coords.x) / 2;
                const midY = Math.min(INDIA_HUB.y, market.coords.y) - 42;
                const isHovered = hoveredCountry === market.name;
                return (
                  <path
                    key={`arc-${market.name}`}
                    d={`M ${INDIA_HUB.x} ${INDIA_HUB.y} Q ${midX} ${midY} ${market.coords.x} ${market.coords.y}`}
                    fill="none"
                    stroke={isHovered ? '#F4CF7B' : '#D7AE5E'}
                    strokeWidth={isHovered ? 2 : 1.1}
                    strokeOpacity={isHovered ? 0.95 : 0.42}
                  />
                );
              })}

              {/* India Origin Marker */}
              <g>
                <circle cx={INDIA_HUB.x} cy={INDIA_HUB.y} r="9" fill="#D7AE5E" fillOpacity="0.22" />
                <circle cx={INDIA_HUB.x} cy={INDIA_HUB.y} r="4.5" fill="#D7AE5E" />
                <text
                  x={INDIA_HUB.x - 10}
                  y={INDIA_HUB.y + 20}
                  fill="#F5F7F5"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="Public Sans, sans-serif"
                >
                  INDIA
                </text>
              </g>

              {/* Destination Market Pins */}
              {visibleMarkets.map((market) => {
                const isHovered = hoveredCountry === market.name;
                return (
                  <g
                    key={`pin-${market.name}`}
                    onMouseEnter={() => setHoveredCountry(market.name)}
                    onMouseLeave={() => setHoveredCountry(null)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={market.coords.x}
                      cy={market.coords.y}
                      r={isHovered ? 6 : market.isKeyTarget ? 4.2 : 3.2}
                      fill={isHovered ? '#FFFFFF' : '#D7AE5E'}
                      stroke="#081C17"
                      strokeWidth="1.2"
                    />
                    {(isHovered || market.isKeyTarget) && (
                      <text
                        x={market.coords.x + 8}
                        y={market.coords.y + 4}
                        fill={isHovered ? '#FFFFFF' : '#D7E2DD'}
                        fontSize={isHovered ? '11.5' : '10'}
                        fontWeight={isHovered ? '600' : '500'}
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

          {/* Right: Structured Market Directory */}
          <div className="lg:col-span-5 bg-white border border-[#E1E5DF] rounded-xl p-6">
            <div className="flex items-baseline justify-between gap-2 pb-4 border-b border-[#E1E5DF]">
              <h3 className="font-display text-lg font-bold text-[#0B261F]">{regionFilter}</h3>
              <span className="font-mono text-xs text-[#617069] tabular-nums">
                {visibleMarkets.length} {visibleMarkets.length === 1 ? 'country' : 'countries'}
              </span>
            </div>

            <ul className="mt-4 divide-y divide-[#E1E5DF] max-h-[370px] overflow-y-auto pr-1">
              {visibleMarkets.map((market) => {
                const isHovered = hoveredCountry === market.name;
                return (
                  <li
                    key={market.name}
                    onMouseEnter={() => setHoveredCountry(market.name)}
                    onMouseLeave={() => setHoveredCountry(null)}
                    className={`py-3 px-2 rounded transition-colors ${
                      isHovered ? 'bg-[#F1F3F0]' : ''
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-semibold text-sm text-[#0B261F]">{market.name}</span>
                      <span className="text-xs text-[#617069]">{market.region}</span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#4A5852]">{market.focus}</p>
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
