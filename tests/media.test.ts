/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { levelFromVoaUrl, parseVoaHtml } from '../src/lib/voa';
import {
  cueAt,
  parseTimestamp,
  parseTranscript,
  youtubeId,
} from '../src/lib/youtube';

const VOA = `<html><head><meta property="og:title" content="Why Sleep Matters &amp; How to Get More" /></head>
<body><h1 class="title pg-title">Why Sleep Matters</h1>
<div class="intro">Share</div>
<div class="wsw">
<p>Most adults need between seven and nine hours of sleep each night, experts say.</p>
<p><a href="/x">Researchers</a> found that people who sleep less often feel &ldquo;tired&rdquo; at work.</p>
<p>Share</p>
<p>I'm Anna Matteo.</p>
<p>Words in This Story</p>
<p><em>expert</em> - n. a person who knows a lot</p>
</div>
<audio src="https://av.voanews.com/clips/LEN/2025/01/01/sleep.mp3?download=1"></audio>
</body></html>`;

test('parses a VOA article', () => {
  const a = parseVoaHtml(
    VOA,
    'https://learningenglish.voanews.com/a/why-sleep-matters/123.html',
  );
  assert.equal(a.title, 'Why Sleep Matters & How to Get More');
  assert.deepEqual(a.paragraphs, [
    'Most adults need between seven and nine hours of sleep each night, experts say.',
    'Researchers found that people who sleep less often feel “tired” at work.',
  ]);
  assert.equal(
    a.audioUrl,
    'https://av.voanews.com/clips/LEN/2025/01/01/sleep.mp3?download=1',
  );
});

test('guesses VOA level from the URL', () => {
  assert.equal(
    levelFromVoaUrl('https://learningenglish.voanews.com/z/3521/level-one'),
    'A2',
  );
  assert.equal(
    levelFromVoaUrl('https://learningenglish.voanews.com/a/as-it-is/1.html'),
    'B2',
  );
  assert.equal(
    levelFromVoaUrl('https://learningenglish.voanews.com/a/x/1.html'),
    'B1',
  );
});

test('extracts YouTube ids', () => {
  assert.equal(
    youtubeId('https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=10'),
    'dQw4w9WgXcQ',
  );
  assert.equal(youtubeId('https://youtu.be/dQw4w9WgXcQ?si=abc'), 'dQw4w9WgXcQ');
  assert.equal(
    youtubeId('https://youtube.com/shorts/dQw4w9WgXcQ'),
    'dQw4w9WgXcQ',
  );
  assert.equal(youtubeId('not a link'), null);
});

test('parses timestamps', () => {
  assert.equal(parseTimestamp('1:05'), 65);
  assert.equal(parseTimestamp('1:02:03'), 3723);
  assert.equal(parseTimestamp('00:00:01,500'), 1.5);
});

test('parses YouTube "Show transcript" copy', () => {
  const cues = parseTranscript(
    '0:00\n2 seconds\nhello everyone\n0:03\nwelcome back to\nthe channel\n1:10\n[Music]\n1:12\nlet us start',
  );
  assert.deepEqual(cues, [
    { start: 0, text: 'hello everyone' },
    { start: 3, text: 'welcome back to the channel' },
    { start: 72, text: 'let us start' },
  ]);
});

test('parses same-line and SRT transcripts', () => {
  assert.deepEqual(parseTranscript('0:01 Hi there\n0:04 How are you?'), [
    { start: 1, text: 'Hi there' },
    { start: 4, text: 'How are you?' },
  ]);
  const srt =
    '1\n00:00:01,000 --> 00:00:03,000\nFirst line\ncontinues\n\n2\n00:00:04,000 --> 00:00:05,000\n<i>Second</i>';
  assert.deepEqual(parseTranscript(srt), [
    { start: 1, text: 'First line continues' },
    { start: 4, text: 'Second' },
  ]);
});

test('finds the current cue', () => {
  const cues = [
    { start: 1, text: 'a' },
    { start: 4, text: 'b' },
    { start: 9, text: 'c' },
  ];
  assert.equal(cueAt(cues, 0), -1);
  assert.equal(cueAt(cues, 4.5), 1);
  assert.equal(cueAt(cues, 100), 2);
});
