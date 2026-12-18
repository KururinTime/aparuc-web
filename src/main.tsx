import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { sections } from './routes';
import './styles.css';

/** Lleva los enlaces antiguos con "#" (aparuc.cl/#servicios, /#/soluciones/...) a su página nueva. */
function oldLinkRedirect(): string | null {
  const { pathname, hash } = window.location;
  if (hash.startsWith('#/soluciones/')) {
    const [, , slug, item] = hash.split('/');
    let url = `/servicios/${slug}/`;
    if (item && item !== 'contacto') url += `${item}/`;
    if (hash.endsWith('/contacto')) url += '#contacto';
    return url;
  }
  const section = sections.find(s => s.path === `/${hash.slice(1)}/`);
  if (pathname === '/' && section) return section.path;
  return null;
}

const redirect = oldLinkRedirect();
if (redirect) window.location.replace(redirect);
else {
  const root = document.getElementById('root')!;
  const app = <React.StrictMode><App path={window.location.pathname} /></React.StrictMode>;
  // Si el HTML viene prerenderizado, React lo activa; en desarrollo (npm run dev) lo dibuja de cero.
  if (root.hasChildNodes()) ReactDOM.hydrateRoot(root, app);
  else ReactDOM.createRoot(root).render(app);
}
