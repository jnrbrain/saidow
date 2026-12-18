import { cp, mkdir, rm } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputDirectory = path.join(repositoryRoot, 'dist');
const relativeOutput = path.relative(repositoryRoot, outputDirectory);

if (relativeOutput !== 'dist') {
  throw new Error('Build output must resolve to the repository dist/ directory.');
}

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });

const compiler = path.join(repositoryRoot, 'node_modules', 'typescript', 'bin', 'tsc');
execFileSync(process.execPath, [compiler, '-p', path.join(repositoryRoot, 'tsconfig.json')], { stdio: 'inherit' });

// GitHub Pages publishes the repository root. Keep its TypeScript modules beside
// index.html while dist/ remains the Cloudflare Pages build output.
await cp(path.join(outputDirectory, 'js'), path.join(repositoryRoot, 'js'), { recursive: true });

const staticFiles = [
  'index.html',
  'project.html',
  'style.css',
  'main.js',
  'i18n.js',
  'projects.js',
  'favicon.ico'
];

for (const file of staticFiles) {
  await cp(path.join(repositoryRoot, file), path.join(outputDirectory, file));
}
await cp(path.join(repositoryRoot, 'assets'), path.join(outputDirectory, 'assets'), { recursive: true });

execFileSync(process.execPath, [
  path.join(repositoryRoot, 'generate-project-pages.mjs'),
  path.join(outputDirectory, 'projects')
], { stdio: 'inherit' });

console.log('Cloudflare Pages static output is ready in dist/.');
