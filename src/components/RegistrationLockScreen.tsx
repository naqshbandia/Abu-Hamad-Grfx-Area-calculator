import React, { useState } from 'react';
import {
  Check,
  Copy,
  KeyRound,
  Lock,
  MessageCircle,
  Phone,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  User,
} from 'lucide-react';
import type { Language, TranslationStrings } from '../lib/i18n';
import { AppMenuDrawer } from './AppMenuDrawer';
import {
  LICENSE_CONFIG,
  type StoredLicenseState,
  buildGuidanceWhatsAppUrl,
  buildRegistrationWhatsAppUrl,
  clearLicenseState,
  normalizePhoneDigits,
  savePendingRegistration,
  saveUnlockedLicense,
  submitRegistrationEmailNotification,
  verifyActivationCode,
} from '../lib/licensing';

interface RegistrationLockScreenProps {
  lang: Language;
  t: TranslationStrings;
  licenseState: StoredLicenseState;
  onChangeLang: (next: Language) => void;
  onStateChange: (next: StoredLicenseState) => void;
}

export const RegistrationLockScreen: React.FC<RegistrationLockScreenProps> = ({
  lang,
  t,
  licenseState,
  onChangeLang,
  onStateChange,
}) => {
  const [step, setStep] = useState<'register' | 'unlock'>(
    licenseState.status === 'pending_otp' ? 'unlock' : 'register'
  );
  const [fullName, setFullName] = useState(licenseState.fullName || '');
  const [phone, setPhone] = useState(licenseState.phone || '');
  const [otpCode, setOtpCode] = useState('');
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleCopyEasyPaisa = async () => {
    try {
      await navigator.clipboard.writeText(LICENSE_CONFIG.easypaisaNumber);
      setCopiedAccount(true);
      setTimeout(() => setCopiedAccount(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const cleanName = fullName.trim();
    const phoneDigits = normalizePhoneDigits(phone);
    if (!cleanName || phoneDigits.length < 10) {
      setErrorMsg(t.regInvalidFieldsErr);
      return;
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setErrorMsg(t.regNeedInternetErr);
      return;
    }

    setSubmitting(true);
    void submitRegistrationEmailNotification({
      fullName: cleanName,
      phone: phone.trim(),
      deviceId: licenseState.deviceId,
    });

    const pending = savePendingRegistration(cleanName, phone.trim(), licenseState.deviceId);
    onStateChange(pending);
    setStep('unlock');
    setSubmitting(false);

    const targetWaUrl = buildRegistrationWhatsAppUrl({
      fullName: cleanName,
      phone: phone.trim(),
      deviceId: licenseState.deviceId,
    });
    const link = document.createElement('a');
    link.href = targetWaUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const phoneDigits = normalizePhoneDigits(phone);
    if (phoneDigits.length < 10) {
      setErrorMsg(t.regInvalidFieldsErr);
      return;
    }

    if (!verifyActivationCode(phone.trim(), licenseState.deviceId, otpCode)) {
      setErrorMsg(t.lockInvalidCodeErr);
      return;
    }

    const unlocked = saveUnlockedLicense(
      fullName.trim(),
      phone.trim(),
      licenseState.deviceId,
      otpCode.trim()
    );
    onStateChange(unlocked);
  };

  const handleConfirmReset = () => {
    clearLicenseState();
    setFullName('');
    setPhone('');
    setOtpCode('');
    setErrorMsg(null);
    setConfirmingReset(false);
    setStep('register');
    onStateChange({
      status: 'unregistered',
      fullName: '',
      phone: '',
      deviceId: licenseState.deviceId,
    });
  };

  const waUrl = buildRegistrationWhatsAppUrl({
    fullName: fullName.trim(),
    phone: phone.trim(),
    deviceId: licenseState.deviceId,
  });

  return (
    <div className="min-h-screen bg-slate-100 px-3 py-6 text-slate-900 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-lg space-y-4">
        {/* Top Menu + Brand + Language Switcher */}
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <AppMenuDrawer lang={lang} t={t} onChangeLang={onChangeLang} />
            <img
              src="/pwa-192x192.png"
              alt="Abu-Hamad Grfx"
              referrerPolicy="no-referrer"
              className="h-10 w-10 shrink-0 rounded-xl border border-emerald-900/15"
            />
            <div className="min-w-0">
              <div className="truncate text-sm font-bold text-slate-900 sm:text-base">
                {t.appName}
              </div>
              <div className="truncate text-xs font-medium text-emerald-800">
                {t.subtitle}
              </div>
            </div>
          </div>

          <div className="inline-flex shrink-0 rounded-xl border border-slate-200 bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`min-h-[34px] rounded-lg px-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                lang === 'en' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('ur')}
              className={`min-h-[34px] rounded-lg px-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                lang === 'ur' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              اردو
            </button>
          </div>
        </div>

        {/* Main Card */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
          {/* Fee & EasyPaisa Card */}
          <div className="rounded-2xl bg-emerald-900 p-4 text-white">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-medium text-emerald-200">{t.regFeeLabel}</div>
                <div className="font-mono-tabular mt-0.5 text-2xl font-bold text-amber-300">
                  {t.regFeeValue}
                </div>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-800 text-amber-300">
                <ShieldCheck className="h-6 w-6" />
              </div>
            </div>

            <div className="mt-3 border-t border-emerald-800 pt-3">
              <div className="text-xs font-semibold text-emerald-200">{t.regAccountLabel}</div>
              <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-mono-tabular text-lg font-bold tracking-wide text-white">
                    {LICENSE_CONFIG.easypaisaNumber}
                  </div>
                  <div className="text-xs font-medium text-emerald-100">
                    {t.regAccountName}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEasyPaisa}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-white/15 px-3 text-xs font-semibold text-white transition-colors hover:bg-white/25 cursor-pointer"
                >
                  {copiedAccount ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-amber-300" />
                      <span>{t.regCopiedNumber}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{t.regCopyNumber}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Step Heading */}
          <div className="mt-5">
            <h1 className="flex items-center gap-2 text-lg font-bold text-slate-900">
              {step === 'register' ? (
                <User className="h-5 w-5 text-emerald-800 shrink-0" />
              ) : (
                <Lock className="h-5 w-5 text-emerald-800 shrink-0" />
              )}
              <span>{step === 'register' ? t.regTitle : t.lockTitle}</span>
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
              {step === 'register' ? t.regSubtitle : t.lockSubtitle}
            </p>
            <p className="mt-1.5 text-xs font-medium text-emerald-800">
              {t.regNoticeOffline}
            </p>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-800 sm:text-sm"
            >
              {errorMsg}
            </div>
          )}

          {step === 'register' ? (
            <form onSubmit={handleRegisterSubmit} className="mt-4 space-y-3.5">
              <div>
                <label
                  htmlFor="regFullName"
                  className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-700"
                >
                  <User className="h-3.5 w-3.5 text-emerald-700" />
                  <span>{t.regNamePlaceholder}</span>
                </label>
                <input
                  id="regFullName"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={t.regNamePlaceholder}
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
                />
              </div>

              <div>
                <label
                  htmlFor="regPhone"
                  className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-700"
                >
                  <Phone className="h-3.5 w-3.5 text-emerald-700" />
                  <span>{t.regPhonePlaceholder}</span>
                </label>
                <input
                  id="regPhone"
                  type="tel"
                  inputMode="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="03001234567"
                  className="font-mono-tabular min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
                />
              </div>

              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs">
                <span className="flex items-center gap-1.5 font-semibold text-slate-600">
                  <Smartphone className="h-4 w-4 text-emerald-700" />
                  <span>{t.regDeviceIdLabel}</span>
                </span>
                <span className="font-mono-tabular text-sm font-bold text-slate-900">
                  {licenseState.deviceId}
                </span>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="flex min-h-[46px] w-full items-center justify-center rounded-xl bg-emerald-800 px-4 text-sm font-bold text-white transition-colors hover:bg-emerald-900 disabled:opacity-60 cursor-pointer"
              >
                {submitting ? t.exportingLabel : t.regSubmitBtn}
              </button>

              <button
                type="button"
                onClick={() => {
                  setErrorMsg(null);
                  setStep('unlock');
                }}
                className="flex min-h-[42px] w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer"
              >
                {t.regAlreadyHaveCode}
              </button>
            </form>
          ) : (
            <form onSubmit={handleUnlockSubmit} className="mt-4 space-y-3.5">
              <div className="grid gap-2.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="unlockName"
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    {t.regNamePlaceholder}
                  </label>
                  <input
                    id="unlockName"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={t.regNamePlaceholder}
                    className="min-h-[42px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-medium text-slate-900 focus:border-emerald-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="unlockPhone"
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    {t.clientPhoneLabel}
                  </label>
                  <input
                    id="unlockPhone"
                    type="tel"
                    inputMode="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="03001234567"
                    className="font-mono-tabular min-h-[42px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-semibold text-slate-900 focus:border-emerald-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs">
                <span className="flex items-center gap-1.5 font-semibold text-slate-600">
                  <Smartphone className="h-4 w-4 text-emerald-700" />
                  <span>{t.regDeviceIdLabel}</span>
                </span>
                <span className="font-mono-tabular text-sm font-bold text-slate-900">
                  {licenseState.deviceId}
                </span>
              </div>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 text-sm font-bold text-white transition-colors hover:bg-emerald-800"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>{t.lockWhatsAppBtn}</span>
              </a>

              <div>
                <label
                  htmlFor="unlockOtpInput"
                  className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-700"
                >
                  <KeyRound className="h-3.5 w-3.5 text-emerald-700" />
                  <span>{t.lockCodePlaceholder}</span>
                </label>
                <input
                  id="unlockOtpInput"
                  type="text"
                  inputMode="numeric"
                  required
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder="•••••"
                  className="font-mono-tabular min-h-[48px] w-full rounded-xl border-2 border-slate-300 bg-white px-4 text-center text-xl font-bold tracking-[0.25em] text-slate-900 placeholder:tracking-normal placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
                />
              </div>

              <button
                type="submit"
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 text-sm font-bold text-white transition-colors hover:bg-slate-800 cursor-pointer"
              >
                <KeyRound className="h-4 w-4 shrink-0" />
                <span>{t.lockUnlockBtn}</span>
              </button>

              {confirmingReset ? (
                <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-center">
                  <p className="text-xs font-semibold text-red-900">{t.lockResetConfirm}</p>
                  <div className="mt-2.5 flex gap-2">
                    <button
                      type="button"
                      onClick={handleConfirmReset}
                      className="min-h-[38px] flex-1 rounded-lg bg-red-700 px-3 text-xs font-semibold text-white hover:bg-red-800 cursor-pointer"
                    >
                      {t.resetAll}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmingReset(false)}
                      className="min-h-[38px] flex-1 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      {t.cancel}
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmingReset(true)}
                  className="flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{t.lockResetBtn}</span>
                </button>
              )}
            </form>
          )}
        </section>

        {/* Guidance & Custom App Contact Footer */}
        <footer className="space-y-2.5 text-center">
          <div className="rounded-2xl border border-emerald-200 bg-white px-4 py-3 shadow-xs">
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
          <p className="text-xs text-slate-500">Abu-Hamad Grfx · Area Calculator</p>
        </footer>
      </div>
    </div>
  );
};
