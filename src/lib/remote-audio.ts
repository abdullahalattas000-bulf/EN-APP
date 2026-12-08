// iOS / Android: open the recording in the system browser's player (no extra native module).
import * as WebBrowser from 'expo-web-browser';

export function toggleRemoteAudio(
  url: string,
  onChange: (playing: boolean) => void,
) {
  onChange(false);
  WebBrowser.openBrowserAsync(url).catch(() => {});
}

export function stopRemoteAudio() {}
