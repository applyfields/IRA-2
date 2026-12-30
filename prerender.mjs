// Runs after `vite build`: writes the rendered page into index.html so search engines
// and link previews can read the content without running JavaScript.
import { readFile, writeFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const file = `${process.argv[2] ?? 'dist'}/index.html`;
const empty = '<div id="root"></div>';

const vite = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' });
try {
  const { default: App } = await vite.ssrLoadModule('/src/App.tsx');
  const html = await readFile(file, 'utf8');
  if (!html.includes(empty)) throw new Error(`${file} has no empty #root to fill`);
  const page = renderToString(createElement(App));
  await writeFile(file, html.replace(empty, () => `<div id="root">${page}</div>`));
  console.log(`prerendered ${file} (${Math.round(page.length / 1024)} kB)`);
} finally {
  await vite.close();
}
