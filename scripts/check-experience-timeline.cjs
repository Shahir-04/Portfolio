const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const experience = fs.readFileSync(path.join(root, 'src/components/Experience.jsx'), 'utf8');
const css = fs.readFileSync(path.join(root, 'src/index.css'), 'utf8');

const checks = [
  ['timeline wrapper exists', experience.includes('experience-timeline')],
  ['left timeline class exists', experience.includes('timeline-entry--left')],
  ['right timeline class exists', experience.includes('timeline-entry--right')],
  ['timeline node exists', experience.includes('timeline-node')],
  ['timeline card exists', experience.includes('timeline-card')],
  ['CSS defines timeline grid', css.includes('.experience-timeline') && css.includes('grid-template-columns: minmax(0, 1fr) 56px minmax(0, 1fr)')],
  ['CSS places left card', css.includes('.timeline-entry--left .timeline-card-wrap')],
  ['CSS places right card', css.includes('.timeline-entry--right .timeline-card-wrap')],
  ['CSS has mobile fallback', css.includes('@media (max-width: 767px)') && css.includes('.experience-timeline')],
];

const failed = checks.filter(([, passed]) => !passed);

if (failed.length > 0) {
  console.error('Experience timeline check failed:');
  for (const [name] of failed) console.error(`- ${name}`);
  process.exit(1);
}

console.log(`Experience timeline check passed (${checks.length}/${checks.length})`);
