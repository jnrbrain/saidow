// Run with `node generate-project-pages.mjs` after editing projects.js.
// By default pages go to projects/; pass a directory such as dist/projects
// when generating the Cloudflare Pages build output.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const source = readFileSync(path.join(root, 'projects.js'), 'utf8');
const context = {};
vm.runInNewContext(`${source}\nglobalThis.__projectData = { PROJECTS, PROJECT_ORDER };`, context);

const { PROJECTS, PROJECT_ORDER } = context.__projectData;
const template = readFileSync(path.join(root, 'project.html'), 'utf8');
const metadataPattern = /<!-- PROJECT_META_START -->[\s\S]*?<!-- PROJECT_META_END -->/;

if (!metadataPattern.test(template) || !template.includes('<body data-project-id="">')) {
  throw new Error('project.html is missing the project metadata or ID markers.');
}

function escapeAttribute(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);
}

function conciseDescription(value, maxLength = 160) {
  const text = String(value || '').replace(/\s+/g, ' ').trim();
  if (text.length <= maxLength) return text;
  const cutAt = text.lastIndexOf(' ', maxLength - 1);
  return text.slice(0, cutAt > 100 ? cutAt : maxLength - 1).trimEnd() + '…';
}

function projectPreviewImage(id, project) {
  const candidates = [];
  if (project.featuredImage) candidates.push(project.featuredImage);
  if (!project.omitHeroImage) candidates.push('hero');

  for (const file of candidates) {
    const imagePath = path.join(root, 'assets', 'img', id, `${file}.jpg`);
    if (existsSync(imagePath)) return `https://saidow.com/assets/img/${id}/${file}.jpg`;
  }

  return 'https://saidow.com/assets/img/said-uludag.webp';
}

function renderMetadata(id, project) {
  const title = `${project.title} | Said Uludağ`;
  const description = conciseDescription(project.desc);
  const url = `https://saidow.com/projects/${id}.html`;
  const image = projectPreviewImage(id, project);

  return `<!-- PROJECT_META_START -->
  <title>${escapeAttribute(title)}</title>
  <meta name="description" content="${escapeAttribute(description)}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Said Uludağ">
  <meta property="og:title" content="${escapeAttribute(title)}">
  <meta property="og:description" content="${escapeAttribute(description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:alt" content="${escapeAttribute(project.title)}">
  <meta property="og:locale" content="tr_TR">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeAttribute(title)}">
  <meta name="twitter:description" content="${escapeAttribute(description)}">
  <meta name="twitter:image" content="${image}">
  <link rel="canonical" href="${url}">
  <!-- PROJECT_META_END -->`;
}

const outputDir = path.resolve(root, process.argv[2] || 'projects');
const outputRelative = path.relative(root, outputDir);
if (outputRelative === '..' || outputRelative.startsWith(`..${path.sep}`) || path.isAbsolute(outputRelative)) {
  throw new Error('Project page output must stay inside the repository.');
}
mkdirSync(outputDir, { recursive: true });

for (const id of PROJECT_ORDER) {
  const project = PROJECTS[id];
  if (!project) throw new Error(`PROJECT_ORDER references unknown project: ${id}`);

  const html = template
    .replace(metadataPattern, renderMetadata(id, project))
    .replace('<body data-project-id="">', `<body data-project-id="${escapeAttribute(id)}">`);
  writeFileSync(path.join(outputDir, `${id}.html`), html, 'utf8');
}

console.log(`Generated ${PROJECT_ORDER.length} project pages in ${outputRelative}/.`);
