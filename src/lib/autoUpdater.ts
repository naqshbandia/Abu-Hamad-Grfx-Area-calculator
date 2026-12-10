import { Capacitor } from '@capacitor/core';
import { CapacitorUpdater } from '@capgo/capacitor-updater';

export const APP_VERSION =
  (import.meta.env.VITE_APP_VERSION as string | undefined)?.trim() || '1.0.0';

const GITHUB_REPO =
  (import.meta.env.VITE_GITHUB_REPO as string | undefined)?.trim() ||
  'naqshbandia/Abu-Hamad-Grfx-Area-calculator';

const LAST_CHECK_KEY = 'abuhamad_ota_last_check_v1';
const CHECK_INTERVAL_MS = 15 * 60 * 1000;

export interface ReadyUpdateInfo {
  version: string;
  bundleId: string;
}

interface GitHubAsset {
  name?: string;
  browser_download_url?: string;
}

interface GitHubLatestRelease {
  tag_name?: string;
  assets?: GitHubAsset[];
}

function normalizeVersion(raw: string): string {
  return raw.trim().replace(/^v/i, '');
}

function compareSemver(a: string, b: string): number {
  const pa = normalizeVersion(a)
    .split('.')
    .map((n) => parseInt(n.replace(/\D/g, ''), 10) || 0);
  const pb = normalizeVersion(b)
    .split('.')
    .map((n) => parseInt(n.replace(/\D/g, ''), 10) || 0);
  const len = Math.max(pa.length, pb.length, 3);
  for (let i = 0; i < len; i++) {
    const va = pa[i] ?? 0;
    const vb = pb[i] ?? 0;
    if (va > vb) return 1;
    if (va < vb) return -1;
  }
  return 0;
}

let inFlight = false;

export async function checkAndQueueLiveUpdate(
  onUpdateReady?: (info: ReadyUpdateInfo) => void,
  force = false
): Promise<ReadyUpdateInfo | null> {
  if (!Capacitor.isNativePlatform()) return null;
  if (typeof navigator !== 'undefined' && !navigator.onLine) return null;
  if (inFlight) return null;

  try {
    const lastCheck = Number(localStorage.getItem(LAST_CHECK_KEY) || '0');
    if (!force && Date.now() - lastCheck < CHECK_INTERVAL_MS) {
      const nextBundle = await CapacitorUpdater.getNextBundle();
      if (
        nextBundle &&
        nextBundle.version &&
        compareSemver(nextBundle.version, APP_VERSION) > 0
      ) {
        const info = { version: nextBundle.version, bundleId: nextBundle.id };
        onUpdateReady?.(info);
        return info;
      }
      return null;
    }
  } catch {
    // ignore storage read errors
  }

  inFlight = true;
  try {
    try {
      localStorage.setItem(LAST_CHECK_KEY, String(Date.now()));
    } catch {
      // ignore storage write errors
    }

    const res = await fetch(
      `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`,
      {
        headers: { Accept: 'application/vnd.github+json' },
        cache: 'no-store',
      }
    );
    if (!res.ok) return null;

    const release = (await res.json()) as GitHubLatestRelease;
    const remoteVersion = normalizeVersion(release.tag_name || '');
    if (!remoteVersion || compareSemver(remoteVersion, APP_VERSION) <= 0) {
      return null;
    }

    const existingNext = await CapacitorUpdater.getNextBundle();
    if (
      existingNext &&
      existingNext.version &&
      normalizeVersion(existingNext.version) === remoteVersion
    ) {
      const info = { version: remoteVersion, bundleId: existingNext.id };
      onUpdateReady?.(info);
      return info;
    }

    const zipAsset = release.assets?.find(
      (asset) => asset.name === 'ota-bundle.zip' && Boolean(asset.browser_download_url)
    );
    if (!zipAsset?.browser_download_url) return null;

    const downloaded = await CapacitorUpdater.download({
      url: zipAsset.browser_download_url,
      version: remoteVersion,
    });
    await CapacitorUpdater.next({ id: downloaded.id });

    const info = { version: remoteVersion, bundleId: downloaded.id };
    onUpdateReady?.(info);
    return info;
  } catch {
    return null;
  } finally {
    inFlight = false;
  }
}

export async function applyLiveUpdateNow(bundleId: string): Promise<void> {
  if (!Capacitor.isNativePlatform()) return;
  await CapacitorUpdater.set({ id: bundleId });
}

export function initAutoUpdater(onUpdateReady?: (info: ReadyUpdateInfo) => void): () => void {
  if (!Capacitor.isNativePlatform()) {
    return () => {};
  }

  void CapacitorUpdater.notifyAppReady().catch(() => {});
  void checkAndQueueLiveUpdate(onUpdateReady, true);

  const handleOnline = () => {
    void checkAndQueueLiveUpdate(onUpdateReady, false);
  };
  const handleVisibility = () => {
    if (document.visibilityState === 'visible') {
      void checkAndQueueLiveUpdate(onUpdateReady, false);
    }
  };

  window.addEventListener('online', handleOnline);
  document.addEventListener('visibilitychange', handleVisibility);

  return () => {
    window.removeEventListener('online', handleOnline);
    document.removeEventListener('visibilitychange', handleVisibility);
  };
}
