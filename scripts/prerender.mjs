// Inserta el HTML prerenderizado dentro de <div id="root"> de cada página en dist/.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const { pages } = await import(pathToFileURL('dist-ssr/entry-server.js').href);
for (const [file, render] of Object.entries(pages)) {
  const path = `dist/${file}`;
  const html = readFileSync(path, 'utf8');
  if (!html.includes('<div id="root"></div>')) throw new Error(`No se encontró <div id="root"> en ${path}`);
  writeFileSync(path, html.replace('<div id="root"></div>', `<div id="root">${render()}</div>`));
  console.log(`Prerenderizado: ${path}`);
}
rmSync('dist-ssr', { recursive: true, force: true });
