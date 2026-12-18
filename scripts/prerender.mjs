// Genera un HTML por página en dist/ (dist/nosotros/index.html, dist/servicios/.../index.html, etc.)
// con el contenido ya dibujado y su propio título y descripción. También crea sitemap.xml.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const { routes, SITE, renderPage, renderInformatica } = await import(pathToFileURL('dist-ssr/entry-server.js').href);

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ROOT = '<div id="root"></div>';

function fill(template, body, meta) {
  if (!template.includes(ROOT)) throw new Error('No se encontró <div id="root"></div> en la plantilla');
  let html = template.replace(ROOT, `<div id="root">${body}</div>`);
  if (meta) {
    const url = SITE + meta.path;
    const set = (re, value) => {
      if (!re.test(html)) throw new Error(`No se encontró ${re} en la plantilla`);
      html = html.replace(re, value);
    };
    set(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`);
    set(/(<meta name="description" content=")[^"]*/, `$1${esc(meta.description)}`);
    set(/(<meta property="og:title" content=")[^"]*/, `$1${esc(meta.title)}`);
    set(/(<meta property="og:description" content=")[^"]*/, `$1${esc(meta.description)}`);
    set(/(<link rel="canonical" href=")[^"]*/, `$1${url}`);
    set(/(<meta property="og:url" content=")[^"]*/, `$1${url}`);
  }
  return html;
}

const template = readFileSync('dist/index.html', 'utf8');
for (const route of routes) {
  const dir = `dist${route.path}`;
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}index.html`, fill(template, renderPage(route.path), route));
}
console.log(`Prerenderizadas ${routes.length} páginas de APARUC`);

// Página para direcciones que no existen (cPanel la usa si se configura ErrorDocument 404).
writeFileSync('dist/404.html', fill(template, renderPage('/no-existe/'), { path: '/404.html', title: 'Página no encontrada | APARUC', description: 'La página que buscas no existe.' }).replace('<head>', '<head><meta name="robots" content="noindex"/>'));

writeFileSync('dist/informatica.html', fill(readFileSync('dist/informatica.html', 'utf8'), renderInformatica()));
console.log('Prerenderizada: dist/informatica.html');

const urls = [...routes.map(r => r.path), '/informatica.html'];
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`sitemap.xml con ${urls.length} direcciones`);

rmSync('dist-ssr', { recursive: true, force: true });
