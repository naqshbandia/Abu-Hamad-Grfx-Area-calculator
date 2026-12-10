import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Capacitor } from '@capacitor/core';
import { Share } from '@capacitor/share';
import {
  Check,
  Info,
  Languages,
  LayoutGrid,
  Menu,
  MessageCircle,
  RotateCw,
  Share2,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { APP_VERSION } from '../lib/autoUpdater';
import type { Language, TranslationStrings } from '../lib/i18n';
import { buildGuidanceWhatsAppUrl } from '../lib/licensing';

const APP_DOWNLOAD_URL =
  'https://archive.org/download/abu-hamad-area-calculator_202612/%20Abu-Hamad%20Area%20calculator.apk';

interface AppMenuDrawerProps {
  lang: Language;
  t: TranslationStrings;
  onChangeLang: (next: Language) => void;
}

type ActiveModal = 'about' | 'features' | 'privacy' | 'moreApps' | null;

export const AppMenuDrawer: React.FC<AppMenuDrawerProps> = ({ lang, t, onChangeLang }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [shareCopied, setShareCopied] = useState(false);
  const [moreAppsNonce, setMoreAppsNonce] = useState(() => Date.now());

  const isRtl = lang === 'ur';

  const handleShareApp = async () => {
    const shareTitle = 'Abu-Hamad Grfx Area Calculator';
    const shareText =
      lang === 'ur'
        ? `📐 ابو حماد گرافکس — ایریا کیلکولیٹر (Abu-Hamad Grfx Area Calculator)\nہر قسم کی سیدھی اور ٹیڑھی زمین کی درست پیمائش کا آف لائن نظام!\n\n📥 ڈاؤن لوڈ لنک (Android APK):\n${APP_DOWNLOAD_URL}\n\n📲 رہنمائی / کاروباری ایپ بنوانے کے لیے واٹس ایپ: 0332-9106002 (Qudrat Ullah Khan)`
        : `Abu-Hamad Grfx Area Calculator — Fast Offline Land Surveying & HD PDF/JPG Survey Reports.\n\nDownload Android APK:\n${APP_DOWNLOAD_URL}\n\nGuidance & Custom Business Apps WhatsApp: 0332-9106002 (Qudrat Ullah Khan)`;

    try {
      if (Capacitor.isNativePlatform()) {
        await Share.share({
          title: shareTitle,
          text: shareText,
          url: APP_DOWNLOAD_URL,
          dialogTitle: t.menuShareAppTitle,
        });
        setDrawerOpen(false);
        return;
      }

      if (navigator.share) {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: APP_DOWNLOAD_URL,
        });
        setDrawerOpen(false);
        return;
      }
    } catch {
      // Fall back to clipboard copy when native/web share is cancelled or unavailable
    }

    try {
      await navigator.clipboard.writeText(shareText);
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  };

  const openModal = (modal: ActiveModal) => {
    setDrawerOpen(false);
    if (modal === 'moreApps') {
      setMoreAppsNonce(Date.now());
    }
    setActiveModal(modal);
  };

  useEffect(() => {
    const handleIframeMessage = async (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const data = event.data as
        | { type?: string; title?: string; text?: string; url?: string }
        | undefined;
      if (!data || data.type !== 'ABUHAMAD_SHARE_APP' || !data.url) return;

      const shareTitle = data.title || 'Abu-Hamad Grfx App';
      const shareText = data.text || data.url;

      try {
        if (Capacitor.isNativePlatform()) {
          await Share.share({
            title: shareTitle,
            text: shareText,
            url: data.url,
            dialogTitle: t.menuShareAppTitle,
          });
          return;
        }
        if (navigator.share) {
          await navigator.share({
            title: shareTitle,
            text: shareText,
            url: data.url,
          });
          return;
        }
      } catch {
        // Fall back to clipboard
      }

      try {
        await navigator.clipboard.writeText(shareText);
      } catch {
        // ignore clipboard errors
      }
    };

    const listener = (event: MessageEvent) => {
      void handleIframeMessage(event);
    };
    window.addEventListener('message', listener);
    return () => {
      window.removeEventListener('message', listener);
    };
  }, [t.menuShareAppTitle]);

  const portalContent = (
    <>
      {/* Slide-out Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-slate-900/55 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-label={t.menuHeading}
          onClick={() => setDrawerOpen(false)}
        >
          <aside
            className={`flex h-full w-80 max-w-[85vw] flex-col bg-white shadow-2xl ${
              isRtl ? 'mr-0 ml-auto border-l border-slate-200' : 'ml-0 mr-auto border-r border-slate-200'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between gap-3 bg-emerald-900 px-4 py-4 text-white">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src="/pwa-192x192.png"
                  alt="Abu-Hamad Grfx"
                  referrerPolicy="no-referrer"
                  className="h-10 w-10 shrink-0 rounded-xl border border-white/20"
                />
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold">{t.appName}</div>
                  <div className="truncate text-[11px] text-emerald-200">{t.menuHeading}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label={t.menuCloseLabel}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-800/80 text-white hover:bg-emerald-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Menu Items in Exact User Order: About -> Language -> Features -> More Apps -> Privacy -> Share App */}
            <nav className="flex-1 space-y-2.5 overflow-y-auto p-3.5">
              {/* 1. About / Introduction */}
              <button
                type="button"
                onClick={() => openModal('about')}
                className="flex min-h-[48px] w-full items-center gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-start text-sm font-semibold text-slate-800 transition-colors hover:border-emerald-300 hover:bg-emerald-50/70 cursor-pointer"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800">
                  <Info className="h-4 w-4" />
                </span>
                <span>{t.menuAboutTitle}</span>
              </button>

              {/* 2. Language Switcher */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-700">
                  <Languages className="h-4 w-4 text-emerald-700" />
                  <span>{t.languageLabel}</span>
                </div>
                <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-slate-200 bg-white p-1">
                  <button
                    type="button"
                    onClick={() => onChangeLang('en')}
                    className={`min-h-[36px] rounded-lg px-2 text-xs font-bold transition-colors cursor-pointer ${
                      lang === 'en'
                        ? 'bg-emerald-700 text-white shadow-xs'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeLang('ur')}
                    className={`min-h-[36px] rounded-lg px-2 text-xs font-bold transition-colors cursor-pointer ${
                      lang === 'ur'
                        ? 'bg-emerald-700 text-white shadow-xs'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    اردو
                  </button>
                </div>
              </div>

              {/* 3. App Features */}
              <button
                type="button"
                onClick={() => openModal('features')}
                className="flex min-h-[48px] w-full items-center gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-start text-sm font-semibold text-slate-800 transition-colors hover:border-emerald-300 hover:bg-emerald-50/70 cursor-pointer"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-100 text-teal-800">
                  <Sparkles className="h-4 w-4" />
                </span>
                <span>{t.menuFeaturesTitle}</span>
              </button>

              {/* 4. More Apps (more-apps.html) */}
              <button
                type="button"
                onClick={() => openModal('moreApps')}
                className="flex min-h-[48px] w-full items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50/80 px-3.5 py-2.5 text-start text-sm font-bold text-emerald-950 transition-colors hover:bg-emerald-100 cursor-pointer"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-700 text-white">
                  <LayoutGrid className="h-4 w-4" />
                </span>
                <span>{t.menuMoreAppsTitle}</span>
              </button>

              {/* 5. Privacy Policy */}
              <button
                type="button"
                onClick={() => openModal('privacy')}
                className="flex min-h-[48px] w-full items-center gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-start text-sm font-semibold text-slate-800 transition-colors hover:border-emerald-300 hover:bg-emerald-50/70 cursor-pointer"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-sky-800">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <span>{t.menuPrivacyTitle}</span>
              </button>

              {/* 6. Share App Link */}
              <button
                type="button"
                onClick={() => void handleShareApp()}
                className="flex min-h-[48px] w-full items-center gap-3 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-start text-sm font-bold text-amber-950 transition-colors hover:bg-amber-100 cursor-pointer"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500 text-white">
                  {shareCopied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
                </span>
                <span>{shareCopied ? t.menuShareCopied : t.menuShareAppTitle}</span>
              </button>
            </nav>

            {/* Drawer Footer: WhatsApp Number Only for Support / Custom Apps */}
            <div className="border-t border-slate-200 bg-slate-50 p-3.5 text-center">
              <p className="text-[11px] font-semibold text-slate-700">{t.guidanceHeading}</p>
              <a
                href={buildGuidanceWhatsAppUrl(t.guidanceWhatsAppPrefill)}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="mt-2 inline-flex min-h-[38px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-3 text-xs font-semibold text-white transition-colors hover:bg-emerald-800"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>{t.guidanceBtn}</span>
              </a>
              <p className="mt-2 text-[11px] text-slate-500">
                Abu-Hamad Grfx · v{APP_VERSION}
              </p>
            </div>
          </aside>
        </div>
      )}

      {/* About App Modal */}
      {activeModal === 'about' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 bg-emerald-900 px-5 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <Info className="h-5 w-5 text-emerald-300" />
                <h2 className="text-base font-bold">{t.aboutModalHeading}</h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label={t.close}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-800 text-white hover:bg-emerald-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3 overflow-y-auto p-5">
              {t.aboutModalBody.map((para, idx) => (
                <p
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-800 sm:text-sm"
                >
                  {para}
                </p>
              ))}
            </div>
            <div className="border-t border-slate-200 bg-slate-50 px-5 py-3 text-end">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="min-h-[38px] rounded-xl bg-slate-900 px-5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Features Modal */}
      {activeModal === 'features' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 bg-emerald-900 px-5 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-5 w-5 text-emerald-300" />
                <h2 className="text-base font-bold">{t.featuresModalHeading}</h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label={t.close}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-800 text-white hover:bg-emerald-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3 overflow-y-auto p-5">
              {t.featuresItems.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-800 sm:text-sm"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-slate-200 bg-slate-50 px-5 py-3 text-end">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="min-h-[38px] rounded-xl bg-slate-900 px-5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Privacy Policy Modal */}
      {activeModal === 'privacy' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 bg-slate-900 px-5 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-emerald-300" />
                <h2 className="text-base font-bold">{t.privacyModalHeading}</h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label={t.close}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-white hover:bg-slate-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3 overflow-y-auto p-5">
              {t.privacySections.map((sec, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3.5"
                >
                  <h3 className="text-xs font-bold text-slate-900 sm:text-sm">{sec.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{sec.body}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-slate-200 bg-slate-50 px-5 py-3 text-end">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="min-h-[38px] rounded-xl bg-slate-900 px-5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* More Apps HTML Viewer Modal */}
      {activeModal === 'moreApps' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="flex h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 bg-emerald-900 px-4 py-3 text-white">
              <div className="flex items-center gap-2.5 min-w-0">
                <LayoutGrid className="h-5 w-5 shrink-0 text-emerald-300" />
                <h2 className="truncate text-sm font-bold sm:text-base">
                  {t.moreAppsModalHeading}
                </h2>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setMoreAppsNonce(Date.now())}
                  aria-label="Refresh More Apps"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-800 text-white hover:bg-emerald-700 cursor-pointer"
                >
                  <RotateCw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  aria-label={t.close}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-800 text-white hover:bg-emerald-700 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <iframe
              key={moreAppsNonce}
              src={`/more-apps.html?lang=${lang}&t=${moreAppsNonce}`}
              title={t.moreAppsModalHeading}
              className="h-full w-full flex-1 border-0 bg-slate-100"
            />
          </div>
        </div>
      )}
    </>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setDrawerOpen(true)}
        aria-label={t.menuOpenLabel}
        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 transition-colors hover:bg-slate-50 cursor-pointer"
      >
        <Menu className="h-5 w-5" />
      </button>

      {typeof document !== 'undefined' ? createPortal(portalContent, document.body) : null}
    </>
  );
};
