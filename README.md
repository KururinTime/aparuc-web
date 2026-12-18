# APARUC

Sitio de APARUC (asesoría y capacitación marítima, Puerto Aysén) y de APARUC Informática.
Hecho con React 19, TypeScript, Vite 6, Tailwind CSS 4, lucide-react y motion.

## Trabajar en local

Requiere Node.js 20.19+ o 22.12+.

```sh
npm install
npm run dev       # http://127.0.0.1:5173/
```

## Publicar

```sh
npm run build     # genera dist/
npm run preview   # revisa la compilación en http://127.0.0.1:4173/
```

Cada `git push` a `main` compila y sube `dist/` a cPanel por FTP (`.github/workflows/`).
Los datos del FTP están en los *secrets* del repositorio: `FTP_SERVER`, `FTP_USER`, `FTP_PASSWORD` y, opcional, `FTP_DIR`.

### Prerenderizado

`npm run build` compila la web y luego genera el HTML de `index.html` e `informatica.html` con todo el texto adentro (`src/entry-server.tsx` + `scripts/prerender.mjs`). Así Google y las vistas previas de WhatsApp o Facebook leen el contenido. En el navegador, React toma ese HTML y lo activa.

Las páginas de cada servicio (`#/soluciones/...`) se dibujan en el navegador: Google no las ve como páginas separadas.

## Dónde está cada cosa

| Qué | Archivo |
|---|---|
| Teléfono, WhatsApp, correo e Instagram (marítimo e Informática, cada uno con su número) | `src/contacto.ts` |
| Portada y secciones | `src/App.tsx` |
| Header, logo, menú y animaciones | `src/components.tsx` |
| Servicios, sectores y credenciales | `src/data.ts` |
| Páginas de cada servicio y su normativa | `src/SolutionPage.tsx`, `src/solutionContent.ts` |
| APARUC Informática | `informatica.html`, `src/Informatica.tsx` |
| Estilos | `src/styles.css` |
| Fotos y logos | `public/` |
| Imagen al compartir en redes (1200×630) | `public/og-aparuc.jpg`, `public/og-informatica.jpg` |

## Imágenes

- Fotos en WebP, redimensionadas según cómo se muestran (logos 660 px; fotos de tarjetas 900 px; fondos 1280 px).
- Los originales en alta calidad están en `fotos-originales/`. Esa carpeta no se publica ni se sube a git.
- Si se reemplaza una foto, conviene cambiarle el nombre para que el navegador no muestre la versión anterior guardada.

## Compartir el proyecto

Copiar la carpeta sin `node_modules/`, `dist/` ni `fotos-originales/`. En el otro equipo ejecutar `npm ci` y `npm run dev`.
La web no se abre con doble clic en `index.html`: hay que usar `npm run dev` o `npm run preview`.

## Pruebas

`node .validation/check-service-pages.cjs` revisa que cada servicio tenga su página y su normativa.

## Antes de publicar

Revisar con el cliente que los textos, cifras y certificaciones estén vigentes.
