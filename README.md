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

### Páginas y prerenderizado

Cada sección es una página con su propia dirección, en la misma pestaña: `/`, `/nosotros/`, `/servicios/`, `/cursos/`, `/certificaciones/`, `/sectores/`, `/contacto/`, y una página por especialidad y por servicio (`/servicios/seguridad-navegacion/...`).

`npm run build` compila la web y luego `scripts/prerender.mjs` genera un HTML por página (`dist/nosotros/index.html`, etc.) con el texto ya adentro y su propio título y descripción para Google. También crea `dist/sitemap.xml` y `dist/404.html`. En el navegador, React toma ese HTML y lo activa.

Los enlaces antiguos con `#` (`aparuc.cl/#servicios`, `#/soluciones/...`) se redirigen solos a la página nueva (`src/main.tsx`).

Para que cPanel muestre la página de error propia, agregar en el `.htaccess` del servidor: `ErrorDocument 404 /404.html`.

## Dónde está cada cosa

| Qué | Archivo |
|---|---|
| Teléfono, WhatsApp, correo e Instagram (marítimo e Informática, cada uno con su número) | `src/contacto.ts` |
| Lista de páginas: dirección, título y descripción | `src/routes.ts` |
| Elige qué página mostrar según la dirección | `src/App.tsx` |
| Contenido de Inicio, Nosotros, Servicios, Cursos, Certificaciones, Sectores y Contacto | `src/pages.tsx` |
| Header, menú, footer, encabezado de página y banda de contacto | `src/components.tsx` |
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

`node .validation/check-service-pages.cjs` revisa que cada página tenga un solo h1, que no haya enlaces internos rotos y que cada servicio muestre su normativa y su formulario.

## Antes de publicar

Revisar con el cliente que los textos, cifras y certificaciones estén vigentes.
