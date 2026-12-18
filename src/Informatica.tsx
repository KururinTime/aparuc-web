import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, LayoutTemplate, Mail, MessageCircle, Monitor, Phone, Search, Smartphone, Store } from 'lucide-react';

import { contactoInformatica } from './contacto';

const { whatsapp, telefonoVisible, telHref, correo } = contactoInformatica;
const consulta = encodeURIComponent('Hola, quisiera consultar por la creación de una página web con APARUC Informática.');

const partes = [
  { nombre: 'Encabezado y menú', detalle: 'Logo, colores y enlaces a las secciones principales.', clase: 'encabezado' },
  { nombre: 'Portada', detalle: 'Título, fotografía y acción principal: pedir, cotizar o agendar.', clase: 'portada' },
  { nombre: 'Servicios o productos', detalle: 'Tarjetas, fotos, descripciones y categorías según el negocio.', clase: 'contenido' },
  { nombre: 'Contacto y pie de página', detalle: 'WhatsApp, formulario, ubicación, horarios o redes sociales.', clase: 'pie' },
];

const capacidades = [
  { icono: LayoutTemplate, titulo: 'Sitios corporativos y portafolios', texto: 'Presenta tu negocio, servicios, proyectos y equipo. Puedes dar a cada servicio su propia página.' },
  { icono: Store, titulo: 'Catálogos y vitrinas', texto: 'Organiza productos por categoría con fotos, fichas y botones para pedir o consultar.' },
  { icono: MessageCircle, titulo: 'Consultas, cotizaciones y reservas', texto: 'Conecta el sitio con WhatsApp, formularios o un enlace a tu agenda para facilitar el siguiente paso.' },
  { icono: Smartphone, titulo: 'Diseño para celular y computador', texto: 'Adaptamos la navegación, el contenido y las acciones a distintos tamaños de pantalla.' },
  { icono: Search, titulo: 'Visibilidad y publicación', texto: 'Preparamos títulos y descripciones para buscadores, optimizamos las imágenes y coordinamos la publicación.' },
];

const ejemplos = [
  {
    nombre: 'Servicios',
    bloques: ['Logo y menú de servicios', 'Presentación del negocio · Solicitar asesoría', 'Servicios, proyectos y preguntas frecuentes', 'Formulario de cotización y datos de contacto'],
  },
  {
    nombre: 'Catálogo',
    bloques: ['Marca y categorías de productos', 'Productos destacados · Ver catálogo', 'Fotos, fichas y botones de pedido por producto', 'WhatsApp, zonas de despacho y horarios'],
  },
  {
    nombre: 'Reservas',
    bloques: ['Marca y menú de prestaciones', 'Descripción de la atención · Agendar', 'Tipos de atención, duración y preguntas frecuentes', 'Enlace a la agenda, ubicación y contacto'],
  },
];

const proyectos = [
  {
    nombre: 'Quimeico',
    sitio: 'https://www.quimeico.cl/',
    descripcion: 'Catálogo de agua purificada y dispensadores. Los clientes pueden consultar la cobertura y hacer un pedido por WhatsApp desde cada producto.',
  },
  {
    nombre: 'APARUC',
    sitio: 'https://aparuc.cl/',
    descripcion: 'Sitio corporativo de asesoría marítima. Organiza los servicios y cursos para que cada visitante pueda encontrar la información y solicitar orientación.',
  },
];

const preguntas = [
  {
    titulo: '¿Qué necesito preparar para comenzar?',
    respuesta: 'Una descripción de tu negocio, los servicios o productos que quieres mostrar y tus datos de contacto. Si ya tienes logo, fotos o textos, compártelos en la primera conversación. Ahí definimos qué falta.',
  },
  {
    titulo: '¿Cómo reviso el sitio y pido cambios?',
    respuesta: 'Te mostramos una versión de revisión antes de publicar para que puedas recorrerla y comentar sobre textos, imágenes, secciones o funciones. Aplicamos los ajustes acordados y revisamos contigo el resultado.',
  },
  {
    titulo: '¿Cuánto demora el proyecto?',
    respuesta: 'Depende de la cantidad de páginas, el material que ya tengas y las funciones que quieras incluir. Acordamos un plazo estimado al definir el alcance.',
  },
  {
    titulo: '¿Qué pasa después de publicar?',
    respuesta: 'Revisamos que el sitio esté disponible y que funcionen sus enlaces principales. Si necesitas actualizar contenido o incorporar mejoras después, podemos conversar sobre el alcance de esos cambios.',
  },
];

export function Informatica() {
  const [ejemploActivo, setEjemploActivo] = useState(0);

  return (
    <>
      <header className="informatica-header">
        <div className="nav-shell informatica-navegacion">
          <a className="logo informatica-marca" href="#inicio">
            <img src="./aparuc-informatica-logo.webp" alt="ApaRuc Informática" width={660} height={220} />
          </a>
          <a className="informatica-volver" href="./"><ArrowLeft size={16} aria-hidden="true" /> Volver a APARUC</a>
        </div>
      </header>
      <main id="inicio" className="informatica">
        <section className="section informatica-portada">
          <div className="container informatica-grid informatica-portada-grid">
            <div>
              <h1>Creación de páginas web</h1>
              <p>Diseñamos sitios para que tus clientes encuentren tus servicios, conozcan tus productos y puedan contactarte desde el celular o el computador.</p>
              <div className="informatica-acciones">
                <a className="button" href="#contacto">Conversemos sobre tu web <ArrowUpRight size={18} aria-hidden="true" /></a>
                <a className="button button-outline" href="#portafolio">Ver proyectos <ArrowUpRight size={18} aria-hidden="true" /></a>
              </div>
            </div>
            <img className="informatica-foto informatica-foto-portada" src="./informatica-desarrollo.webp" width={1240} height={860} alt="Computador portátil y monitor con ejemplos de sitios web" fetchPriority="high" />
          </div>
        </section>

        <section className="section informatica-nosotros" aria-labelledby="nosotros-titulo">
          <div className="container informatica-grid">
            <div>
              <h2 id="nosotros-titulo">Quiénes somos</h2>
              <p>Somos el área de APARUC dedicada al diseño y desarrollo de páginas web. Trabajamos con negocios y organizaciones que necesitan una presencia en internet acorde a su identidad y a la forma en que atienden a sus clientes.</p>
              <p>Definimos contigo qué debe comunicar el sitio, qué información necesita el visitante y qué acción debería poder realizar.</p>
              <a className="text-link" href="#forma-de-trabajo">Conoce cómo trabajamos <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
            <img className="informatica-foto" src="./informatica-planificacion.webp" width={900} height={620} alt="Computador portátil con un panel de información sobre un escritorio" loading="lazy" decoding="async" />
          </div>
        </section>

        <section className="section informatica-capacidades" aria-labelledby="capacidades-titulo">
          <div className="container">
            <h2 id="capacidades-titulo">Qué puede hacer tu sitio web</h2>
            <ul className="informatica-capacidades-lista">
              {capacidades.map(({ icono: Icono, titulo, texto }) => (
                <li key={titulo}>
                  <Icono size={24} aria-hidden="true" />
                  <h3>{titulo}</h3>
                  <p>{texto}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="ejemplos-web" className="section informatica-esquema" aria-labelledby="esquema-titulo">
          <div className="container informatica-grid">
            <div>
              <h2 id="esquema-titulo">Así se arma una página web</h2>
              <p>Elige un ejemplo para ver cómo cambia la estructura según el objetivo del sitio. Podemos adaptar los textos, imágenes, colores, tipografías y el orden de los bloques.</p>
              <div className="informatica-ejemplos" role="group" aria-label="Ejemplos de sitios web">
                {ejemplos.map(({ nombre }, indice) => (
                  <button key={nombre} type="button" aria-pressed={ejemploActivo === indice} onClick={() => setEjemploActivo(indice)}>
                    {nombre}
                  </button>
                ))}
              </div>
            </div>
            <ol className="informatica-maqueta" aria-label="Secciones de una página web base" aria-live="polite">
              {partes.map(({ nombre, detalle, clase }, indice) => (
                <li key={clase} className={`informatica-bloque informatica-bloque-${clase}`}>
                  <strong>{nombre}</strong>
                  <span className="informatica-ejemplo-bloque">{ejemplos[ejemploActivo].bloques[indice]}</span>
                  <span>{detalle}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="portafolio" className="section informatica-portafolio" aria-labelledby="portafolio-titulo">
          <div className="container">
            <h2 id="portafolio-titulo">Proyectos web</h2>
            <div className="informatica-grid">
              {proyectos.map(({ nombre, sitio, descripcion }) => (
                <article className="informatica-proyecto" key={nombre}>
                  <div className="informatica-capturas">
                    <div className="informatica-captura informatica-captura-escritorio">
                      <Monitor size={24} aria-hidden="true" />
                      <span>Captura de escritorio pendiente</span>
                    </div>
                    <div className="informatica-captura informatica-captura-movil">
                      <Smartphone size={20} aria-hidden="true" />
                      <span>Captura móvil pendiente</span>
                    </div>
                  </div>
                  <h3>{nombre}</h3>
                  <p>{descripcion}</p>
                  <a className="text-link" href={sitio} target="_blank" rel="noopener noreferrer">
                    Visitar {nombre} <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="forma-de-trabajo" className="section informatica-trabajo" aria-labelledby="trabajo-titulo">
          <div className="container">
            <h2 id="trabajo-titulo">Cómo trabajamos</h2>
            <ol className="informatica-proceso">
              <li><h3>Definimos el proyecto</h3><p>Conversamos sobre tus objetivos, las secciones que necesitas y el material que tienes disponible.</p></li>
              <li><h3>Diseñamos y desarrollamos</h3><p>Preparamos una propuesta y construimos la página para celulares y computadores.</p></li>
              <li><h3>Revisamos y publicamos</h3><p>Revisamos la página contigo, aplicamos los ajustes acordados y coordinamos la publicación.</p></li>
            </ol>
            <p className="informatica-plazos"><strong>¿Cuánto demora?</strong> Los plazos varían según la cantidad de páginas, el contenido disponible y la complejidad de las funciones. Acordamos un estimado al definir el alcance.</p>
          </div>
        </section>

        <section className="section informatica-preguntas" aria-labelledby="preguntas-titulo">
          <div className="container informatica-grid">
            <h2 id="preguntas-titulo">Preguntas frecuentes</h2>
            <div className="informatica-respuestas">
              {preguntas.map(({ titulo, respuesta }) => (
                <details key={titulo}>
                  <summary>{titulo}</summary>
                  <p>{respuesta}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className="section informatica-contacto" aria-labelledby="contacto-titulo">
          <div className="container informatica-grid">
            <div>
              <h2 id="contacto-titulo">Contacto</h2>
              <p>Cuéntanos qué hace tu negocio y qué te gustaría que las personas pudieran hacer al visitar tu web.</p>
            </div>
            <div className="informatica-canales">
              <a className="button" href={`https://wa.me/${whatsapp}?text=${consulta}`} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={18} aria-hidden="true" /> Consultar por WhatsApp
              </a>
              <a href={telHref}><Phone size={18} aria-hidden="true" />{` ${telefonoVisible}`}</a>
              <a href={`mailto:${correo}`}><Mail size={18} aria-hidden="true" /> {correo}</a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
