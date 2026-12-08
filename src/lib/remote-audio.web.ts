// Web: play a remote recording (e.g. a VOA mp3) with the browser's audio element.
let el: HTMLAudioElement | null = null;

export function toggleRemoteAudio(
  url: string,
  onChange: (playing: boolean) => void,
) {
  if (el && el.src === url && !el.paused) {
    el.pause();
    onChange(false);
    return;
  }
  if (!el || el.src !== url) {
    el?.pause();
    el = new Audio(url);
    el.onended = () => onChange(false);
    el.onpause = () => onChange(false);
    el.onplay = () => onChange(true);
  }
  el.play().catch(() => onChange(false));
}

export function stopRemoteAudio() {
  el?.pause();
}
