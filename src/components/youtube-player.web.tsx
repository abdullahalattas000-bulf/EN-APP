// Web: YouTube IFrame Player API. Reports the current time so the transcript can follow.
import { useEffect, useImperativeHandle, useRef } from 'react';
import { View } from 'react-native';

import type {
  YouTubePlayerHandle,
  YouTubePlayerProps,
} from './youtube-player.types';

/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  interface Window {
    YT?: any;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<any> | null = null;
function loadApi(): Promise<any> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!apiPromise) {
    apiPromise = new Promise((resolve) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prev?.();
        resolve(window.YT);
      };
      const s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(s);
    });
  }
  return apiPromise;
}

export function YouTubePlayer({
  videoId,
  onTime,
  onState,
  ref,
}: YouTubePlayerProps) {
  const host = useRef<HTMLDivElement | null>(null);
  const player = useRef<any>(null);
  const cb = useRef({ onTime, onState });
  cb.current = { onTime, onState };

  useImperativeHandle(
    ref,
    (): YouTubePlayerHandle => ({
      seekTo: (s) => {
        player.current?.seekTo?.(s, true);
        player.current?.playVideo?.();
      },
      play: () => player.current?.playVideo?.(),
      pause: () => player.current?.pauseVideo?.(),
      setRate: (r) => player.current?.setPlaybackRate?.(r),
    }),
    [],
  );

  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setInterval> | undefined;
    const mount = document.createElement('div');
    host.current?.appendChild(mount);
    loadApi().then((YT) => {
      if (cancelled) return;
      player.current = new YT.Player(mount, {
        videoId,
        width: '100%',
        height: '100%',
        playerVars: {
          playsinline: 1,
          rel: 0,
          cc_load_policy: 0,
          origin: window.location.origin,
        },
        events: {
          onStateChange: (e: any) => cb.current.onState?.(e.data === 1),
        },
      });
      timer = setInterval(() => {
        const t = player.current?.getCurrentTime?.();
        if (typeof t === 'number') cb.current.onTime?.(t);
      }, 250);
    });
    return () => {
      cancelled = true;
      if (timer) clearInterval(timer);
      player.current?.destroy?.();
      player.current = null;
      mount.remove();
    };
  }, [videoId]);

  return (
    <View
      style={{
        width: '100%',
        aspectRatio: 16 / 9,
        backgroundColor: '#000',
        borderRadius: 20,
        overflow: 'hidden',
      }}
    >
      <div ref={host} style={{ width: '100%', height: '100%' }} />
    </View>
  );
}
