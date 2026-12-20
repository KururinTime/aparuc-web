// Lista de páginas del sitio: dirección, nombre en el menú, título y descripción para Google.
// Cada página se genera como un HTML propio al compilar (scripts/prerender.mjs).
import { services } from './data';
import { solutionContent, serviceSlug } from './solutionContent';

export const SITE = 'https://aparuc.cl';

export type Route =
  | { kind: 'page'; path: string; title: string; description: string }
  | { kind: 'service'; path: string; title: string; description: string; index: number; itemIndex: number };

export const sections = [
  { path: '/', nav: 'Inicio', title: 'APARUC | Asesoría y seguridad marítima en la Patagonia', description: 'Asesoría, inspecciones y capacitación marítima para la industria salmonera. Más de 30 años de experiencia marítima desde Puerto Aysén, Patagonia chilena.' },
  { path: '/nosotros/', nav: 'Nosotros', title: 'Nosotros | APARUC', description: 'Más de 30 años de experiencia marítima. Asesoramos y capacitamos a empresas salmoneras y proveedores marítimos desde Puerto Aysén.' },
  { path: '/servicios/', nav: 'Servicios', title: 'Servicios marítimos | APARUC', description: 'Inspecciones, auditorías, seguridad de navegación, emergencias, mercancías peligrosas, capacitación y asesoría normativa para la industria acuícola y marítima.' },
  { path: '/cursos/', nav: 'Cursos', title: 'Cursos y capacitaciones | APARUC', description: 'Capacitaciones que realiza APARUC para personal de la industria acuícola, portuaria y marítima en la Región de Aysén.' },
  { path: '/certificaciones/', nav: 'Certificaciones', title: 'Certificaciones | APARUC', description: 'Formación, habilitaciones y resolución DIRECTEMAR que respaldan el trabajo de APARUC.' },
  { path: '/equipo/', nav: 'Equipo', title: 'Personal capacitado | APARUC', description: 'Conoce al equipo de APARUC: especialistas en seguridad y protección marítima, medicina hiperbárica, buceo comercial y atención de urgencias.' },
  { path: '/sectores/', nav: 'Sectores', title: 'Sectores | APARUC', description: 'Centros de cultivo, naves y embarcaciones, transporte de materiales, mercancías peligrosas, instalaciones portuarias y navegación en fiordos y canales.' },
  { path: '/contacto/', nav: 'Contacto', title: 'Contacto | APARUC', description: 'Conversemos sobre tu operación marítima. Llámanos, escríbenos o contáctanos por WhatsApp. Puerto Aysén, Patagonia chilena.' },
] as const;

export const servicePath = (index: number, item?: string) =>
  `/servicios/${solutionContent[index].slug}/${item ? serviceSlug(item) + '/' : ''}`;

export const routes: Route[] = [
  ...sections.map(s => ({ kind: 'page' as const, path: s.path, title: s.title, description: s.description })),
  ...services.flatMap((service, index) => [
    { kind: 'service' as const, path: servicePath(index), title: `${service.title} | APARUC`, description: solutionContent[index].description, index, itemIndex: -1 },
    ...service.items.map((item, itemIndex) => ({
      kind: 'service' as const, path: servicePath(index, item), title: `${item.replace(/\.$/, '')} | APARUC`,
      description: solutionContent[index].details[itemIndex], index, itemIndex,
    })),
  ]),
];

export function normalizePath(path: string) {
  let p = path.replace(/index\.html$/, '');
  if (!p.endsWith('/')) p += '/';
  return p;
}

export const findRoute = (path: string) => routes.find(r => r.path === normalizePath(path));
