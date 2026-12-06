import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { homePage, pages } from '../.prerender/prerender.js';

const template = await readFile('dist/client/index.html', 'utf8');

const escape = (s) =>
  String(s ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;');

function serializeJsonLd(data) {
  return JSON.stringify(data).replaceAll('</', '<\\/');
}

function applySeo(templateHtml, page) {
  const cleaned = templateHtml
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, '')
    .replace(/<meta\s+property="og:[^"]+"[^>]*>\s*/gi, '')
    .replace(/<meta\s+name="twitter:[^"]+"[^>]*>\s*/gi, '')
    .replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>\s*/gi, '');

  const headTags = [
    `<link rel="canonical" href="${escape(page.canonical)}" />`,
    `<meta property="og:type" content="${escape(page.ogType)}" />`,
    `<meta property="og:site_name" content="COOLMEIKE" />`,
    `<meta property="og:title" content="${escape(page.title)}" />`,
    `<meta property="og:description" content="${escape(page.description)}" />`,
    `<meta property="og:url" content="${escape(page.canonical)}" />`,
    `<meta property="og:image" content="${escape(page.ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escape(page.title)}" />`,
    `<meta name="twitter:description" content="${escape(page.description)}" />`,
    `<meta name="twitter:image" content="${escape(page.ogImage)}" />`,
    page.jsonLd ? `<script type="application/ld+json">${serializeJsonLd(page.jsonLd)}</script>` : null,
  ]
    .filter(Boolean)
    .join('\n    ');

  return cleaned
    .replace(/<title>.*?<\/title>/, `<title>${escape(page.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${escape(page.description)}`)
    .replace('</head>', `    ${headTags}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${page.html}</div>`);
}

await writeFile('dist/client/index.html', applySeo(template, homePage));

for (const p of pages) {
  const dir = `dist/client/products/${p.slug}`;
  await mkdir(dir, { recursive: true });
  await writeFile(`${dir}/index.html`, applySeo(template, p));
}

await rm('.prerender', { recursive: true, force: true });
console.log(`Prerendered homepage and ${pages.length} product pages.`);
