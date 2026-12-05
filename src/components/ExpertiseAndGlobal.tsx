import { useMemo } from 'react';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { FeatureCollection } from 'geojson';
import worldData from 'world-atlas/countries-110m.json';
import { Globe2 } from 'lucide-react';
import { DESIGN_INNOVATION_STEPS, GLOBAL_MARKETS } from '../data/profileData';

// ISO 3166-1 numeric codes for highlighted markets
const CUSTOMER_COUNTRY_IDS = new Set([
  '840', // USA
  '826', // UK
  '276', // Germany
  '250', // France
  '724', // Spain
  '380', // Italy
  '528', // Netherlands
]);
const INDIA_ID = '356';

interface MapPin {
  id: string;
  label: string;
  coords: [number, number];
  dx?: number;
  dy?: number;
  isHome?: boolean;
}

const MARKET_PINS: MapPin[] = [
  { id: 'usa', label: 'USA', coords: [-98.5, 39.8], dy: -10 },
  { id: 'uk', label: 'UK', coords: [-2.0, 54.0], dx: -14, dy: -8 },
  { id: 'france', label: 'France', coords: [2.2, 46.2], dx: -18, dy: 4 },
  { id: 'spain', label: 'Spain', coords: [-3.7, 40.4], dx: -16, dy: 12 },
  { id: 'germany', label: 'Germany', coords: [10.4, 51.2], dx: 18, dy: -8 },
  { id: 'italy', label: 'Italy', coords: [12.5, 42.5], dx: 16, dy: 10 },
  { id: 'india', label: 'India (HQ)', coords: [75.8, 24.5], dy: 16, isHome: true },
];

export function ExpertiseAndGlobal() {
  const { countries, projection, pathGenerator } = useMemo(() => {
    const raw = worldData as unknown as {
      default?: Topology<{ countries: GeometryCollection }>;
    } & Topology<{ countries: GeometryCollection }>;
    const topo = raw.default ?? raw;
    const proj = geoNaturalEarth1().scale(178).translate([470, 235]);
    const pathGen = geoPath(proj);

    if (!topo?.objects?.countries) {
      return { countries: [], projection: proj, pathGenerator: pathGen };
    }

    const geo = feature(topo, topo.objects.countries) as unknown as FeatureCollection;
    const filtered = (geo.features ?? []).filter((f) => String(f.id) !== '010');
    return { countries: filtered, projection: proj, pathGenerator: pathGen };
  }, []);

  const indiaPoint = projection([75.8, 24.5]) ?? [640, 200];

  return (
    <div>
      {/* 1. Workforce & Expertise — Design Innovation */}
      <section
        id="expertise"
        className="print-page-break py-16 sm:py-20 print:py-10 px-6 sm:px-10 lg:px-14 print:px-6 print:min-h-[268mm] print:flex print:items-center bg-[#1C1917] text-[#FAF8F5] border-b border-[#FAF8F5]/10"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 print:grid-cols-12 gap-10 lg:gap-14 print:gap-6 items-start">
          {/* Left Editorial Intro */}
          <div className="lg:col-span-5 print:col-span-5 space-y-5 lg:sticky lg:top-24">
            <span className="inline-block text-[11px] uppercase tracking-[0.22em] text-[#D49B57] font-semibold">
              Workforce &amp; Expertise
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.08] tracking-tight">
              Design{' '}
              <span className="italic text-[#D49B57]">Innovation</span>
            </h2>
            <p className="text-sm sm:text-base text-[#D6D3D1] leading-relaxed">
              Our structured design-to-production pipeline bridges creative direction
              and factory precision—ensuring every custom piece transitions seamlessly
              from buyer brief to export-ready batch production.
            </p>
            <div className="pt-3 border-t border-[#FAF8F5]/15 flex items-center gap-6 text-xs text-[#A8A29E]">
              <span>1:1 Fair Sketching</span>
              <span className="text-[#D49B57]">·</span>
              <span>CAD Engineering</span>
              <span className="text-[#D49B57]">·</span>
              <span>Sample Sign-Off</span>
            </div>
          </div>

          {/* Right 7-Step Hairline Pipeline */}
          <div className="lg:col-span-7 print:col-span-7 divide-y divide-[#FAF8F5]/12 border-y border-[#FAF8F5]/12">
            {DESIGN_INNOVATION_STEPS.map((item) => (
              <div
                key={item.step}
                className="print-avoid-break py-4 sm:py-4.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6 group"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-serif text-xl text-[#D49B57] font-medium tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl font-medium text-[#FAF8F5] group-hover:text-[#D49B57] transition-colors">
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#A8A29E] sm:text-right pl-9 sm:pl-0">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Global Presence — Geographically Accurate Natural Earth Map */}
      <section
        id="global"
        className="print-page-break py-16 sm:py-20 print:py-10 px-6 sm:px-10 lg:px-14 print:px-6 print:min-h-[268mm] print:flex print:items-center bg-[#FAF8F5] border-b border-[#1C1917]/10"
      >
        <div className="max-w-6xl mx-auto space-y-10 print:space-y-5">
          {/* Header Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 print:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-6 print:col-span-5 space-y-2">
              <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#B57C3C] font-semibold">
                <Globe2 className="w-3.5 h-3.5" />
                International Footprint
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#1C1917] leading-[1.06]">
                GLOBAL{' '}
                <span className="italic text-[#B57C3C] font-normal">
                  Presence
                </span>
              </h2>
            </div>

            <div className="lg:col-span-6 print:col-span-7">
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                Serving discerning buyers across the <strong>United States</strong> and
                major <strong>European markets</strong>—including the UK, Germany, France,
                Spain, Italy, and the Netherlands—Anjani Arts delivers handcrafted
                furniture, lighting, and decor from our Indian manufacturing hub to homes
                and hospitality spaces worldwide.
              </p>
            </div>
          </div>

          {/* Accurate Natural Earth World Map */}
          <div className="print-avoid-break relative rounded-sm bg-[#F3EFE9]/75 border border-[#1C1917]/10 p-3 sm:p-6 overflow-hidden">
            <svg
              viewBox="0 0 960 440"
              className="w-full h-auto max-h-[420px]"
              role="img"
              aria-label="World map highlighting Anjani Arts customers in the USA and major European countries exported from India"
            >
              {/* Country Polygons */}
              <g>
                {countries.map((country, idx) => {
                  const id = String(country.id ?? idx);
                  const isCustomer = CUSTOMER_COUNTRY_IDS.has(id);
                  const isIndia = id === INDIA_ID;
                  const fill = isIndia
                    ? '#1C1917'
                    : isCustomer
                      ? '#B57C3C'
                      : '#ACA397';

                  return (
                    <path
                      key={id}
                      d={pathGenerator(country) ?? ''}
                      fill={fill}
                      fillOpacity={isCustomer || isIndia ? 0.92 : 0.55}
                      stroke="#FAF8F5"
                      strokeWidth={0.6}
                    />
                  );
                })}
              </g>

              {/* Curved Export Routes from India to USA & Europe */}
              <g
                fill="none"
                stroke="#B57C3C"
                strokeWidth="1.25"
                strokeDasharray="3 3"
                strokeOpacity="0.7"
              >
                {MARKET_PINS.filter((p) => !p.isHome).map((pin) => {
                  const target = projection(pin.coords);
                  if (!target) return null;
                  const midX = (indiaPoint[0] + target[0]) / 2;
                  const midY = Math.min(indiaPoint[1], target[1]) - 45;
                  return (
                    <path
                      key={`arc-${pin.id}`}
                      d={`M${indiaPoint[0]},${indiaPoint[1]} Q${midX},${midY} ${target[0]},${target[1]}`}
                    />
                  );
                })}
              </g>

              {/* Market Pins & Labels */}
              {MARKET_PINS.map((pin) => {
                const coords = projection(pin.coords);
                if (!coords) return null;
                return (
                  <g key={pin.id} transform={`translate(${coords[0]}, ${coords[1]})`}>
                    <circle
                      r={pin.isHome ? 7 : 4.5}
                      fill={pin.isHome ? '#1C1917' : '#B57C3C'}
                      fillOpacity={0.25}
                    />
                    <circle
                      r={pin.isHome ? 3.5 : 2.5}
                      fill={pin.isHome ? '#1C1917' : '#FAF8F5'}
                      stroke={pin.isHome ? '#FAF8F5' : '#1C1917'}
                      strokeWidth="1.2"
                    />
                    <text
                      x={pin.dx ?? 0}
                      y={pin.dy ?? -8}
                      textAnchor="middle"
                      className="fill-[#1C1917] text-[8.5px] font-bold uppercase tracking-wider"
                      style={{
                        paintOrder: 'stroke',
                        stroke: '#FAF8F5',
                        strokeWidth: 2.5,
                        strokeLinejoin: 'round',
                      }}
                    >
                      {pin.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* 4-Column Regional Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 print:grid-cols-4 gap-5 print:gap-3 pt-2">
            {GLOBAL_MARKETS.map((market) => (
              <div
                key={market.region}
                className="print-avoid-break p-4 rounded-sm bg-white border border-[#1C1917]/10 space-y-1"
              >
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#B57C3C] font-semibold">
                  {market.region}
                </span>
                <p className="font-serif text-base sm:text-lg font-medium text-[#1C1917]">
                  {market.hubs}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
