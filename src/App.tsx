import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  BookmarkCheck,
  Calculator,
  Check,
  Copy,
  FileDown,
  ImageDown,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Share2,
  User,
  X,
} from 'lucide-react';
import { AppMenuDrawer } from './components/AppMenuDrawer';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PWAInstallButton } from './components/PWAInstallButton';
import { RegistrationLockScreen } from './components/RegistrationLockScreen';
import { SavedPlotsView } from './components/SavedPlotsView';
import { TriangleDiagram } from './components/TriangleDiagram';
import { UnitGuideView } from './components/UnitGuideView';
import { type Language, TRANSLATIONS } from './lib/i18n';
import {
  APP_VERSION,
  type ReadyUpdateInfo,
  applyLiveUpdateNow,
  initAutoUpdater,
} from './lib/autoUpdater';
import {
  type StoredLicenseState,
  buildGuidanceWhatsAppUrl,
  getPersistentDeviceId,
  loadLicenseState,
} from './lib/licensing';
import {
  buildWhatsAppTextSummary,
  generateReportJpgBlob,
  generateReportPdfBlob,
  saveReportToDevice,
  shareReportJpgFile,
} from './lib/reportExport';
import {
  calculateTotalBreakdown,
  calculateTriangleHeron,
  createEmptyTriangle,
  type MarlaStandard,
  type SavedPlot,
  type TriangleRow,
  type UnitScale,
} from './lib/units';

type ActiveTab = 'calculator' | 'saved' | 'guide';

const STORAGE_KEYS = {
  lang: 'heron_calc_lang_v1',
  unit: 'heron_calc_unit_v1',
  marlaStd: 'heron_calc_marla_std_v1',
  triangles: 'heron_calc_triangles_v1',
  savedPlots: 'heron_calc_saved_plots_v1',
};

const UNIT_OPTIONS: UnitScale[] = [
  'feet',
  'feet_inches',
  'meters',
  'yards',
  'inches',
  'centimeters',
  'karam',
];

const ROW_LABEL_COLORS = [
  'text-white',
  'text-amber-300',
  'text-orange-300',
  'text-rose-300',
  'text-emerald-300',
  'text-sky-300',
];

function loadInitialTriangles(): TriangleRow[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.triangles);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // ignore storage errors
  }
  return Array.from({ length: 5 }, (_, i) => createEmptyTriangle(i));
}

function loadSavedPlots(): SavedPlot[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.savedPlots);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return [];
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.lang);
      return stored === 'ur' ? 'ur' : 'en';
    } catch {
      return 'en';
    }
  });

  const [unit, setUnit] = useState<UnitScale>('feet');

  const [marlaStandard, setMarlaStandard] = useState<MarlaStandard>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.marlaStd);
      return stored === '225' ? 225 : 272.25;
    } catch {
      return 272.25;
    }
  });

  const [triangles, setTriangles] = useState<TriangleRow[]>(loadInitialTriangles);
  const [savedPlots, setSavedPlots] = useState<SavedPlot[]>(loadSavedPlots);
  const [activeTab, setActiveTab] = useState<ActiveTab>('calculator');
  const [selectedTriangleIdx, setSelectedTriangleIdx] = useState<number>(0);
  const [showAllValidation, setShowAllValidation] = useState<boolean>(false);
  const [clientName, setClientName] = useState<string>('');
  const [clientPhone, setClientPhone] = useState<string>('');
  const [plotTitleInput, setPlotTitleInput] = useState<string>('');
  const [savedNotice, setSavedNotice] = useState<boolean>(false);
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);
  const [exportBusy, setExportBusy] = useState<'pdf' | 'jpg' | 'shareJpg' | null>(null);
  const [exportNotice, setExportNotice] = useState<string | null>(null);
  const [licenseState, setLicenseState] = useState<StoredLicenseState | null>(null);
  const [readyUpdate, setReadyUpdate] = useState<ReadyUpdateInfo | null>(null);

  const formRef = useRef<HTMLFormElement | null>(null);
  const resultsRef = useRef<HTMLDivElement | null>(null);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const cleanupUpdater = initAutoUpdater((info) => {
      setReadyUpdate(info);
    });
    let active = true;
    void getPersistentDeviceId().then((deviceId) => {
      if (!active) return;
      setLicenseState(loadLicenseState(deviceId));
    });
    return () => {
      active = false;
      cleanupUpdater();
    };
  }, []);

  useEffect(() => {
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEYS.lang, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.marlaStd, String(marlaStandard));
    } catch {
      // ignore
    }
  }, [marlaStandard]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.triangles, JSON.stringify(triangles));
    } catch {
      // ignore
    }
  }, [triangles]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.savedPlots, JSON.stringify(savedPlots));
    } catch {
      // ignore
    }
  }, [savedPlots]);

  const calculations = useMemo(
    () => triangles.map((row) => calculateTriangleHeron(row, unit)),
    [triangles, unit]
  );

  const breakdown = useMemo(
    () => calculateTotalBreakdown(calculations, marlaStandard),
    [calculations, marlaStandard]
  );

  const previewTarget = useMemo(() => {
    const selected = calculations[selectedTriangleIdx];
    if (selected && selected.status === 'valid') {
      return { calc: selected, index: selectedTriangleIdx };
    }
    const firstValidIdx = calculations.findIndex((c) => c.status === 'valid');
    if (firstValidIdx !== -1) {
      return { calc: calculations[firstValidIdx], index: firstValidIdx };
    }
    return { calc: null, index: 0 };
  }, [calculations, selectedTriangleIdx]);

  const handleSideChange = (
    rowId: string,
    sideKey: 's1' | 's2' | 's3',
    field: 'main' | 'inches',
    value: string
  ) => {
    setTriangles((prev) =>
      prev.map((row) =>
        row.id === rowId
          ? {
              ...row,
              [sideKey]: {
                ...row[sideKey],
                [field]: value,
              },
            }
          : row
      )
    );
  };

  const handleAddTriangle = () => {
    setTriangles((prev) => {
      const next = [...prev, createEmptyTriangle(prev.length)];
      setSelectedTriangleIdx(next.length - 1);
      return next;
    });
  };

  const handleRemoveTriangle = (rowId: string, idx: number) => {
    if (triangles.length <= 1) return;
    setTriangles((prev) => prev.filter((r) => r.id !== rowId));
    if (selectedTriangleIdx >= idx && selectedTriangleIdx > 0) {
      setSelectedTriangleIdx(selectedTriangleIdx - 1);
    }
  };

  const handleReset = () => {
    setTriangles(Array.from({ length: 5 }, (_, i) => createEmptyTriangle(i)));
    setSelectedTriangleIdx(0);
    setShowAllValidation(false);
    setClientName('');
    setClientPhone('');
    setPlotTitleInput('');
    setSavedNotice(false);
  };

  const handleCalculateEnter = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setShowAllValidation(true);
    if (window.innerWidth < 1024 && resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;
    const inputs = Array.from(
      form.querySelectorAll<HTMLInputElement>('input[data-survey-input="true"]')
    );
    const currentIndex = inputs.indexOf(e.currentTarget);
    if (currentIndex !== -1 && currentIndex < inputs.length - 1) {
      inputs[currentIndex + 1].focus();
      inputs[currentIndex + 1].select();
    } else {
      handleCalculateEnter();
    }
  };

  const handleSavePlot = () => {
    if (breakdown.totalSqFt <= 0) return;
    const defaultName =
      lang === 'ur'
        ? `پلاٹ ${savedPlots.length + 1}`
        : `Plot Survey ${savedPlots.length + 1}`;
    const newPlot: SavedPlot = {
      id: `plot-${Date.now()}`,
      title: plotTitleInput.trim() || clientName.trim() || defaultName,
      clientName: clientName.trim() || undefined,
      clientPhone: clientPhone.trim() || undefined,
      createdAt: new Date().toISOString(),
      unit,
      marlaStandard,
      triangles: triangles.map((row) => ({
        ...row,
        s1: { ...row.s1 },
        s2: { ...row.s2 },
        s3: { ...row.s3 },
      })),
      totalSqFt: breakdown.totalSqFt,
      kanalPart: breakdown.kanalPart,
      marlaPart: breakdown.marlaPart,
      sarsaiPart: breakdown.sarsaiPart,
    };
    setSavedPlots((prev) => [newPlot, ...prev]);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2400);
  };

  const handleLoadPlot = (plot: SavedPlot) => {
    setUnit(plot.unit);
    setMarlaStandard(plot.marlaStandard);
    setTriangles(plot.triangles);
    setClientName(plot.clientName ?? '');
    setClientPhone(plot.clientPhone ?? '');
    setPlotTitleInput(plot.title ?? '');
    setSelectedTriangleIdx(0);
    setShowAllValidation(false);
    setActiveTab('calculator');
  };

  const handleDeletePlot = (id: string) => {
    setSavedPlots((prev) => prev.filter((p) => p.id !== id));
  };

  const getReportPayload = () => ({
    lang,
    t,
    unit,
    marlaStandard,
    calculations,
    breakdown,
    triangles,
    clientName: clientName.trim() || undefined,
    clientPhone: clientPhone.trim() || undefined,
    plotTitle: plotTitleInput.trim() || undefined,
  });

  const showTempExportNotice = (msg: string) => {
    setExportNotice(msg);
    setTimeout(() => setExportNotice(null), 2600);
  };

  const handleDownloadPdf = async () => {
    if (breakdown.totalSqFt <= 0 || exportBusy) return;
    setExportBusy('pdf');
    try {
      const blob = await generateReportPdfBlob(getReportPayload());
      const stamp = new Date().toISOString().slice(0, 10);
      await saveReportToDevice(blob, `Abu-Hamad-Area-Report-${stamp}.pdf`);
      showTempExportNotice(t.exportDoneLabel);
    } finally {
      setExportBusy(null);
    }
  };

  const handleDownloadJpg = async () => {
    if (breakdown.totalSqFt <= 0 || exportBusy) return;
    setExportBusy('jpg');
    try {
      const blob = await generateReportJpgBlob(getReportPayload());
      const stamp = new Date().toISOString().slice(0, 10);
      await saveReportToDevice(blob, `Abu-Hamad-Area-Report-${stamp}.jpg`);
      showTempExportNotice(t.exportDoneLabel);
    } finally {
      setExportBusy(null);
    }
  };

  const handleShareWhatsAppJpg = async () => {
    if (breakdown.totalSqFt <= 0 || exportBusy) return;
    setExportBusy('shareJpg');
    const stamp = new Date().toISOString().slice(0, 10);

    try {
      const blob = await generateReportJpgBlob(getReportPayload());
      const result = await shareReportJpgFile(
        blob,
        `Abu-Hamad-Area-Report-${stamp}.jpg`,
        t.shareJpgBtn
      );
      if (result === 'downloaded_only') {
        showTempExportNotice(t.exportDownloadedFallback);
      }
    } catch {
      // User cancelled share sheet
    } finally {
      setExportBusy(null);
    }
  };

  const handleCopySummary = async () => {
    if (breakdown.totalSqFt <= 0) return;

    const reportText = buildWhatsAppTextSummary(getReportPayload()).replace(/\*/g, '');

    try {
      await navigator.clipboard.writeText(reportText);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      // ignore clipboard permissions error
    }
  };

  const getRowErrorMessage = (status: string) => {
    if (status === 'inequality_error') return t.errInequality;
    if (status === 'invalid') return t.errPositive;
    if (status === 'incomplete' && showAllValidation) return t.errIncomplete;
    return null;
  };

  if (!licenseState) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100 text-sm font-medium text-slate-600">
        {t.appName}
      </div>
    );
  }

  if (licenseState.status !== 'unlocked') {
    return (
      <RegistrationLockScreen
        lang={lang}
        t={t}
        licenseState={licenseState}
        onChangeLang={setLang}
        onStateChange={setLicenseState}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 pb-20 md:pb-10">
      {/* Sticky 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-13 max-w-6xl items-center justify-between gap-4 px-3 sm:gap-8 sm:px-6">
          {/* Zone 1: 3-Line Menu + Brand Wordmark */}
          <div className="flex items-center gap-2.5 shrink-0">
            <AppMenuDrawer lang={lang} t={t} onChangeLang={setLang} />
            <button
              type="button"
              onClick={() => setActiveTab('calculator')}
              className="text-sm font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer sm:text-base"
            >
              {t.appName}
            </button>
          </div>

          {/* Zone 2: Desktop Single-Line Navigation */}
          <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
            <button
              type="button"
              onClick={() => setActiveTab('calculator')}
              className={`border-b-2 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'calculator'
                  ? 'border-emerald-700 text-emerald-800'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.navCalculator}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('saved')}
              className={`border-b-2 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'saved'
                  ? 'border-emerald-700 text-emerald-800'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.navSaved} ({savedPlots.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('guide')}
              className={`border-b-2 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'guide'
                  ? 'border-emerald-700 text-emerald-800'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.navGuide}
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton t={t} />
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5 shrink-0" />
              <span>{t.resetAll}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-3 py-4 sm:px-6 lg:py-7">
        {readyUpdate && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-300 bg-emerald-900 px-4 py-3 text-white shadow-xs">
            <div className="flex items-center gap-2.5 text-xs font-semibold sm:text-sm">
              <RefreshCw className="h-4 w-4 shrink-0 text-emerald-300" />
              <span>
                {t.otaUpdateReady} (v{readyUpdate.version})
              </span>
            </div>
            <button
              type="button"
              onClick={() => void applyLiveUpdateNow(readyUpdate.bundleId)}
              className="min-h-[36px] rounded-xl bg-white px-3.5 text-xs font-bold text-emerald-950 transition-colors hover:bg-emerald-50 cursor-pointer"
            >
              {t.otaApplyNow}
            </button>
          </div>
        )}

        {/* Compact Header Card: Brand Icon + Abu-Hamad Grfx Area Calculator + Scale & Language Controls */}
        <section className="mb-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="flex items-center gap-3.5">
              <img
                src="/pwa-192x192.png"
                alt="Abu-Hamad Grfx Area calculator logo"
                referrerPolicy="no-referrer"
                className="h-14 w-14 shrink-0 rounded-2xl border border-emerald-900/15 shadow-xs sm:h-16 sm:w-16"
              />
              <div>
                <h1 className="text-lg font-bold tracking-tight text-red-700 sm:text-2xl text-balance">
                  {t.engineerTitle}
                </h1>
                <p className="mt-0.5 text-sm font-semibold text-emerald-800 sm:text-base">
                  {t.subtitle}
                </p>
                <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span>{t.readyOffline}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.unitNames[unit]}</span>
                  {licenseState.fullName && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-emerald-800">
                        {t.lockUnlockedMember}: {licenseState.fullName}
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Scale and Marla Standard Controls */}
            <div className="flex flex-wrap items-end gap-2.5 sm:gap-3">
              <div className="min-w-[155px] flex-1 sm:flex-initial">
                <label
                  htmlFor="unitScaleSelect"
                  className="mb-1 block text-[11px] font-semibold text-slate-600"
                >
                  {t.scaleLabel}
                </label>
                <select
                  id="unitScaleSelect"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value as UnitScale)}
                  className="min-h-[42px] w-full rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-900 focus:border-emerald-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700/20 sm:text-sm"
                >
                  {UNIT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {t.unitNames[opt]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="min-w-[150px] flex-1 sm:flex-initial">
                <label
                  htmlFor="marlaStdSelect"
                  className="mb-1 block text-[11px] font-semibold text-slate-600"
                >
                  {t.marlaStandardLabel}
                </label>
                <select
                  id="marlaStdSelect"
                  value={String(marlaStandard)}
                  onChange={(e) =>
                    setMarlaStandard(e.target.value === '225' ? 225 : 272.25)
                  }
                  className="min-h-[42px] w-full rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-900 focus:border-emerald-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700/20 sm:text-sm"
                >
                  <option value="272.25">{t.marlaStd272}</option>
                  <option value="225">{t.marlaStd225}</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        {activeTab === 'calculator' && (
          <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
            {/* Left Workbench: Sleek Single-Line Table + [ + ] & [ ENTER ] Bar + S1..Sn Strip */}
            <form
              ref={formRef}
              onSubmit={handleCalculateEnter}
              className="space-y-3.5 lg:col-span-7"
              noValidate
            >
              <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-sm">
                {/* Table Header Row */}
                <div className="grid grid-cols-[52px_1fr_1fr_1fr_54px] items-center gap-1.5 border-b border-slate-700 bg-emerald-900 px-2 py-2 text-center text-[11px] font-semibold text-emerald-50 sm:grid-cols-[84px_1fr_1fr_1fr_80px] sm:gap-2.5 sm:px-4 sm:text-xs">
                  <div className="truncate">{t.triangleLabel}</div>
                  <div className="truncate">{t.side1}</div>
                  <div className="truncate">{t.side2}</div>
                  <div className="truncate">{t.side3}</div>
                  <div className="truncate">{t.areaCol}</div>
                </div>

                {/* Compact Single-Line Triangle Rows */}
                <div className="divide-y divide-slate-800/90">
                  {triangles.map((row, idx) => {
                    const calc = calculations[idx];
                    const errMsg = getRowErrorMessage(calc.status);
                    const isSelected = idx === selectedTriangleIdx;
                    const labelColor = ROW_LABEL_COLORS[idx % ROW_LABEL_COLORS.length];

                    return (
                      <div
                        key={row.id}
                        onClick={() => setSelectedTriangleIdx(idx)}
                        className={`px-2 py-1.5 transition-colors sm:px-4 sm:py-2 ${
                          isSelected ? 'bg-slate-800/80' : 'bg-slate-900 hover:bg-slate-800/45'
                        }`}
                      >
                        <div className="grid grid-cols-[52px_1fr_1fr_1fr_54px] items-center gap-1.5 sm:grid-cols-[84px_1fr_1fr_1fr_80px] sm:gap-2.5">
                          {/* Triangle Label + Compact Delete */}
                          <div className="flex flex-col items-center justify-center text-center leading-tight">
                            <span className={`text-[10px] font-medium sm:text-xs ${labelColor}`}>
                              {t.triangleLabel}
                            </span>
                            <div className="mt-0.5 flex items-center gap-1">
                              <span className={`font-mono-tabular text-[11px] font-semibold ${labelColor}`}>
                                {idx + 1}
                              </span>
                              {triangles.length > 1 && (
                                <button
                                  type="button"
                                  tabIndex={-1}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleRemoveTriangle(row.id, idx);
                                  }}
                                  aria-label={`${t.removeTriangle} ${idx + 1}`}
                                  title={t.removeTriangle}
                                  className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-slate-800 text-slate-400 transition-colors hover:bg-red-900/70 hover:text-red-200 cursor-pointer"
                                >
                                  <X className="h-2.5 w-2.5" />
                                </button>
                              )}
                            </div>
                          </div>

                          {/* 3 Sleek Side Inputs — DOM order is strictly horizontal row-by-row */}
                          {unit === 'feet_inches' ? (
                            <div className="col-span-3 grid grid-cols-3 gap-1.5 sm:gap-2.5">
                              {/* Line 1: 1st ft, 2nd ft, 3rd ft */}
                              {(['s1', 's2', 's3'] as const).map((sideKey, sIdx) => {
                                const sideLabel =
                                  sIdx === 0 ? t.side1 : sIdx === 1 ? t.side2 : t.side3;
                                return (
                                  <input
                                    key={`${sideKey}-main`}
                                    data-survey-input="true"
                                    type="number"
                                    inputMode="decimal"
                                    enterKeyHint="next"
                                    step="any"
                                    min="0"
                                    placeholder={t.ftPlaceholder}
                                    aria-label={`${t.triangleLabel} ${idx + 1} ${sideLabel} ${t.ftPlaceholder}`}
                                    value={row[sideKey].main}
                                    onChange={(e) =>
                                      handleSideChange(row.id, sideKey, 'main', e.target.value)
                                    }
                                    onKeyDown={handleInputKeyDown}
                                    className="font-mono-tabular h-8 w-full rounded-md border border-emerald-500/40 bg-emerald-50 px-1 text-center text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-white focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-400 sm:h-9 sm:text-sm"
                                  />
                                );
                              })}
                              {/* Line 2: 1st in, 2nd in, 3rd in */}
                              {(['s1', 's2', 's3'] as const).map((sideKey, sIdx) => {
                                const sideLabel =
                                  sIdx === 0 ? t.side1 : sIdx === 1 ? t.side2 : t.side3;
                                const isVeryLast = idx === triangles.length - 1 && sIdx === 2;
                                return (
                                  <input
                                    key={`${sideKey}-in`}
                                    data-survey-input="true"
                                    type="number"
                                    inputMode="decimal"
                                    enterKeyHint={isVeryLast ? 'done' : 'next'}
                                    step="any"
                                    min="0"
                                    placeholder={t.inPlaceholder}
                                    aria-label={`${t.triangleLabel} ${idx + 1} ${sideLabel} ${t.inPlaceholder}`}
                                    value={row[sideKey].inches ?? ''}
                                    onChange={(e) =>
                                      handleSideChange(row.id, sideKey, 'inches', e.target.value)
                                    }
                                    onKeyDown={handleInputKeyDown}
                                    className="font-mono-tabular h-8 w-full rounded-md border border-emerald-500/40 bg-emerald-50 px-1 text-center text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-white focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-400 sm:h-9 sm:text-sm"
                                  />
                                );
                              })}
                            </div>
                          ) : (
                            (['s1', 's2', 's3'] as const).map((sideKey, sIdx) => {
                              const sideLabel =
                                sIdx === 0 ? t.side1 : sIdx === 1 ? t.side2 : t.side3;
                              const isVeryLast = idx === triangles.length - 1 && sIdx === 2;
                              return (
                                <div key={sideKey}>
                                  <input
                                    data-survey-input="true"
                                    type="number"
                                    inputMode="decimal"
                                    enterKeyHint={isVeryLast ? 'done' : 'next'}
                                    step="any"
                                    min="0"
                                    placeholder="0"
                                    aria-label={`${t.triangleLabel} ${idx + 1} ${sideLabel}`}
                                    value={row[sideKey].main}
                                    onChange={(e) =>
                                      handleSideChange(row.id, sideKey, 'main', e.target.value)
                                    }
                                    onKeyDown={handleInputKeyDown}
                                    className="font-mono-tabular h-9 w-full rounded-md border border-emerald-500/40 bg-emerald-50 px-1 text-center text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-white focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-400 sm:h-10 sm:text-sm"
                                  />
                                </div>
                              );
                            })
                          )}

                          {/* Area Column */}
                          <div className="text-center">
                            <div className="font-mono-tabular text-xs font-semibold text-white sm:text-sm">
                              {calc.areaUnit.toFixed(1)}
                            </div>
                            {unit !== 'feet' &&
                              unit !== 'feet_inches' &&
                              calc.status === 'valid' && (
                                <div className="font-mono-tabular text-[10px] text-emerald-300">
                                  {calc.areaSqFt.toFixed(0)} ft²
                                </div>
                              )}
                          </div>
                        </div>

                        {/* Validation Message if invalid */}
                        {errMsg && (
                          <p
                            role="alert"
                            className="mt-1 px-1 text-[11px] font-medium text-rose-300"
                          >
                            {errMsg}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Action Bar right at bottom of table: [ + ] alongside [ ENTER ] */}
                <div className="grid grid-cols-[auto_1fr] items-stretch border-t border-slate-800 bg-slate-950">
                  <button
                    type="button"
                    onClick={handleAddTriangle}
                    aria-label={t.addTriangle}
                    title={t.addTriangle}
                    className="flex min-h-[48px] min-w-[60px] items-center justify-center gap-1.5 bg-emerald-700 px-3.5 text-white transition-colors hover:bg-emerald-600 active:scale-[0.98] cursor-pointer sm:min-w-[136px]"
                  >
                    <Plus className="h-5 w-5 stroke-[2.5] shrink-0" />
                    <span className="hidden text-xs font-semibold whitespace-nowrap sm:inline sm:text-sm">
                      {t.addTriangle}
                    </span>
                  </button>

                  <button
                    type="submit"
                    className="flex min-h-[48px] w-full items-center justify-center bg-red-600 px-4 text-base font-bold tracking-wider text-white transition-colors hover:bg-red-700 active:scale-[0.99] cursor-pointer sm:text-lg"
                  >
                    {t.calculateBtn}
                  </button>
                </div>
              </div>

              {/* Semi-Perimeters (S1..Sn) Strip */}
              <div className="rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-xs">
                <div className="flex flex-wrap items-center justify-around gap-3">
                  {calculations.map((calc, idx) => (
                    <div
                      key={calc.id}
                      className="flex min-w-[46px] flex-col items-center text-center"
                    >
                      <span className="text-[11px] font-semibold text-slate-500">
                        {t.semiPerimeter}
                        {idx + 1}
                      </span>
                      <span className="font-mono-tabular mt-0.5 text-xs font-semibold text-slate-900 sm:text-sm">
                        {calc.semiPerimeterUnit > 0 ? calc.semiPerimeterUnit.toFixed(1) : '0'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </form>

            {/* Right Column: Survey Results, HD PDF/JPG/WhatsApp Export & Live Geometry Preview */}
            <div ref={resultsRef} className="space-y-4 lg:col-span-5">
              {/* Total Results Panel */}
              <section
                aria-labelledby="results-heading"
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h2 id="results-heading" className="text-base font-bold text-slate-900">
                    {t.resultsHeading}
                  </h2>
                  {breakdown.validCount > 0 && (
                    <span className="font-mono-tabular text-xs font-semibold text-slate-500">
                      {breakdown.validCount} {t.trianglesCount}
                    </span>
                  )}
                </div>

                {breakdown.totalSqFt > 0 ? (
                  <div className="mt-4 space-y-4">
                    {/* Combined Kanal-Marla-Sarsai Hero Readout */}
                    <div className="rounded-xl bg-emerald-900 p-4 text-white">
                      <div className="text-xs font-medium text-emerald-100">
                        {t.combinedBreakdownLabel}
                      </div>
                      <div className="font-mono-tabular mt-1.5 text-xl font-bold tracking-tight sm:text-2xl">
                        {breakdown.kanalPart} {t.kanalUnit} · {breakdown.marlaPart} {t.marlaUnit} ·{' '}
                        {breakdown.sarsaiPart.toFixed(1)} {t.sarsaiUnit}
                      </div>
                      <div className="font-mono-tabular mt-1 text-sm font-medium text-emerald-100">
                        {breakdown.totalSqFt.toLocaleString(undefined, {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}{' '}
                        {t.sqftUnit}
                      </div>
                    </div>

                    {/* Separate Result Cards */}
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                        <div className="text-xs font-semibold text-slate-600">{t.totalSqFt}</div>
                        <div className="font-mono-tabular mt-1 text-lg font-bold text-slate-900">
                          {breakdown.totalSqFt.toLocaleString(undefined, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </div>
                      </div>

                      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                        <div className="text-xs font-semibold text-slate-600">{t.totalKanal}</div>
                        <div className="font-mono-tabular mt-1 text-lg font-bold text-slate-900">
                          {breakdown.kanalPart} {t.kanalUnit}
                        </div>
                        <div className="font-mono-tabular mt-0.5 text-xs text-slate-500">
                          {breakdown.totalKanalDecimal.toFixed(3)}
                        </div>
                      </div>

                      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                        <div className="text-xs font-semibold text-slate-600">{t.totalMarla}</div>
                        <div className="font-mono-tabular mt-1 text-lg font-bold text-slate-900">
                          {breakdown.marlaPart} {t.marlaUnit}
                        </div>
                        <div className="font-mono-tabular mt-0.5 text-xs text-slate-500">
                          {breakdown.totalMarlaDecimal.toFixed(2)}
                        </div>
                      </div>

                      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                        <div className="text-xs font-semibold text-slate-600">{t.totalSarsai}</div>
                        <div className="font-mono-tabular mt-1 text-lg font-bold text-slate-900">
                          {breakdown.sarsaiPart.toFixed(1)} {t.sarsaiUnit}
                        </div>
                        <div className="font-mono-tabular mt-0.5 text-xs text-slate-500">
                          {breakdown.totalSarsaiDecimal.toFixed(2)}
                        </div>
                      </div>
                    </div>

                    {/* International & Secondary Area Equivalents */}
                    <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-3 sm:grid-cols-3">
                      <div>
                        <div className="text-xs text-slate-500">{t.sqMeters}</div>
                        <div className="font-mono-tabular text-sm font-bold text-slate-900">
                          {breakdown.totalSqMeters.toLocaleString(undefined, {
                            maximumFractionDigits: 2,
                          })}{' '}
                          {t.sqmUnit}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500">{t.sqYards}</div>
                        <div className="font-mono-tabular text-sm font-bold text-slate-900">
                          {breakdown.totalSqYards.toLocaleString(undefined, {
                            maximumFractionDigits: 2,
                          })}{' '}
                          {t.sqydUnit}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500">{t.acres}</div>
                        <div className="font-mono-tabular text-sm font-bold text-slate-900">
                          {breakdown.totalAcres.toFixed(4)} {t.acreUnit}
                        </div>
                      </div>
                    </div>

                    {/* Client & Plot Details for PDF / JPG & Saved Records */}
                    <div className="space-y-2.5 border-t border-slate-100 pt-3">
                      <div className="text-xs font-semibold text-slate-700">
                        {t.clientDetailsLabel}
                      </div>
                      <div className="grid gap-2 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="clientNameInput"
                            className="mb-1 flex items-center gap-1 text-[11px] font-semibold text-slate-600"
                          >
                            <User className="h-3 w-3 text-emerald-700" />
                            <span>{t.clientNameLabel}</span>
                          </label>
                          <input
                            id="clientNameInput"
                            type="text"
                            value={clientName}
                            onChange={(e) => setClientName(e.target.value)}
                            placeholder={t.clientNamePlaceholder}
                            className="min-h-[40px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700/20 sm:text-sm"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="clientPhoneInput"
                            className="mb-1 flex items-center gap-1 text-[11px] font-semibold text-slate-600"
                          >
                            <Phone className="h-3 w-3 text-emerald-700" />
                            <span>{t.clientPhoneLabel}</span>
                          </label>
                          <input
                            id="clientPhoneInput"
                            type="tel"
                            inputMode="tel"
                            value={clientPhone}
                            onChange={(e) => setClientPhone(e.target.value)}
                            placeholder={t.clientPhonePlaceholder}
                            className="font-mono-tabular min-h-[40px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700/20 sm:text-sm"
                          />
                        </div>
                      </div>
                      <div>
                        <label
                          htmlFor="plotLocationInput"
                          className="mb-1 flex items-center gap-1 text-[11px] font-semibold text-slate-600"
                        >
                          <MapPin className="h-3 w-3 text-emerald-700" />
                          <span>{t.plotLocationLabel}</span>
                        </label>
                        <input
                          id="plotLocationInput"
                          type="text"
                          value={plotTitleInput}
                          onChange={(e) => setPlotTitleInput(e.target.value)}
                          placeholder={t.plotLocationPlaceholder}
                          className="min-h-[40px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700/20 sm:text-sm"
                        />
                      </div>
                    </div>

                    {/* Save Plot & Copy Text */}
                    <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-3">
                      <button
                        type="button"
                        onClick={handleSavePlot}
                        className={`inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl px-3.5 text-xs font-semibold text-white transition-colors whitespace-nowrap cursor-pointer sm:text-sm ${
                          savedNotice
                            ? 'bg-emerald-700 hover:bg-emerald-800'
                            : 'bg-slate-900 hover:bg-slate-800'
                        }`}
                      >
                        {savedNotice ? (
                          <>
                            <Check className="h-4 w-4 shrink-0" />
                            <span>{lang === 'ur' ? 'محفوظ ہو گیا!' : 'Saved!'}</span>
                          </>
                        ) : (
                          <>
                            <Save className="h-4 w-4 shrink-0" />
                            <span>{t.savePlotBtn}</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap cursor-pointer sm:text-sm"
                      >
                        {copiedSummary ? (
                          <>
                            <Check className="h-4 w-4 shrink-0 text-emerald-700" />
                            <span className="text-emerald-700">{t.copiedNotice}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4 shrink-0" />
                            <span>{t.copySummaryBtn}</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* HD PDF, HD JPG & Single Unclipped WhatsApp Share Button */}
                    <div className="border-t border-slate-100 pt-3 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-slate-700">
                          {t.exportSectionLabel}
                        </span>
                        {exportNotice && (
                          <span className="text-xs font-semibold text-emerald-700">
                            {exportNotice}
                          </span>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          disabled={exportBusy !== null}
                          onClick={handleDownloadPdf}
                          className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 text-xs font-semibold text-red-800 transition-colors hover:bg-red-100 disabled:opacity-60 whitespace-nowrap cursor-pointer"
                        >
                          <FileDown className="h-4 w-4 shrink-0" />
                          <span>{exportBusy === 'pdf' ? t.exportingLabel : t.downloadPdfBtn}</span>
                        </button>

                        <button
                          type="button"
                          disabled={exportBusy !== null}
                          onClick={handleDownloadJpg}
                          className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 disabled:opacity-60 whitespace-nowrap cursor-pointer"
                        >
                          <ImageDown className="h-4 w-4 shrink-0" />
                          <span>{exportBusy === 'jpg' ? t.exportingLabel : t.downloadJpgBtn}</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        disabled={exportBusy !== null}
                        onClick={handleShareWhatsAppJpg}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 disabled:opacity-60 whitespace-nowrap cursor-pointer sm:text-sm"
                      >
                        <Share2 className="h-4 w-4 shrink-0" />
                        <span>{exportBusy === 'shareJpg' ? t.exportingLabel : t.shareJpgBtn}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="py-8 text-center">
                    <div className="text-sm font-bold text-slate-900">{t.noResultsTitle}</div>
                    <p className="mx-auto mt-1.5 max-w-xs text-xs leading-relaxed text-slate-500">
                      {t.noResultsBody}
                    </p>
                  </div>
                )}
              </section>

              {/* Live SVG Geometry Visualizer */}
              <TriangleDiagram
                triangle={previewTarget.calc}
                triangleIndex={previewTarget.index}
                unit={unit}
                t={t}
              />
            </div>
          </div>
        )}

        {activeTab === 'saved' && (
          <SavedPlotsView
            plots={savedPlots}
            t={t}
            onLoadPlot={handleLoadPlot}
            onDeletePlot={handleDeletePlot}
          />
        )}

        {activeTab === 'guide' && <UnitGuideView t={t} lang={lang} />}

        <footer className="mt-8 border-t border-slate-200 pt-5 pb-2 text-center">
          <div className="mx-auto max-w-xl rounded-2xl border border-emerald-200 bg-emerald-50/70 px-4 py-3.5">
            <p className="text-xs font-bold text-emerald-950">{t.guidanceHeading}</p>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-600">{t.guidanceBody}</p>
            <a
              href={buildGuidanceWhatsAppUrl(t.guidanceWhatsAppPrefill)}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="mt-2.5 inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 text-xs font-semibold text-white transition-colors hover:bg-emerald-800"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>{t.guidanceBtn}</span>
            </a>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Abu-Hamad Grfx · Area Calculator · v{APP_VERSION}
          </p>
        </footer>
      </main>

      {/* Mobile Fixed Bottom Navigation Bar */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md pb-safe md:hidden"
        aria-label="Mobile navigation"
      >
        <div className="grid h-14 grid-cols-3 items-center">
          <button
            type="button"
            onClick={() => setActiveTab('calculator')}
            className={`flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-semibold cursor-pointer ${
              activeTab === 'calculator' ? 'text-emerald-800' : 'text-slate-500'
            }`}
          >
            <Calculator className="h-5 w-5" />
            <span className="truncate max-w-[96px]">{t.navCalculator}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('saved')}
            className={`flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-semibold cursor-pointer ${
              activeTab === 'saved' ? 'text-emerald-800' : 'text-slate-500'
            }`}
          >
            <BookmarkCheck className="h-5 w-5" />
            <span className="truncate max-w-[96px]">
              {t.navSaved} ({savedPlots.length})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('guide')}
            className={`flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-semibold cursor-pointer ${
              activeTab === 'guide' ? 'text-emerald-800' : 'text-slate-500'
            }`}
          >
            <BookOpen className="h-5 w-5" />
            <span className="truncate max-w-[96px]">{t.navGuide}</span>
          </button>
        </div>
      </nav>

      <OfflineIndicator t={t} />
    </div>
  );
}
