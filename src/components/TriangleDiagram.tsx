import React from 'react';
import type { TranslationStrings } from '../lib/i18n';
import type { TriangleCalculation, UnitScale } from '../lib/units';

interface TriangleDiagramProps {
  triangle: TriangleCalculation | null;
  triangleIndex: number;
  unit: UnitScale;
  t: TranslationStrings;
}

export const TriangleDiagram: React.FC<TriangleDiagramProps> = ({
  triangle,
  triangleIndex,
  unit,
  t,
}) => {
  if (!triangle || triangle.status !== 'valid') {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-sm font-semibold text-slate-900">{t.previewTitle}</h3>
          <span className="text-xs text-slate-500">{t.unitShort[unit]}</span>
        </div>
        <div className="flex min-h-[180px] flex-col items-center justify-center px-4 py-6 text-center">
          <svg
            viewBox="0 0 180 110"
            className="mb-3 h-24 w-40 text-slate-300"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M24 90 L76 22 L156 84 Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="6 4"
            />
            <circle cx="24" cy="90" r="3.5" fill="currentColor" />
            <circle cx="76" cy="22" r="3.5" fill="currentColor" />
            <circle cx="156" cy="84" r="3.5" fill="currentColor" />
          </svg>
          <p className="max-w-xs text-xs leading-relaxed text-slate-500">{t.previewEmpty}</p>
        </div>
      </div>
    );
  }

  const { aUnit: a, bUnit: b, cUnit: c, areaUnit, semiPerimeterUnit } = triangle;

  // Law of cosines with side c along base AB: A=(0,0), B=(c,0), C=(xC, yC)
  const cosA = (b * b + c * c - a * a) / (2 * b * c);
  const clampedCos = Math.max(-1, Math.min(1, cosA));
  const sinA = Math.sqrt(Math.max(0, 1 - clampedCos * clampedCos));

  const ax = 0;
  const ay = 0;
  const bx = c;
  const by = 0;
  const cx = b * clampedCos;
  const cy = b * sinA;

  const minX = Math.min(ax, bx, cx);
  const maxX = Math.max(ax, bx, cx);
  const minY = Math.min(ay, by, cy);
  const maxY = Math.max(ay, by, cy);

  const width = maxX - minX || 1;
  const height = maxY - minY || 1;

  const svgW = 320;
  const svgH = 200;
  const padX = 52;
  const padY = 38;
  const availW = svgW - padX * 2;
  const availH = svgH - padY * 2;
  const scale = Math.min(availW / width, availH / height);

  const drawW = width * scale;
  const drawH = height * scale;
  const offsetX = (svgW - drawW) / 2 - minX * scale;
  const offsetY = (svgH - drawH) / 2 + maxY * scale;

  const pAx = offsetX + ax * scale;
  const pAy = offsetY - ay * scale;
  const pBx = offsetX + bx * scale;
  const pBy = offsetY - by * scale;
  const pCx = offsetX + cx * scale;
  const pCy = offsetY - cy * scale;

  const unitAbbr = t.unitShort[unit];
  const areaAbbr = t.areaUnitShort[unit];

  // Midpoints for side labels
  const midABx = (pAx + pBx) / 2;
  const midABy = (pAy + pBy) / 2 + 16;

  const midBCx = (pBx + pCx) / 2 + 10;
  const midBCy = (pBy + pCy) / 2 - 6;

  const midACx = (pAx + pCx) / 2 - 10;
  const midACy = (pAy + pCy) / 2 - 6;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            {t.previewTitle} · {t.triangleLabel} {triangleIndex + 1}
          </h3>
          <p className="mt-0.5 text-xs text-slate-500">{t.previewHint}</p>
        </div>
        <span className="font-mono-tabular text-xs font-semibold text-emerald-800">
          {areaUnit.toFixed(2)} {areaAbbr}
        </span>
      </div>

      <div className="mt-3 rounded-xl bg-slate-50 p-2">
        <svg viewBox={`0 0 ${svgW} ${svgH}`} className="h-48 w-full" role="img" aria-label={`${t.triangleLabel} ${triangleIndex + 1}`}>
          <defs>
            <pattern id="survey-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E2E8F0" strokeWidth="0.7" />
            </pattern>
          </defs>
          <rect width={svgW} height={svgH} rx="8" fill="url(#survey-grid)" />

          {/* Triangle Fill & Stroke */}
          <polygon
            points={`${pAx},${pAy} ${pBx},${pBy} ${pCx},${pCy}`}
            fill="#059669"
            fillOpacity="0.12"
            stroke="#065F46"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Altitude dashed line */}
          <line
            x1={pCx}
            y1={pCy}
            x2={pCx}
            y2={pAy}
            stroke="#10B981"
            strokeWidth="1.25"
            strokeDasharray="4 3"
          />

          {/* Vertices */}
          <circle cx={pAx} cy={pAy} r="4.5" fill="#065F46" />
          <circle cx={pBx} cy={pBy} r="4.5" fill="#065F46" />
          <circle cx={pCx} cy={pCy} r="5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.5" />

          {/* Side Labels */}
          <text
            x={midABx}
            y={midABy}
            textAnchor="middle"
            className="fill-slate-800 text-[11px] font-semibold"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            c = {c.toFixed(1)} {unitAbbr}
          </text>
          <text
            x={midBCx}
            y={midBCy}
            textAnchor="start"
            className="fill-slate-800 text-[11px] font-semibold"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            a = {a.toFixed(1)}
          </text>
          <text
            x={midACx}
            y={midACy}
            textAnchor="end"
            className="fill-slate-800 text-[11px] font-semibold"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            b = {b.toFixed(1)}
          </text>
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <span className="font-mono-tabular">
          {t.semiPerimeter} = {semiPerimeterUnit.toFixed(2)} {unitAbbr}
        </span>
        <span className="font-mono-tabular">
          {triangle.areaSqFt.toFixed(2)} {t.sqftUnit}
        </span>
      </div>
    </div>
  );
};
