const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DIST = path.resolve(ROOT, 'dist');

console.log('Building WSZM static assets into dist/...');

// Ensure dist directory exists and is clean
if (fs.existsSync(DIST)) {
  fs.rmSync(DIST, { recursive: true, force: true });
}
fs.mkdirSync(DIST, { recursive: true });

// Ensure index.html exists in root
const indexHtml = path.join(ROOT, 'index.html');
const mapHtml = path.join(ROOT, 'bangalore_map.html');
if (!fs.existsSync(indexHtml) && fs.existsSync(mapHtml)) {
  fs.copyFileSync(mapHtml, indexHtml);
}

// Copy static files
const files = [
  'index.html',
  'bangalore_map.html',
  'desktop_ui.html',
  'SafeRoute_BLR_Summary.html',
  'manifest.json',
  'SafeRoute_BLR_Deep_Technical_Summary.pdf',
  'WSZM_Deep_Technical_Summary.pdf',
  'scratch_crop.png'
];

for (const file of files) {
  const src = path.join(ROOT, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(DIST, file));
    console.log(`Copied ${file}`);
  }
}

// Copy directories
const dirs = ['assets', 'data'];
for (const dir of dirs) {
  const src = path.join(ROOT, dir);
  if (fs.existsSync(src)) {
    fs.cpSync(src, path.join(DIST, dir), { recursive: true });
    console.log(`Copied directory ${dir}/`);
  }
}

console.log('WSZM build completed successfully. Output directory: dist/');
