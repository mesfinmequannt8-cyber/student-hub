// Copies the shared web app (../web) into a target folder (default: www).
// Usage (from mobile/ or desktop/):  node ../scripts/copy-web.js www
const fs = require('fs');
const path = require('path');
const target = path.resolve(process.cwd(), process.argv[2] || 'www');
const source = path.resolve(__dirname, '..', 'web');
if (!fs.existsSync(path.join(source, 'index.html'))) {
  console.error('ERROR: ' + source + '\\index.html not found. Run this from inside the mobile or desktop folder.');
  process.exit(1);
}
fs.rmSync(target, { recursive: true, force: true });
fs.cpSync(source, target, { recursive: true });
console.log('Copied web app to ' + target);
