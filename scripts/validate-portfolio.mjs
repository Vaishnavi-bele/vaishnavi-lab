import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();
const source = readFileSync(resolve(root, 'src/main.tsx'), 'utf8');
const html = readFileSync(resolve(root, 'index.html'), 'utf8');
const packageJson = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'));
const errors = [];

for (const match of source.matchAll(/(?:src|href)=["'](\/assets\/[^"']+)["']/g)) {
  const assetPath = resolve(root, 'public', match[1].replace(/^\//, ''));
  if (!existsSync(assetPath)) errors.push(`Missing referenced public asset: ${match[1]}`);
}

for (const id of ['home', 'about', 'journey', 'projects', 'playground', 'contact']) {
  if (!source.includes(`id="${id}"`)) errors.push(`Missing expected section anchor: #${id}`);
}

for (const required of ['vaishnavibele693@gmail.com', 'github.com/Vaishnavi-bele', 'linkedin.com/in/vaishnavi-bele-019316277']) {
  if (!source.includes(required)) errors.push(`Missing contact destination: ${required}`);
}

if (!html.includes('<div id="root"></div>')) errors.push('index.html is missing the React root element.');
if (!packageJson.dependencies?.react || !packageJson.devDependencies?.vite) errors.push('React or Vite dependency declaration is missing.');
if (!existsSync(resolve(root, 'public/assets/vaishnavi-resume.pdf'))) errors.push('Resume PDF is missing.');

if (errors.length) {
  console.error('Portfolio validation failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('Portfolio validation passed: required sections, contact links and local assets are present.');
