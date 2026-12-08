import type { Ref } from 'react';

export interface YouTubePlayerHandle {
  seekTo: (seconds: number) => void;
  play: () => void;
  pause: () => void;
  setRate: (rate: number) => void;
}

export interface YouTubePlayerProps {
  videoId: string;
  onTime?: (seconds: number) => void;
  onState?: (playing: boolean) => void;
  ref?: Ref<YouTubePlayerHandle>;
}
