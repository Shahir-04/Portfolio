const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), 'utf8');
}

function exists(relativePath) {
  return fs.existsSync(path.join(root, relativePath));
}

function collectFiles(dir, extension) {
  return fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap((entry) => {
    const relativePath = path.join(dir, entry.name);
    if (entry.isDirectory()) return collectFiles(relativePath, extension);
    return entry.name.endsWith(extension) ? [relativePath] : [];
  });
}

const packageJson = JSON.parse(read('package.json'));
const app = read('src/App.jsx');
const css = read('src/index.css');
const jsx = collectFiles('src', '.jsx').map(read).join('\n');

const checks = [
  ['animejs dependency is declared', Boolean(packageJson.dependencies && packageJson.dependencies.animejs)],
  ['animation controller exists', exists('src/animations.js')],
  [
    'App initializes portfolio animations',
    app.includes('initPortfolioAnimations') && app.includes('useEffect'),
  ],
  ['section animation hooks exist', jsx.includes('data-animate-section')],
  ['item animation hooks exist', jsx.includes('data-animate-item')],
  ['card animation hooks exist', jsx.includes('data-animate-card')],
  ['metric animation hooks exist', jsx.includes('data-animate-metric')],
  ['skill bar animation hooks exist', jsx.includes('data-animate-skill-bar')],
  ['hover lift hooks exist', jsx.includes('data-hover-lift')],
  ['reduced motion CSS exists', css.includes('prefers-reduced-motion: reduce')],
  ['scan line CSS exists', css.includes('precision-scan-line')],
];

const failed = checks.filter(([, passed]) => !passed);

if (failed.length > 0) {
  console.error('Animation regression check failed:');
  for (const [name] of failed) {
    console.error(`- ${name}`);
  }
  process.exit(1);
}

console.log(`Animation regression check passed (${checks.length}/${checks.length})`);
