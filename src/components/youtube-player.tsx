// iOS / Android: the YouTube IFrame API inside a WebView, talking to the app with postMessage.
import {
  useImperativeHandle,
  useMemo,
  useRef,
  type ComponentType,
} from 'react';
import { View } from 'react-native';
import { WebView as RNWebView } from 'react-native-webview';

import type {
  YouTubePlayerHandle,
  YouTubePlayerProps,
} from './youtube-player.types';

// The library's class typings don't line up with React 19 JSX types; the runtime API is what we use.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const WebView = RNWebView as unknown as ComponentType<any>;

const html = (videoId: string) => `<!DOCTYPE html><html><head>
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1">
<style>html,body{margin:0;background:#000;height:100%}#p{width:100%;height:100%}</style></head>
<body><div id="p"></div>
<script src="https://www.youtube.com/iframe_api"></script>
<script>
var player;
function send(m){window.ReactNativeWebView.postMessage(JSON.stringify(m));}
function onYouTubeIframeAPIReady(){
  player=new YT.Player('p',{videoId:${JSON.stringify(videoId)},width:'100%',height:'100%',
    playerVars:{playsinline:1,rel:0},
    events:{onStateChange:function(e){send({playing:e.data===1});}}});
  setInterval(function(){ if(player&&player.getCurrentTime) send({t:player.getCurrentTime()}); },250);
}
</script></body></html>`;

export function YouTubePlayer({
  videoId,
  onTime,
  onState,
  ref,
}: YouTubePlayerProps) {
  const web = useRef<{ injectJavaScript: (js: string) => void } | null>(null);
  const source = useMemo(
    () => ({ html: html(videoId), baseUrl: 'https://www.youtube.com' }),
    [videoId],
  );
  const run = (js: string) =>
    web.current?.injectJavaScript(`try{${js}}catch(e){};true;`);

  useImperativeHandle(
    ref,
    (): YouTubePlayerHandle => ({
      seekTo: (s) => run(`player.seekTo(${s},true);player.playVideo();`),
      play: () => run('player.playVideo();'),
      pause: () => run('player.pauseVideo();'),
      setRate: (r) => run(`player.setPlaybackRate(${r});`),
    }),
    [],
  );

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
      <WebView
        ref={web}
        source={source}
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        javaScriptEnabled
        onMessage={(e: { nativeEvent: { data: string } }) => {
          try {
            const m = JSON.parse(e.nativeEvent.data);
            if (typeof m.t === 'number') onTime?.(m.t);
            if (typeof m.playing === 'boolean') onState?.(m.playing);
          } catch {}
        }}
      />
    </View>
  );
}
