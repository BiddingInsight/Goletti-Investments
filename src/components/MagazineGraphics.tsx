import { useState } from 'react';
import { Monitor } from 'lucide-react';
import { PORTFOLIO_CLIENTS } from '../data/golettiData';

interface MagazinePhotoFrameProps {
  src: string;
  alt: string;
  figure?: string;
  caption?: string;
  heightClass?: string;
}

/**
 * TIME-style editorial photo plate with crisp hairline border,
 * serif italic figure caption, and resilient zero-broken-image fallback.
 */
export function MagazinePhotoFrame({
  src,
  alt,
  figure,
  caption,
  heightClass = 'h-36 sm:h-40',
}: MagazinePhotoFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="w-full my-0">
      <div
        className={`relative w-full ${heightClass} overflow-hidden rounded-[3px] border border-navy-900/15 bg-surface`}
      >
        {failed ? (
          <div className="w-full h-full bg-gradient-to-br from-navy-900/10 via-surface to-gold-200/30 flex flex-col items-center justify-center p-4 text-center">
            <Monitor className="w-6 h-6 text-navy-800/70 mb-1.5" />
            <p className="text-[11px] font-medium text-navy-900/80">{alt}</p>
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover object-center"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-navy-600 via-gold-400 to-navy-600 opacity-85"
        />
      </div>
      {(figure || caption) && (
        <figcaption className="mt-1.5 text-[10.5px] leading-snug text-slate-500 flex items-baseline gap-1.5">
          {figure && (
            <span className="font-sans font-bold tracking-wider text-gold-700 shrink-0">
              {figure}
            </span>
          )}
          {caption && <span className="font-serif italic text-[11.5px]">{caption}</span>}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * Editorial 4-Layer Assurance Framework SVG graphic for the Services spread.
 */
export function AssuranceArchitectureDiagram() {
  const layers = [
    { step: '01', label: 'Governance', sub: 'Board & Policy', fill: '#5ebcd3', text: '#0f4659' },
    { step: '02', label: 'Risk Assessment', sub: 'RAIT & Threats', fill: '#2f99b8', text: '#ffffff' },
    { step: '03', label: 'Controls Testing', sub: 'ITGC & Automated', fill: '#166882', text: '#ffffff' },
    { step: '04', label: 'Executive Reporting', sub: 'Assurance & Action', fill: '#f5c836', text: '#0f4659' },
  ];

  return (
    <div className="rounded-[4px] border border-navy-900/15 bg-surface/65 p-3.5">
      <div className="flex items-center justify-between text-[10px] font-bold tracking-[0.14em] text-navy-900 mb-2.5">
        <span>ASSURANCE METHODOLOGY</span>
        <span className="text-gold-700">FIG. A</span>
      </div>
      <div className="space-y-1.5">
        {layers.map((layer) => (
          <div
            key={layer.step}
            className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-[2px]"
            style={{ backgroundColor: layer.fill, color: layer.text }}
          >
            <span className="flex items-center gap-2 text-[11.5px] font-semibold">
              <span className="tabular-nums opacity-85">{layer.step}</span>
              <span>{layer.label}</span>
            </span>
            <span className="text-[10.5px] opacity-90">{layer.sub}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Clean career trajectory SVG graphic (2014 SILNAM → 2025 GIPF) for About Us.
 */
export function CareerArcGraphic() {
  const nodes: Array<{ year: string; lines: string[]; x: number }> = [
    { year: '2014', lines: ['SILNAM'], x: 32 },
    { year: '2014–16', lines: ['LEX IT'], x: 110 },
    { year: '2016', lines: ['Deloitte'], x: 188 },
    { year: '2021', lines: ['Bank', 'Windhoek'], x: 266 },
    { year: '2024', lines: ['Standard', 'Bank'], x: 344 },
    { year: '2025', lines: ['GIPF'], x: 422 },
  ];

  return (
    <div className="rounded-[4px] border border-navy-900/15 bg-surface/60 px-3 pt-2.5 pb-2">
      <div className="flex items-center justify-between text-[10px] font-bold tracking-[0.14em] text-navy-900 mb-1">
        <span>PROGRESSION ARC</span>
        <span className="text-gold-700 tabular-nums">2014 – PRESENT</span>
      </div>
      <svg
        viewBox="0 0 454 68"
        className="w-full h-auto"
        role="img"
        aria-label="Career progression across organizations: SILNAM (2014), LEX IT (2014–2016), Deloitte (2016), Bank Windhoek (2021), Standard Bank (2024), and GIPF (2025)"
      >
        <line
          x1="32"
          y1="26"
          x2="422"
          y2="26"
          stroke="#5ebcd3"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <line
          x1="344"
          y1="26"
          x2="422"
          y2="26"
          stroke="#f5c836"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {nodes.map((node, i) => (
          <g key={`${node.year}-${node.lines[0]}`}>
            <circle
              cx={node.x}
              cy={26}
              r={i === nodes.length - 1 ? 6 : 4.5}
              fill={i === nodes.length - 1 ? '#f5c836' : '#166882'}
              stroke="#ffffff"
              strokeWidth="2"
            />
            <text
              x={node.x}
              y={13}
              textAnchor="middle"
              fill="#8a670a"
              fontSize="9"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {node.year}
            </text>
            {node.lines.map((line, lineIdx) => (
              <text
                key={line}
                x={node.x}
                y={46 + lineIdx * 11}
                textAnchor="middle"
                fill="#0f4659"
                fontSize="9.2"
                fontWeight="600"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {line}
              </text>
            ))}
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * Dynamic TIME-magazine style bar breakdown of Portfolio clients by region & sector.
 */
export function PortfolioDataGraphic() {
  const total = PORTFOLIO_CLIENTS.length;
  const regions = [
    {
      name: 'Namibia',
      count: PORTFOLIO_CLIENTS.filter((c) => c.region === 'Namibia').length,
      color: '#166882',
    },
    {
      name: 'Netherlands',
      count: PORTFOLIO_CLIENTS.filter((c) => c.region === 'Netherlands').length,
      color: '#5ebcd3',
    },
    {
      name: 'South Africa',
      count: PORTFOLIO_CLIENTS.filter((c) => c.region === 'South Africa').length,
      color: '#f5c836',
    },
  ];

  const sectors = [
    {
      name: 'Banking & Finance',
      count: PORTFOLIO_CLIENTS.filter((c) => c.sector === 'Banking & Finance').length,
    },
    {
      name: 'Infrastructure & Corporate',
      count: PORTFOLIO_CLIENTS.filter((c) => c.sector === 'Infrastructure & Corporate').length,
    },
    {
      name: 'Public & Education',
      count: PORTFOLIO_CLIENTS.filter((c) => c.sector === 'Public & Education').length,
    },
    {
      name: 'Energy & Resources',
      count: PORTFOLIO_CLIENTS.filter((c) => c.sector === 'Energy & Resources').length,
    },
  ];

  return (
    <div className="rounded-[4px] border border-navy-900/15 bg-surface/65 p-3.5">
      <div className="flex items-center justify-between text-[10px] font-bold tracking-[0.14em] text-navy-900 mb-2">
        <span>GEOGRAPHIC FOOTPRINT</span>
        <span className="text-gold-700 tabular-nums">{total} INSTITUTIONS</span>
      </div>

      {/* Stacked proportion strip */}
      <div className="h-2.5 w-full rounded-[2px] overflow-hidden flex gap-0.5 mb-2">
        {regions.map((r) => (
          <div
            key={r.name}
            style={{
              width: `${(r.count / total) * 100}%`,
              backgroundColor: r.color,
            }}
            title={`${r.name}: ${r.count}`}
          />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[10.5px] text-slate-700 mb-3">
        {regions.map((r) => (
          <span key={r.name} className="inline-flex items-center gap-1.5 tabular-nums">
            <span
              className="w-2 h-2 rounded-[1px] shrink-0"
              style={{ backgroundColor: r.color }}
              aria-hidden="true"
            />
            <span className="font-medium text-navy-900">{r.name}</span>
            <span className="text-slate-500">({r.count})</span>
          </span>
        ))}
      </div>

      {/* Compact Sector Bars */}
      <div className="pt-2.5 border-t border-slate-200/80 space-y-1.5">
        {sectors.map((s) => (
          <div key={s.name} className="grid grid-cols-12 items-center gap-2 text-[10.5px]">
            <span className="col-span-6 truncate text-slate-700">{s.name}</span>
            <div className="col-span-4 h-1.5 bg-slate-200/80 rounded-[1px] overflow-hidden">
              <div
                className="h-full bg-navy-800 rounded-[1px]"
                style={{ width: `${(s.count / total) * 100}%` }}
              />
            </div>
            <span className="col-span-2 text-right font-semibold text-navy-900 tabular-nums">
              {s.count}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
