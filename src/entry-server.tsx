// Solo se usa al compilar: genera el HTML de cada página para que el texto
// quede dentro del archivo (Google y vistas previas al compartir).
import { renderToString } from 'react-dom/server';
import App from './App';
import { Informatica } from './Informatica';

export const pages: Record<string, () => string> = {
  'index.html': () => renderToString(<App />),
  'informatica.html': () => renderToString(<Informatica />),
};
