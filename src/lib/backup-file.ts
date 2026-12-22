// iOS / Android: save the backup through the share sheet, and pick one with the system file picker.
import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';

/** Resolves to false when the file could not be offered. */
export async function saveBackupFile(name: string, content: string): Promise<boolean> {
  if (!(await Sharing.isAvailableAsync())) return false;
  const file = new File(Paths.cache, name);
  file.create({ overwrite: true });
  await file.write(content);
  await Sharing.shareAsync(file.uri, { mimeType: 'application/json', UTI: 'public.json' });
  return true;
}

/** The chosen file's text, or null when nothing was chosen. */
export async function pickBackupFile(): Promise<string | null> {
  const picked = await File.pickFileAsync({});
  return picked.canceled ? null : picked.result.text();
}

/** Only browsers clear app storage on their own. */
export function keepStorage() {}
