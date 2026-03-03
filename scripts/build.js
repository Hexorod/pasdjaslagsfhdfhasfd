const fs = require('fs');
const path = require('path');

// Copy UV files from node_modules to public/uv
const uvPath = path.join(__dirname, '..', 'node_modules', 'ultraviolet', 'dist');
const outPath = path.join(__dirname, '..', 'public', 'uv');

if (!fs.existsSync(outPath)) fs.mkdirSync(outPath, { recursive: true });

const files = ['uv.bundle.js', 'uv.handler.js', 'uv.sw.js'];

for (const file of files) {
  const src = path.join(uvPath, file);
  // uv.sw.js -> sw.js
  const dest = path.join(outPath, file === 'uv.sw.js' ? 'sw.js' : file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log(`Copied ${file}`);
  } else {
    console.warn(`Missing: ${src}`);
  }
}

console.log('Build complete.');
