import React, { useMemo, useState } from 'react';
import { FolderOpen, Phone, Search, Trash2, User, X } from 'lucide-react';
import type { TranslationStrings } from '../lib/i18n';
import type { SavedPlot } from '../lib/units';

interface SavedPlotsViewProps {
  plots: SavedPlot[];
  t: TranslationStrings;
  onLoadPlot: (plot: SavedPlot) => void;
  onDeletePlot: (id: string) => void;
}

export const SavedPlotsView: React.FC<SavedPlotsViewProps> = ({
  plots,
  t,
  onLoadPlot,
  onDeletePlot,
}) => {
  const [query, setQuery] = useState('');

  const filteredPlots = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return plots;
    const qDigits = q.replace(/[\s\-+]/g, '');
    return plots.filter((plot) => {
      const titleMatch = plot.title.toLowerCase().includes(q);
      const nameMatch = (plot.clientName ?? '').toLowerCase().includes(q);
      const phoneRaw = (plot.clientPhone ?? '').toLowerCase();
      const phoneNorm = phoneRaw.replace(/[\s\-+]/g, '');
      const phoneMatch =
        phoneRaw.includes(q) || (qDigits.length > 0 && phoneNorm.includes(qDigits));
      return titleMatch || nameMatch || phoneMatch;
    });
  }, [plots, query]);

  if (plots.length === 0) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center">
        <h2 className="text-lg font-bold text-slate-900">{t.savedEmptyTitle}</h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
          {t.savedEmptyBody}
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      {/* Top Search Bar */}
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.searchSavedPlaceholder}
          aria-label={t.searchSavedPlaceholder}
          className="min-h-[46px] w-full rounded-2xl border border-slate-200 bg-white ps-10 pe-10 text-sm font-medium text-slate-900 shadow-xs placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="absolute top-1/2 end-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {filteredPlots.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center text-sm text-slate-600">
          {t.searchNoMatch}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredPlots.map((plot) => {
            const dateLabel = new Date(plot.createdAt).toLocaleDateString(undefined, {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
            });

            return (
              <div
                key={plot.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <h3 className="truncate text-base font-bold text-slate-900">
                    {plot.clientName && plot.title !== plot.clientName
                      ? `${plot.clientName} — ${plot.title}`
                      : plot.title}
                  </h3>

                  {(plot.clientName || plot.clientPhone) && (
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-slate-700">
                      {plot.clientName && (
                        <span className="inline-flex items-center gap-1">
                          <User className="h-3.5 w-3.5 text-emerald-700" />
                          <span>{plot.clientName}</span>
                        </span>
                      )}
                      {plot.clientPhone && (
                        <a
                          href={`tel:${plot.clientPhone}`}
                          className="font-mono-tabular inline-flex items-center gap-1 text-emerald-800 hover:underline"
                        >
                          <Phone className="h-3.5 w-3.5" />
                          <span>{plot.clientPhone}</span>
                        </a>
                      )}
                    </div>
                  )}

                  <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span>{dateLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t.unitNames[plot.unit]}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {plot.triangles.length} {t.trianglesCount}
                    </span>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <span className="font-mono-tabular text-lg font-bold text-emerald-800">
                      {plot.kanalPart} {t.kanalUnit} · {plot.marlaPart} {t.marlaUnit} ·{' '}
                      {plot.sarsaiPart.toFixed(1)} {t.sarsaiUnit}
                    </span>
                    <span className="font-mono-tabular text-sm font-semibold text-slate-700">
                      {plot.totalSqFt.toLocaleString(undefined, { maximumFractionDigits: 2 })}{' '}
                      {t.sqftUnit}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onLoadPlot(plot)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-800 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-900 whitespace-nowrap cursor-pointer"
                  >
                    <FolderOpen className="h-4 w-4 shrink-0" />
                    <span>{t.loadIntoCalc}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeletePlot(plot.id)}
                    aria-label={t.deletePlot}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 bg-white px-3 text-slate-600 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
