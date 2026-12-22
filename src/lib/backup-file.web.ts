// Web: share sheet on phones that accept the file (iPhone), otherwise a normal download.

/** Resolves to false when the learner closed the share sheet. */
export async function saveBackupFile(name: string, content: string): Promise<boolean> {
  const file = new File([content], name, { type: 'application/json' });
  const phone = window.matchMedia('(pointer: coarse)').matches;
  if (phone && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] });
      return true;
    } catch (e) {
      if ((e as Error).name === 'AbortError') return false;
      // Sharing refused by the browser: download instead.
    }
  }
  const url = URL.createObjectURL(file);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
  return true;
}

/** The chosen file's text, or null when nothing was chosen. */
export function pickBackupFile(): Promise<string | null> {
  return new Promise((resolve, reject) => {
    const input = document.createElement('input');
    input.type = 'file';
    // No `accept`: some Android file apps grey out .json files when it is set.
    input.onchange = () => {
      const file = input.files?.[0];
      if (file) file.text().then(resolve, reject);
      else resolve(null);
    };
    input.oncancel = () => resolve(null);
    input.click();
  });
}

/** Ask the browser not to clear our data by itself when the device runs low on space. */
export function keepStorage() {
  navigator.storage?.persist?.().catch(() => {});
}
