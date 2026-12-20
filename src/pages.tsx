import { useRef, useState, type KeyboardEvent } from 'react';
import { ArrowRight, ArrowUpRight, MapPin, ChevronDown, Check, Award, Target, HeartHandshake, Anchor, Phone, Mail, Instagram, ShieldCheck, Compass, GraduationCap, Layers } from 'lucide-react';
import { equipo } from './equipo';
import { ContactBand, PageHero, Reveal, SectionTitle } from './components';
import { solutionContent } from './solutionContent';
import { services, sectors, credentials, expertise } from './data';
import { contacto } from './contacto';
import { SITE, servicePath } from './routes';

const pillars=[{icon:Award,title:'Experiencia',text:'Más de 30 años de trayectoria en el ámbito marítimo.'},{icon:Target,title:'Soluciones a medida',text:'Servicios adaptados a las necesidades de cada operación.'},{icon:HeartHandshake,title:'Compromiso',text:'Acompañamiento responsable, cercano y permanente.'},{icon:Anchor,title:'Cobertura',text:'Atención a puertos, terminales, plantas, naves y embarcaciones, centros de cultivo y artefactos navales.'}];
const advantages=[{icon:Layers,title:'Soluciones integrales',text:'Un solo proveedor para diversas necesidades de cumplimiento marítimo.'},{icon:MapPin,title:'Presencia en la Patagonia',text:'Base en Puerto Aysén, cerca de las operaciones salmoneras.'},{icon:ShieldCheck,title:'Respaldo normativo',text:'Experiencia y habilitación ante la Autoridad Marítima, respaldadas por la Organización Marítima Internacional.'},{icon:GraduationCap,title:'Capacitación especializada',text:'Personal con formación y certificaciones OMI.'}];

/** Resumen de cada sección en la portada, con enlace a su página. */
const summaries=[
  {path:'/nosotros/',title:'Nosotros',text:'Más de 30 años acompañando a la industria acuícola y marítima con una mirada práctica y cercana.',img:'/maniobra-maritima.webp',w:1280,h:720,alt:'Personal con equipos de protección durante una maniobra de izaje entre embarcaciones'},
  {path:'/servicios/',title:'Servicios',text:'Inspecciones, auditorías, seguridad de navegación, emergencias, mercancías peligrosas, capacitación y asesoría normativa.',img:'/seguridad-navegacion.webp',w:900,h:506,alt:'Personal junto a una embarcación menor durante una maniobra en el agua'},
  {path:'/cursos/',title:'Cursos',text:'Capacitaciones para el personal de la industria marítima, portuaria y acuícola.',img:'/capacitacion-maritima.webp',w:900,h:506,alt:'Instructor de APARUC impartiendo una capacitación marítima a un grupo de participantes'},
  {path:'/certificaciones/',title:'Certificaciones',text:'Formación, habilitaciones y resolución DIRECTEMAR que respaldan nuestro trabajo.',img:'/experiencia-respaldada.webp',w:800,h:1061,alt:'Integrante de APARUC frente a una cámara hiperbárica'},
  {path:'/equipo/',title:'Equipo',text:'Personal capacitado con trayectoria en la Armada de Chile, la medicina hiperbárica y las urgencias.',img:'/equipo-aparuc.webp',w:900,h:562,alt:'José Miguel Apablaza, Manuel Saavedra y Gabriela Díaz con ropa institucional de APARUC'},
  {path:'/sectores/',title:'Sectores',text:'Centros de cultivo, naves, instalaciones portuarias, mercancías peligrosas y navegación en fiordos y canales.',img:'/centros-de-cultivo.webp',w:900,h:496,alt:'Vista aérea de un centro de cultivo con balsas jaula y embarcaciones en un fiordo'},
  {path:'/contacto/',title:'Contacto',text:'Llámanos, escríbenos o conversemos por WhatsApp desde Puerto Aysén.',img:'/naves-y-embarcaciones.webp',w:900,h:900,alt:'Nave de pasajeros y embarcaciones atracadas en un puerto patagónico bajo un arcoíris'},
];

export function HomePage(){return <>
<section id="inicio" className="hero"><div className="hero-landscape" role="img" aria-label="Fotografía de un puerto con embarcaciones, montañas y un arcoíris"/><div className="hero-shade"/><div className="container hero-content"><Reveal><p className="eyebrow light"><span/>APARUC · EXPERIENCIA QUE MARCA EL RUMBO</p><h1>Consultoría marítima<br/>y <em>capacitación.</em></h1><p className="hero-description">Acompañamos a empresas de la industria acuícola y marítima en cumplimiento normativo, gestión operacional, seguridad y respuesta ante contingencias. Integramos asesoría técnica, inspecciones, auditorías y capacitación especializada para fortalecer cada operación.</p><div className="hero-buttons"><a className="button" href="/servicios/">Conoce nuestros servicios<ArrowUpRight size={18}/></a><a className="button button-outline" href="/contacto/">Solicitar asesoría<ArrowRight size={17}/></a><a className="button button-outline" href="/informatica.html" target="_blank" rel="noopener noreferrer" aria-label="APARUC Informática (abre en otra pestaña)">APARUC Informática<ArrowRight size={17}/></a></div><p className="hero-slogan">Más de 30 años de experiencia marítima. Cobertura en la Región de Aysén.</p></Reveal><div className="hero-location"><MapPin size={16}/><span>PUERTO AYSÉN<br/>PUERTO CHACABUCO<br/><b>PATAGONIA CHILENA</b></span></div></div><div className="hero-bottom container"><div className="hero-stat"><strong>30<span>+</span></strong><span>Años de experiencia<br/>en el mundo marítimo</span></div><div className="hero-stat"><strong>22</strong><span>Servicios especializados</span></div><div className="hero-stat location-stat"><Compass size={35} strokeWidth={1.2}/><span><b>Puerto Aysén</b><br/>Nuestra base operativa</span></div><a href="#explora" className="scroll-link" aria-label="Descubrir APARUC">DESCUBRE APARUC<ChevronDown size={20}/></a></div></section>
<section id="explora" className="section home-summary"><div className="container"><SectionTitle eyebrow="CONOCE APARUC" title="Todo lo que necesita tu operación marítima" description="Elige una sección para conocer en detalle cómo trabajamos."/><div className="summary-grid">{summaries.map((s,i)=><Reveal key={s.path} className="summary-card"><a href={s.path}><img src={s.img} alt={s.alt} width={s.w} height={s.h} loading="lazy"/><span className="summary-index">0{i+1}</span><h3>{s.title}</h3><p>{s.text}</p><span className="summary-more">Ver más<ArrowUpRight size={16}/></span></a></Reveal>)}</div></div></section>
<section className="why section"><div className="why-background"/><div className="container why-layout"><div><SectionTitle eyebrow="CONFIANZA QUE ACOMPAÑA" title="Tu aliado estratégico en seguridad marítima" description="Desde la Patagonia, trabajamos contigo para que cada operación avance con mayor preparación y seguridad."/><a className="button" href="/contacto/">Hablemos de tu próximo desafío<ArrowUpRight size={18}/></a></div><div className="advantage-grid">{advantages.map(a=><Reveal className="advantage" key={a.title}><a.icon size={25} strokeWidth={1.4}/><h3>{a.title}</h3><p>{a.text}</p></Reveal>)}</div></div></section>
</>}

export function NosotrosPage(){return <>
<PageHero eyebrow="NUESTRO RUMBO" title="Comprometidos con la seguridad y el desarrollo marítimo" description="Más de 30 años de experiencia marítima al servicio de la industria acuícola, desde Puerto Aysén."/>
<section className="section about"><div className="container"><div className="about-grid"><Reveal className="about-visual"><div className="about-photo" role="img" aria-label="Personal con equipos de protección durante una maniobra de izaje entre embarcaciones"/><div className="image-caption"><Anchor size={19}/><span>Conocimiento del mar.<br/><b>Compromiso con tu operación.</b></span></div><div className="experience-tag"><strong>+30</strong><span>AÑOS DE EXPERIENCIA<br/>MARÍTIMA</span></div></Reveal><div><Reveal><p>En APARUC conectamos la experiencia marítima con las necesidades de la industria acuícola. Asesoramos y capacitamos a empresas salmoneras y proveedores marítimos para fortalecer el cumplimiento normativo, la seguridad de navegación y la formación de sus trabajadores.</p><p>Conocemos las exigencias del transporte marítimo, las embarcaciones prestadoras de servicios, los centros de cultivo, los artefactos navales, el retiro de mortalidad, el transporte de MERPEL, las aguas negras y todo lo relacionado con el ámbito marítimo. Por eso, acompañamos cada operación con una mirada práctica y cercana.</p><a className="text-link" href="/equipo/">Conoce a nuestro equipo<ArrowUpRight size={18}/></a><br/><a className="text-link" href="/contacto/">Conversemos sobre tu operación<ArrowUpRight size={18}/></a></Reveal></div></div><div className="pillars">{pillars.map(p=><Reveal key={p.title} className="pillar">{p.icon===Award&&<img className="experience-portrait" src="/experiencia-personal.webp" alt="Integrante de APARUC" width={600} height={714} loading="lazy"/>}{p.icon===Target&&<img className="experience-portrait" src="/soluciones-a-medida.webp" alt="Maniobra de izaje de una embarcación con grúa" width={600} height={1067} loading="lazy"/>}{p.icon===HeartHandshake&&<img className="experience-portrait" src="/compromiso.webp" alt="Personal con equipos de protección revisando la sujeción de un contenedor a bordo" width={800} height={600} loading="lazy"/>}{p.icon===Anchor&&<img className="experience-portrait" src="/cobertura.webp" alt="Cubierta de una embarcación con cilindros de gas, carga y una grúa" width={800} height={600} loading="lazy"/>}<p.icon size={27} strokeWidth={1.4}/><h3>{p.title}</h3><p>{p.text}</p></Reveal>)}</div></div></section>
<ContactBand/>
</>}

const servicePhotos:Record<string,[string,string,number,number]>={
  'mercancias-peligrosas-medioambiente':['/inspecciones-auditorias-maritimas.webp','Contenedor cisterna sobre un remolque en una instalación portuaria',900,506],
  'seguridad-navegacion':['/seguridad-navegacion.webp','Personal junto a una embarcación menor durante una maniobra en el agua',900,506],
  'emergencias-contingencias':['/emergencias-contingencias.webp','Trabajador con equipo de protección durante el izaje de una estructura dañada en un muelle',900,675],
  'inspecciones-auditorias-maritimas':['/auditoria-maritima.webp','Integrante de APARUC supervisando una operación con camión cisterna a bordo de una embarcación',900,675],
  'capacitacion-maritima':['/capacitacion-maritima.webp','Instructor de APARUC impartiendo una capacitación marítima a un grupo de participantes',900,506],
  'asesoria-normativa-concesiones':['/asesoria-normativa.webp','Vista aérea de instalaciones costeras, embarcaciones y un centro de cultivo',900,560],
};

export function ServiciosPage(){return <>
<PageHero eyebrow="EXPERIENCIA A TU SERVICIO" title="Soluciones marítimas integrales" description="Servicios especializados para fortalecer la seguridad, el cumplimiento normativo y la continuidad de las operaciones."/>
<section className="section services"><div className="container"><div className="service-grid">{services.map((s,i)=>{const photo=servicePhotos[solutionContent[i].slug];return <Reveal className="service-card" key={s.title}><div className="service-top"><s.icon size={29} strokeWidth={1.4}/><span>0{i+1}</span></div>{photo&&<img className="service-photo" src={photo[0]} alt={photo[1]} width={photo[2]} height={photo[3]} loading="lazy"/>}<h2 className="service-card-title">{s.title}</h2><p>{solutionContent[i].description}</p><a className="text-link solution-entry" href={servicePath(i)}>Explorar servicios<ArrowUpRight size={18}/></a><details><summary>Ver prestaciones<ChevronDown size={18}/></summary><ul>{s.items.map(item=><li key={item}><a href={servicePath(i,item)}>{item}<ArrowUpRight size={14}/></a></li>)}</ul><a className="text-link" href={`${servicePath(i)}#contacto`}>Consultar por este servicio<ArrowUpRight size={16}/></a></details></Reveal>})}</div><p className="services-note"><ShieldCheck size={18}/>Asesoría técnica y acompañamiento para las exigencias de la Autoridad Marítima.</p></div></section>
<ContactBand/>
</>}

const capacitacion=solutionContent.findIndex(s=>s.slug==='capacitacion-maritima');

export function CursosPage(){return <>
<PageHero eyebrow="CAPACITACIÓN" title="Más preparación, mayor capacidad de respuesta" description="Capacitaciones que realiza nuestra empresa para el personal de la industria marítima, portuaria y acuícola."/>
<section className="section credentials"><div className="container"><div className="expertise expertise-page"><div className="expertise-layout"><div className="expertise-tags">{expertise.map(e=><span key={e}>{e}</span>)}<p className="expertise-more">Y muchos más</p></div><img className="expertise-photo" src="/equipo-aparuc-preparacion-2026-11.webp" alt="Integrante del equipo APARUC con polera institucional" width={700} height={932} loading="lazy"/></div>{capacitacion>=0&&<a className="text-link" href={servicePath(capacitacion)}>Ver el servicio de capacitación marítima<ArrowUpRight size={18}/></a>}</div></div></section>
<ContactBand text="Cuéntanos qué capacitación necesita tu equipo y coordinemos fechas y lugar."/>
</>}

export function CertificacionesPage(){return <>
<PageHero eyebrow="RESPALDO Y CONOCIMIENTO" title="Experiencia respaldada por formación y habilitaciones" description="Preparación técnica para enfrentar los desafíos de una industria exigente."/>
<section className="section credentials"><div className="container"><div className="credential-grid"><div><Reveal className="resolution resolution-first"><ShieldCheck size={33}/><div><span>RESOLUCIÓN DIRECTEMAR</span><h2 className="resolution-title">D.G.T.M. y M.M. Ord.<br/>N.º 12.600/01/288</h2></div></Reveal><Reveal><img className="credential-photo" src="/experiencia-respaldada.webp" alt="Integrante de APARUC frente a una cámara hiperbárica" width={800} height={1061} loading="lazy"/></Reveal></div><Reveal><div className="credential-list">{credentials.map(c=><div key={c}><span className="check-icon"><Check size={16}/></span><p>{c}</p></div>)}</div></Reveal></div></div></section>
<ContactBand/>
</>}

/** Pestañas del personal (patrón WAI-ARIA "tabs"): flechas, Inicio y Fin cambian de persona. */
function EquipoTabs(){
  const[active,setActive]=useState(0);
  const tabs=useRef<(HTMLButtonElement|null)[]>([]);
  const select=(i:number)=>{const next=(i+equipo.length)%equipo.length;setActive(next);tabs.current[next]?.focus()};
  const onKey=(e:KeyboardEvent<HTMLDivElement>)=>{
    const moves:Record<string,number>={ArrowRight:active+1,ArrowDown:active+1,ArrowLeft:active-1,ArrowUp:active-1,Home:0,End:equipo.length-1};
    if(e.key in moves){e.preventDefault();select(moves[e.key])}
  };
  return <div className="team">
    <div className="team-tabs" role="tablist" aria-label="Personal capacitado" onKeyDown={onKey}>
      {equipo.map((p,i)=><button key={p.id} ref={el=>{tabs.current[i]=el}} id={`tab-${p.id}`} role="tab" type="button" aria-selected={active===i} aria-controls={`panel-${p.id}`} tabIndex={active===i?0:-1} onClick={()=>setActive(i)}>{p.foto?<img className="team-initials" src={p.foto.mini} alt="" width={44} height={44}/>:<span className="team-initials" aria-hidden="true">{p.iniciales}</span>}<strong>{p.nombre}</strong></button>)}
    </div>
    {equipo.map((p,i)=><div key={p.id} id={`panel-${p.id}`} className="team-panel" role="tabpanel" aria-labelledby={`tab-${p.id}`} tabIndex={0} hidden={active!==i}>
      <div className={p.foto?'team-head team-head-photo':'team-head'}>
        {p.foto?<img className="team-photo" src={p.foto.src} alt={p.foto.alt} width={p.foto.width} height={p.foto.height}/>:<span className="team-initials team-initials-large" aria-hidden="true">{p.iniciales}</span>}
        <div><h2>{p.nombre}</h2></div>
      </div>
      {p.resumen.map(t=><p key={t}>{t}</p>)}
      <h3>Áreas de especialidad</h3>
      <ul className="team-areas">{p.areas.map(a=><li key={a}><Check size={14}/>{a}</li>)}</ul>
      <h3>Formación y certificaciones</h3>
      <ul className="team-formacion">{p.formacion.map(f=><li key={f}>{f}</li>)}</ul>
    </div>)}
  </div>;
}

/** Datos estructurados (schema.org) para que Google relacione a cada integrante con APARUC. */
const equipoJsonLd=JSON.stringify({'@context':'https://schema.org','@graph':equipo.map(p=>({'@type':'Person',name:p.nombre,url:`${SITE}/equipo/`,...(p.foto?{image:SITE+p.foto.src}:{}),knowsAbout:p.areas,worksFor:{'@type':'Organization',name:'APARUC',url:SITE}}))}).replace(/</g,'\\u003c');

export function EquipoPage(){return <>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:equipoJsonLd}}/>
<PageHero eyebrow="NUESTRO EQUIPO" title="Personal capacitado" description="Profesionales con trayectoria en la Armada de Chile, la medicina hiperbárica y la atención de urgencias, al servicio de cada operación."/>
<section className="section credentials"><div className="container"><EquipoTabs/></div></section>
<ContactBand text="Cuéntanos qué necesita tu operación y te ponemos en contacto con el especialista adecuado."/>
</>}

export function SectoresPage(){return <>
<PageHero eyebrow="DONDE TU OPERACIÓN NOS NECESITA" title="Presentes en cada etapa de la operación marítima" description="Acompañamos operaciones en el mar, en puerto y en tierra en toda la Región de Aysén."/>
<section className="section sectors"><div className="container"><div className="sector-grid">{sectors.map((s,i)=><Reveal className="sector-card" key={s.title}><div><s.icon size={26} strokeWidth={1.4}/><span>0{i+1}</span></div><h2 className="sector-title">{s.title}</h2>{i===0&&<img className="sector-photo" src="/centros-de-cultivo.webp" alt="Vista aérea de un centro de cultivo con balsas jaula y embarcaciones en un fiordo" width={900} height={496} loading="lazy"/>}{i===1&&<img className="sector-photo" src="/naves-y-embarcaciones.webp" alt="Nave de pasajeros y embarcaciones atracadas en un puerto patagónico bajo un arcoíris" width={900} height={900} loading="lazy"/>}{i===2&&<img className="sector-photo" src="/transporte-materiales-centros-cultivos.webp" alt="Personal de APARUC junto a una embarcación con redes, cabos y materiales para centros de cultivo" width={900} height={1200} loading="lazy"/>}{i===3&&<img className="sector-photo" src="/operaciones-mercancias-peligrosas.webp" alt="Contenedor de carga con señalización de mercancías peligrosas de clase 9" width={900} height={1200} loading="lazy"/>}{i===4&&<img className="sector-photo" src="/instalaciones-portuarias.webp" alt="Vista aérea de instalaciones portuarias con muelles y embarcaciones junto a una localidad entre montañas" width={900} height={502} loading="lazy"/>}{i===5&&<img className="sector-photo" src="/navegacion-fiordos-canales.webp" alt="Embarcaciones navegando por un fiordo entre islas boscosas y montañas nevadas" width={900} height={506} loading="lazy"/>}<p>{s.text}</p></Reveal>)}</div></div></section>
<ContactBand/>
</>}

export function ContactoPage(){return <>
<PageHero eyebrow="EL PRIMER PASO ES CONVERSAR" title="Conversemos sobre tu operación marítima" description="Contáctanos para coordinar una visita técnica y evaluar las necesidades de tu centro de cultivo, planta, terminal o embarcación."/>
<section className="section contact"><div className="container contact-grid"><div><div className="contact-links"><a href={contacto.telHref} aria-label={`Llamar al ${contacto.telefonoVisible}`}><Phone/><span><small>LLÁMANOS</small>{contacto.telefonoVisible}</span><ArrowUpRight size={18}/></a><a href={`mailto:${contacto.correo}`}><Mail/><span><small>ESCRÍBENOS</small>{contacto.correo}</span><ArrowUpRight size={18}/></a><a href={contacto.instagramUrl} target="_blank" rel="noopener noreferrer"><Instagram/><span><small>SÍGUENOS EN INSTAGRAM</small>{'@' + contacto.instagram}</span><ArrowUpRight size={18}/></a></div><a className="button" href={`https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent("Hola, me gustaría solicitar información")}`} target="_blank" rel="noopener noreferrer" style={{marginTop:24}}>Comunícate por WhatsApp<ArrowUpRight size={18}/></a><div className="contact-location"><MapPin size={23}/><div><strong>Puerto Aysén</strong><p>Patagonia chilena<br/>Cerca del mar. Cerca de tu operación.</p></div></div></div></div></section>
</>}

export function NotFoundPage(){return <>
<PageHero eyebrow="PÁGINA NO ENCONTRADA" title="No encontramos esta página" description="Puede que la dirección haya cambiado. Vuelve al inicio o revisa nuestros servicios."/>
<section className="section"><div className="container"><a className="button" href="/servicios/">Ver servicios<ArrowUpRight size={18}/></a></div></section>
</>}

