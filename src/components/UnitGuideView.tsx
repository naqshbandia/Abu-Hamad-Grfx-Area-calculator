import React from 'react';
import type { Language, TranslationStrings } from '../lib/i18n';

interface UnitGuideViewProps {
  t: TranslationStrings;
  lang: Language;
}

export const UnitGuideView: React.FC<UnitGuideViewProps> = ({ t, lang }) => {
  const areaRows =
    lang === 'ur'
      ? [
          { unit: '1 کرم (مربع)', value: '1 سرسائی = 30.25 مربع فٹ' },
          { unit: '1 سرسائی (صفائی)', value: '30.25 مربع فٹ (یا شہری معیار میں 25 مربع فٹ)' },
          { unit: '1 مرلہ (معیاری)', value: '9 سرسائی = 272.25 مربع فٹ = 30.25 مربع گز' },
          { unit: '1 مرلہ (شہری / ہاؤسنگ)', value: '225 مربع فٹ = 25 مربع گز' },
          { unit: '1 کنال', value: '20 مرلہ = 5,445 مربع فٹ = 605 مربع گز' },
          { unit: '1 ایکڑ (قلعہ / جریب)', value: '8 کنال = 160 مرلہ = 43,560 مربع فٹ' },
        ]
      : [
          { unit: '1 Sq. Karam', value: '1 Sarsai = 30.25 Sq.Ft' },
          { unit: '1 Sarsai (Safai)', value: '30.25 Sq.Ft (25 Sq.Ft in 225-sq.ft urban Marla)' },
          { unit: '1 Marla (Standard)', value: '9 Sarsai = 272.25 Sq.Ft = 30.25 Sq.Yards' },
          { unit: '1 Marla (Urban Housing)', value: '225 Sq.Ft = 25 Sq.Yards' },
          { unit: '1 Kanal', value: '20 Marla = 5,445 Sq.Ft = 605 Sq.Yards' },
          { unit: '1 Acre', value: '8 Kanal = 160 Marla = 43,560 Sq.Ft' },
        ];

  const linearRows =
    lang === 'ur'
      ? [
          { unit: '1 فٹ (Foot)', eq: '12 انچ = 0.3048 میٹر' },
          { unit: '1 میٹر (Meter)', eq: '3.28084 فٹ = 39.37 انچ' },
          { unit: '1 گز / یارڈ (Yard)', eq: '3 فٹ = 36 انچ = 0.9144 میٹر' },
          { unit: '1 کرم (Karam)', eq: '5.5 فٹ = 66 انچ = 1.6764 میٹر' },
          { unit: '1 انچ (Inch)', eq: '2.54 سینٹی میٹر = 0.08333 فٹ' },
          { unit: '1 سینٹی میٹر (cm)', eq: '0.03281 فٹ = 0.3937 انچ' },
        ]
      : [
          { unit: '1 Foot (ft)', eq: '12 Inches = 0.3048 Meters' },
          { unit: '1 Meter (m)', eq: '3.28084 Feet = 39.37 Inches' },
          { unit: '1 Yard / Gaz (yd)', eq: '3 Feet = 36 Inches = 0.9144 Meters' },
          { unit: '1 Karam', eq: '5.5 Feet = 66 Inches = 1.6764 Meters' },
          { unit: '1 Inch (in)', eq: '2.54 cm = 0.08333 Feet' },
          { unit: '1 Centimeter (cm)', eq: '0.03281 Feet = 0.3937 Inches' },
        ];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold text-slate-900">{t.guideFormulaTitle}</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{t.guideFormulaDesc}</p>
        <div
          dir="ltr"
          className="mt-4 grid gap-3 rounded-xl bg-slate-50 p-4 sm:grid-cols-2 font-mono-tabular text-sm text-slate-800"
        >
          <div>
            <div className="text-xs font-medium text-slate-500">Semi-Perimeter (S)</div>
            <div className="mt-1 font-semibold">S = (a + b + c) / 2</div>
          </div>
          <div>
            <div className="text-xs font-medium text-slate-500">Triangle Area</div>
            <div className="mt-1 font-semibold">Area = √[ S × (S − a) × (S − b) × (S − c) ]</div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="text-base font-bold text-slate-900">{t.guideUnitsTitle}</h3>
          <div className="mt-4 divide-y divide-slate-100">
            {areaRows.map((row) => (
              <div key={row.unit} className="py-3">
                <div className="text-sm font-semibold text-slate-900">{row.unit}</div>
                <div className="mt-0.5 font-mono-tabular text-xs text-slate-600">{row.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="text-base font-bold text-slate-900">{t.guideScaleTableTitle}</h3>
          <div className="mt-4 divide-y divide-slate-100">
            {linearRows.map((row) => (
              <div key={row.unit} className="py-3">
                <div className="text-sm font-semibold text-slate-900">{row.unit}</div>
                <div className="mt-0.5 font-mono-tabular text-xs text-slate-600">{row.eq}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
