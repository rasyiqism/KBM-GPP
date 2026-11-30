import { Capacitor } from '@capacitor/core';
import { Directory, Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

/**
 * Android WebView ignores `<a download>` on blob URLs, so inside the APK the
 * file is written to the app cache and handed to the system share sheet,
 * where the user can save it to Files/Gallery or send it to WhatsApp.
 */
export function isNativeApp(): boolean {
  return Capacitor.isNativePlatform();
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result);
      resolve(result.slice(result.indexOf(',') + 1));
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

async function shareNative(blob: Blob, filename: string, title: string): Promise<void> {
  const data = await blobToBase64(blob);
  const written = await Filesystem.writeFile({
    path: filename,
    data,
    directory: Directory.Cache,
  });
  await Share.share({ title, files: [written.uri] });
}

function triggerBrowserDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function saveFile(blob: Blob, filename: string): Promise<void> {
  if (isNativeApp()) {
    await shareNative(blob, filename, filename);
    return;
  }
  triggerBrowserDownload(blob, filename);
}

/** Returns false when the user dismissed the share sheet. */
export async function shareFile(
  blob: Blob,
  filename: string,
  title: string,
): Promise<boolean> {
  try {
    if (isNativeApp()) {
      await shareNative(blob, filename, title);
      return true;
    }
    const file = new File([blob], filename, { type: blob.type });
    if (!navigator.canShare?.({ files: [file] })) {
      throw new Error('Browser tidak mendukung berbagi file langsung.');
    }
    await navigator.share({ files: [file], title });
    return true;
  } catch (err) {
    const message = err instanceof Error ? `${err.name} ${err.message}` : '';
    if (/AbortError|cancel/i.test(message)) return false;
    throw err;
  }
}

export function canShareFiles(): boolean {
  if (isNativeApp()) return true;
  return (
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function' &&
    typeof navigator.canShare === 'function'
  );
}
