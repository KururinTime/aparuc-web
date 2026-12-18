// Solo se usa al compilar: genera el HTML de cada página para que el texto
// quede dentro del archivo (Google y vistas previas al compartir).
import { renderToString } from 'react-dom/server';
import App from './App';
import { Informatica } from './Informatica';
import { routes, SITE } from './routes';

export { routes, SITE };
export const renderPage = (path: string) => renderToString(<App path={path} />);
export const renderInformatica = () => renderToString(<Informatica />);
