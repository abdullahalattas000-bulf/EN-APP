// Builds the installable web app (PWA) into dist/.
// Usage: node scripts/build-web.mjs [baseUrl]   e.g. node scripts/build-web.mjs /EN-APP
import { execSync } from 'node:child_process';
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';

const base = (process.argv[2] ?? process.env.WEB_BASE_URL ?? '').replace(/\/$/, '');
const appJsonPath = 'app.json';
const original = readFileSync(appJsonPath, 'utf8');

try {
  const config = JSON.parse(original);
  config.expo.experiments = { ...config.expo.experiments, baseUrl: base };
  writeFileSync(appJsonPath, JSON.stringify(config, null, 2) + '\n');
  execSync('npx expo export -p web --clear', { stdio: 'inherit' });
} finally {
  writeFileSync(appJsonPath, original);
}

const head = `
    <link rel="manifest" href="${base}/manifest.webmanifest" />
    <meta name="theme-color" content="#14121D" />
    <meta name="mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-title" content="EN APP" />
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
    <link rel="apple-touch-icon" href="${base}/icons/apple-touch-icon.png" />
    <script>
      if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => navigator.serviceWorker.register('${base}/sw.js', { scope: '${base}/' }));
      }
    </script>
  </head>`;

let html = readFileSync('dist/index.html', 'utf8');
html = html
  .replace('httpEquiv=', 'http-equiv=')
  .replace('shrink-to-fit=no', 'shrink-to-fit=no, viewport-fit=cover')
  .replace('</head>', head);
writeFileSync('dist/index.html', html);
// GitHub Pages serves 404.html for unknown paths, so deep links (e.g. /reading/…) still open the app.
copyFileSync('dist/index.html', 'dist/404.html');
writeFileSync('dist/.nojekyll', '');
console.log(`Web app built in dist/ with base "${base || '/'}"`);
