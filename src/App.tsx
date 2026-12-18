import type { ComponentType } from 'react';
import { Footer, Header } from './components';
import { SolutionPage } from './SolutionPage';
import { CertificacionesPage, ContactoPage, CursosPage, EquipoPage, HomePage, NosotrosPage, NotFoundPage, SectoresPage, ServiciosPage } from './pages';
import { findRoute, normalizePath } from './routes';

const pages: Record<string, ComponentType> = {
  '/': HomePage,
  '/nosotros/': NosotrosPage,
  '/servicios/': ServiciosPage,
  '/cursos/': CursosPage,
  '/certificaciones/': CertificacionesPage,
  '/equipo/': EquipoPage,
  '/sectores/': SectoresPage,
  '/contacto/': ContactoPage,
};

/** Dibuja la página que corresponde a la dirección (path), con header y footer comunes. */
export default function App({ path }: { path: string }) {
  const current = normalizePath(path);
  const route = findRoute(current);
  const Page = route?.kind === 'page' ? pages[route.path] : undefined;
  const isHome = current === '/';
  return <>
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <Header current={current} contactHref={route?.kind === 'service' ? '#contacto' : '/contacto/'} />
    <main id="contenido" className={isHome ? undefined : 'solution-page'}>
      {route?.kind === 'service'
        ? <SolutionPage key={route.path} index={route.index} itemIndex={route.itemIndex} />
        : Page ? <Page /> : <NotFoundPage />}
    </main>
    <Footer />
  </>;
}
