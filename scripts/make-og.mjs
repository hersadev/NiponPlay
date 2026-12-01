// Genera public/og-image.png (1200×630), la imagen que se ve al compartir el enlace,
// a partir de scripts/og-image.html con Chrome sin interfaz. Uso: npm run og
// (Si Chrome no está en la ruta habitual: CHROME=/ruta/al/chrome npm run og)
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const candidates = [
  process.env.CHROME,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);
const chrome = candidates.find((c) => existsSync(c));
if (!chrome) {
  console.error('No encuentro Chrome. Indica su ruta con CHROME=/ruta/al/chrome npm run og');
  process.exit(1);
}

const page = new URL('./og-image.html', import.meta.url).href;
const out = fileURLToPath(new URL('../public/og-image.png', import.meta.url));
execFileSync(chrome, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--force-device-scale-factor=1',
  '--window-size=1200,630',
  '--allow-file-access-from-files',
  `--screenshot=${out}`,
  page,
], { stdio: 'inherit' });
console.log(`✓ ${out}`);
