const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), 'utf8');
}

const source = [
  'src/components/About.jsx',
  'src/components/Contact.jsx',
  'src/components/Experience.jsx',
  'src/components/Footer.jsx',
  'src/components/Hero.jsx',
  'src/components/Projects.jsx',
  'src/components/Skills.jsx',
].map(read).join('\n');

const required = [
  'shahirmansuri3100@gmail.com',
  'https://github.com/Shahir-04',
  'https://www.linkedin.com/in/shahir-mansuri-7119b3275/',
  'EnactOn Technologies',
  'Bluestock Fintech',
  'MediMind',
  'Bot Detection System',
  'Market Research Automation System',
  'AI Web Scraper',
  'A D Patel Institute of Technology',
  'CGPA : 9.05',
  'CVMU Hackathon',
  'LangChain',
  'LangGraph',
  'Mem0',
  'FastAPI',
  'CrewAI',
];

const forbidden = [
  'Apex AI Labs',
  'Synthetix Research',
  'Quantum Analytics',
  'https://github.com"',
  'https://linkedin.com"',
  'https://huggingface.co"',
  'shahir.mansuri.dev@gmail.com',
];

const missing = required.filter((text) => !source.includes(text));
const stale = forbidden.filter((text) => source.includes(text));

if (missing.length || stale.length) {
  console.error('Resume content check failed:');
  for (const text of missing) console.error(`- Missing: ${text}`);
  for (const text of stale) console.error(`- Stale placeholder remains: ${text}`);
  process.exit(1);
}

console.log(`Resume content check passed (${required.length} required strings)`);
