import { Capacitor } from '@capacitor/core';
import { Device } from '@capacitor/device';

export const OWNER_EMAIL = 'mirakhel2023@gmail.com';

export const LICENSE_CONFIG = {
  feePkr: 550,
  easypaisaNumber: '03329106002',
  easypaisaName: 'Qudrat Ullah Khan',
  whatsappIntl: '923329106002',
  notifyEmail: 'mirakhel2023@gmail.com',
};

const LICENSE_SALT = 5050;
const SEAL_SECRET = 'AHG_2026_AREA_LOCK';
const DEVICE_STORAGE_KEY = 'abuhamad_device_id_v1';
const LICENSE_STORAGE_KEY = 'abuhamad_license_state_v1';

export type LicenseStatus = 'unregistered' | 'pending_otp' | 'unlocked';

export interface StoredLicenseState {
  status: LicenseStatus;
  fullName: string;
  phone: string;
  deviceId: string;
  unlockedAt?: string;
  seal?: string;
}

function hashToFourDigits(raw: string): string {
  let hash = 2166136261;
  for (let i = 0; i < raw.length; i++) {
    hash ^= raw.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const num = 1000 + (Math.abs(hash) % 9000);
  return String(num);
}

function getWebGLRenderer(): string {
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl') ||
      (canvas.getContext('experimental-webgl') as WebGLRenderingContext | null);
    if (!gl) return '';
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (ext) {
      const vendor = gl.getParameter(ext.UNMASKED_VENDOR_WEBGL) || '';
      const renderer = gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '';
      return `${vendor}|${renderer}`;
    }
    return String(gl.getParameter(gl.RENDERER) || '');
  } catch {
    return '';
  }
}

function getWebHardwareFingerprint(): string {
  const sw = typeof screen !== 'undefined' ? screen.width : 0;
  const sh = typeof screen !== 'undefined' ? screen.height : 0;
  const minDim = Math.min(sw, sh);
  const maxDim = Math.max(sw, sh);
  const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
  const depth = typeof screen !== 'undefined' ? screen.colorDepth || 24 : 24;
  const cores = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 0 : 0;
  const mem =
    typeof navigator !== 'undefined'
      ? ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 0)
      : 0;
  const touch = typeof navigator !== 'undefined' ? navigator.maxTouchPoints || 0 : 0;
  const tz =
    typeof Intl !== 'undefined'
      ? Intl.DateTimeFormat().resolvedOptions().timeZone || ''
      : '';
  const platform = typeof navigator !== 'undefined' ? navigator.platform || '' : '';
  const gl = typeof document !== 'undefined' ? getWebGLRenderer() : '';

  return [minDim, maxDim, dpr, depth, cores, mem, touch, tz, platform, gl].join('::');
}

export async function getPersistentDeviceId(): Promise<string> {
  if (Capacitor.isNativePlatform()) {
    try {
      const info = await Device.getId();
      if (info?.identifier) {
        const id = hashToFourDigits(info.identifier);
        try {
          localStorage.setItem(DEVICE_STORAGE_KEY, id);
        } catch {
          // ignore storage write errors
        }
        return id;
      }
    } catch {
      // fall through to deterministic hardware fallback
    }
  }

  const stableId = hashToFourDigits(getWebHardwareFingerprint());
  try {
    localStorage.setItem(DEVICE_STORAGE_KEY, stableId);
  } catch {
    // ignore storage write errors
  }
  return stableId;
}

export function normalizePhoneDigits(phone: string): string {
  return phone.replace(/\D/g, '');
}

export function computeUnlockCode(phone: string, deviceId: string): string {
  const phoneDigits = normalizePhoneDigits(phone);
  const devDigits = normalizePhoneDigits(deviceId);
  if (phoneDigits.length < 4 || devDigits.length < 4) return '';
  const lastFour = parseInt(phoneDigits.slice(-4), 10);
  const devNum = parseInt(devDigits.slice(-4), 10);
  if (Number.isNaN(lastFour) || Number.isNaN(devNum)) return '';
  return String(lastFour + devNum + LICENSE_SALT);
}

function computeActivationSeal(phone: string, deviceId: string, unlockCode: string): string {
  const payload = `${normalizePhoneDigits(phone)}|${deviceId}|${unlockCode}|${SEAL_SECRET}`;
  let h1 = 0x811c9dc5;
  for (let i = 0; i < payload.length; i++) {
    h1 ^= payload.charCodeAt(i);
    h1 = Math.imul(h1, 0x01000193);
  }
  return (h1 >>> 0).toString(36).toUpperCase();
}

export function verifyActivationCode(
  phone: string,
  deviceId: string,
  inputCode: string
): boolean {
  const expected = computeUnlockCode(phone, deviceId);
  if (!expected) return false;
  return inputCode.trim() === expected;
}

export function loadLicenseState(currentDeviceId: string): StoredLicenseState {
  try {
    const raw = localStorage.getItem(LICENSE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as StoredLicenseState;
      if (parsed && typeof parsed === 'object') {
        if (parsed.status === 'unlocked') {
          const expectedCode = computeUnlockCode(parsed.phone || '', currentDeviceId);
          const expectedSeal = expectedCode
            ? computeActivationSeal(parsed.phone || '', currentDeviceId, expectedCode)
            : '';
          if (expectedSeal && parsed.seal === expectedSeal) {
            return {
              ...parsed,
              deviceId: currentDeviceId,
            };
          }
          return {
            status: 'pending_otp',
            fullName: parsed.fullName || '',
            phone: parsed.phone || '',
            deviceId: currentDeviceId,
          };
        }
        if (parsed.status === 'pending_otp') {
          return {
            status: 'pending_otp',
            fullName: parsed.fullName || '',
            phone: parsed.phone || '',
            deviceId: currentDeviceId,
          };
        }
      }
    }
  } catch {
    // ignore storage errors
  }

  return {
    status: 'unregistered',
    fullName: '',
    phone: '',
    deviceId: currentDeviceId,
  };
}

export function savePendingRegistration(
  fullName: string,
  phone: string,
  deviceId: string
): StoredLicenseState {
  const next: StoredLicenseState = {
    status: 'pending_otp',
    fullName: fullName.trim(),
    phone: phone.trim(),
    deviceId,
  };
  try {
    localStorage.setItem(LICENSE_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

export function saveUnlockedLicense(
  fullName: string,
  phone: string,
  deviceId: string,
  unlockCode: string
): StoredLicenseState {
  const cleanName = fullName.trim() || 'Registered Member';
  const cleanPhone = phone.trim();
  const seal = computeActivationSeal(cleanPhone, deviceId, unlockCode.trim());
  const next: StoredLicenseState = {
    status: 'unlocked',
    fullName: cleanName,
    phone: cleanPhone,
    deviceId,
    unlockedAt: new Date().toISOString(),
    seal,
  };
  try {
    localStorage.setItem(LICENSE_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

export function clearLicenseState() {
  try {
    localStorage.removeItem(LICENSE_STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function buildRegistrationWhatsAppUrl(params: {
  fullName: string;
  phone: string;
  deviceId: string;
  whatsappIntl?: string;
}): string {
  const target = (params.whatsappIntl || LICENSE_CONFIG.whatsappIntl).replace(/\D/g, '');
  const lines = [
    'محترم قدرت اللہ بھائی! میں نے رجسٹریشن کر لی ہے۔',
    `نام: ${params.fullName || '---'}`,
    `نمبر: ${params.phone || '---'}`,
    `ڈیوائس آئی ڈی: ${params.deviceId}`,
    'براہ کرم میرا ان لاک کوپن کوڈ بھیج دیں۔',
  ];
  return `https://wa.me/${target}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildGuidanceWhatsAppUrl(prefillMessage: string): string {
  return `https://wa.me/${LICENSE_CONFIG.whatsappIntl}?text=${encodeURIComponent(prefillMessage)}`;
}

export function buildGuidanceWhatsAppUrl(prefillMessage: string): string {
  return `https://wa.me/${LICENSE_CONFIG.whatsappIntl}?text=${encodeURIComponent(prefillMessage)}`;
}

export function buildSendCodeWhatsAppUrl(params: {
  customerName: string;
  phone: string;
  deviceId: string;
  unlockCode: string;
}): string {
  const digits = normalizePhoneDigits(params.phone);
  const intlPhone = digits.startsWith('0') ? `92${digits.slice(1)}` : digits;
  const lines = [
    `محترم ${params.customerName || 'کسٹمر'}! السلام علیکم`,
    '',
    'آپ کی Abu-Hamad Grfx Area Calculator کی رجسٹریشن مکمل ہو گئی ہے۔',
    `ڈیوائس آئی ڈی: ${params.deviceId}`,
    `لائف ٹائم ان لاک کوڈ: *${params.unlockCode}*`,
    '',
    'یہ کوڈ ایپ کے سیکیورٹی لاک میں درج کر کے ان لاک کریں۔ اس کے بعد ایپ زندگی بھر آف لائن اور آن لائن چلے گی۔ شکریہ!',
  ];
  return `https://wa.me/${intlPhone}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export async function submitRegistrationEmailNotification(params: {
  fullName: string;
  phone: string;
  deviceId: string;
}): Promise<boolean> {
  try {
    const res = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(LICENSE_CONFIG.notifyEmail)}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: 'New Registration — Abu-Hamad Grfx Area Calculator',
          _captcha: 'false',
          App: 'Abu-Hamad Grfx Area Calculator',
          Name: params.fullName,
          Mobile: params.phone,
          DeviceID: params.deviceId,
        }),
      }
    );
    return res.ok;
  } catch {
    return false;
  }
}
