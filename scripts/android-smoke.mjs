// Installs an APK on the running emulator, opens the main screens with the app language set to
// Arabic, and fails if the app crashes, a screen is empty, the layout is mirrored, or the
// keyboard covers the field being typed in. Saves a screenshot of every screen.
// Usage: node scripts/android-smoke.mjs <apk> <output dir>
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';

const [apk, out] = process.argv.slice(2);
const PKG = 'com.enapp.learn';
mkdirSync(out, { recursive: true });

const run = (...args) => execFileSync('adb', args, { maxBuffer: 64 * 1024 * 1024 });
const sh = (cmd) => run('shell', cmd).toString();
const failures = [];

/** On-screen elements with their text and position. */
function elements() {
  sh('uiautomator dump /sdcard/ui.xml');
  return [...sh('cat /sdcard/ui.xml').matchAll(/<node [^>]*>/g)].map(([node]) => {
    const attr = (name) => node.match(new RegExp(` ${name}="([^"]*)"`))?.[1] ?? '';
    const [x1, y1, x2, y2] = (attr('bounds').match(/\d+/g) ?? []).map(Number);
    return {
      text: attr('text') || attr('content-desc'),
      pkg: attr('package'),
      input: attr('class') === 'android.widget.EditText',
      focused: attr('focused') === 'true',
      x1, y1, x2, y2,
    };
  });
}

function checkAlive(name) {
  const log = run('logcat', '-d').toString();
  writeFileSync(join(out, 'logcat.txt'), log);
  let running = true;
  try {
    sh(`pidof ${PKG}`);
  } catch {
    running = false;
  }
  if (running && !log.includes('FATAL EXCEPTION')) return;
  console.log(log.split('\n').filter((l) => /AndroidRuntime|ReactNativeJS/.test(l)).slice(0, 60).join('\n'));
  throw new Error(`The app crashed on ${name}`);
}

/** Screenshot, crash check, and the visible text. */
function capture(name) {
  writeFileSync(join(out, `${name}.png`), run('exec-out', 'screencap', '-p'));
  checkAlive(name);
  const found = elements().filter((e) => e.pkg === PKG);
  const labels = found.filter((e) => e.text);
  console.log(`\n== ${name}`);
  for (const e of labels) console.log(`  [${e.x1},${e.y1} ${e.x2},${e.y2}] ${e.text.slice(0, 70)}`);
  if (labels.length === 0) failures.push(`${name}: nothing on screen`);
  return found;
}

async function open(name, path) {
  sh(`am start -W -a android.intent.action.VIEW -d enapp:///${path} ${PKG}`);
  await sleep(4000);
  return capture(name);
}

/** Taps the last input on the screen and checks that it ends up above the keyboard. */
async function typeInLastInput(name, screen) {
  const input = screen.filter((e) => e.input).at(-1);
  if (!input) return failures.push(`${name}: no input found`);
  sh(`input tap ${(input.x1 + input.x2) >> 1} ${(input.y1 + input.y2) >> 1}`);
  await sleep(3000);
  const focused = capture(name).find((e) => e.input && e.focused);
  const ime = sh('dumpsys window').match(/type=ime[^\n]*?frame=\[\d+,(\d+)\][^\n]*visible=true/);
  if (!ime) return failures.push(`${name}: the keyboard did not open`);
  console.log(`  keyboard top ${ime[1]}, input bottom ${focused?.y2}`);
  if (!focused || focused.y2 > Number(ime[1])) failures.push(`${name}: the keyboard covers the input`);
}

run('install', '-r', apk);
sh(`cmd locale set-app-locales ${PKG} --locales ar-SA`);
sh('settings put secure show_ime_with_hard_keyboard 1');
run('logcat', '-c');

sh(`am start -W -n ${PKG}/.MainActivity`);
await sleep(12000);
const home = capture('home');
const first = home.find((e) => e.text === 'الرئيسية');
const last = home.find((e) => e.text === 'مستواي');
if (!first || !last || first.x1 < last.x1) failures.push('home: the bottom bar is not right-to-left');

for (const path of [
  'placement', 'reading', 'listening', 'listening/l-a1-directions', 'words', 'words/A1',
  'cards', 'lists', 'grammar', 'writing', 'youtube', 'settings', 'speaking',
]) {
  await open(path.replace('/', '-'), path);
}

await typeInLastInput('conversation-keyboard', await open('conversation', 'speaking/cafe'));
sh('input keyevent BACK');
await typeInLastInput('add-video-keyboard', await open('add-video', 'youtube/add'));

if (failures.length) {
  console.log(`\n${failures.map((f) => `::error::${f}`).join('\n')}`);
  process.exit(1);
}
console.log('\nAll screens opened.');
