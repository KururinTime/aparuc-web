import { useEffect, useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Instagram, Menu, X } from 'lucide-react';
import { contacto } from './contacto';
import { sections } from './routes';

export function Reveal({children,className=''}:{children:ReactNode;className?:string}) {const reduced=useReducedMotion();return <motion.div className={className} initial={reduced?false:{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.55}}>{children}</motion.div>}

export function Logo(){return <a href="/" className="logo" aria-label="APARUC, ir al inicio"><img src="/aparuc-logo-maritimo.webp" alt="ApaRuc — Asesoría y capacitación ámbito marítimo" width={660} height={220}/></a>}

/** Marca como activa la sección actual (también en las páginas de cada servicio). */
const isCurrent = (current: string, path: string) => path === '/' ? current === '/' : current.startsWith(path);

export function Header({current,contactHref='/contacto/'}:{current:string;contactHref?:string}){
  const[open,setOpen]=useState(false);const[scrolled,setScrolled]=useState(false);
  useEffect(()=>{const listener=()=>setScrolled(window.scrollY>30);listener();window.addEventListener('scroll',listener,{passive:true});return()=>window.removeEventListener('scroll',listener)},[]);
  useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[]);
  const links=(mobile:boolean)=>sections.map(s=><a key={s.path} href={s.path} aria-current={isCurrent(current,s.path)?'page':undefined} onClick={mobile?()=>setOpen(false):undefined}>{s.nav}{mobile&&<ArrowUpRight size={16}/>}</a>);
  return <header className={`header ${scrolled?'scrolled':''}`}><div className="nav-shell"><Logo/><nav aria-label="Navegación principal" className="desktop-nav">{links(false)}</nav><a className="button nav-cta" href={contactHref}>Solicitar asesoría<ArrowUpRight size={16}/></a><button className="menu-toggle" aria-expanded={open} aria-controls="mobile-menu" aria-label={open?'Cerrar menú':'Abrir menú'} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>{open&&<nav id="mobile-menu" className="mobile-nav" aria-label="Navegación móvil">{links(true)}</nav>}</header>}

export function SectionTitle({eyebrow,title,description}:{eyebrow:string;title:string;description?:string}){return <Reveal className="section-heading"><p className="eyebrow"><span/>{eyebrow}</p><h2>{title}</h2>{description&&<p className="section-description">{description}</p>}</Reveal>}

/** Encabezado de cada página interior: enlace para volver, frase superior, título (h1) y bajada. */
export function PageHero({eyebrow,title,description,back=['/','Inicio'],icon,actions}:{eyebrow:string;title:string;description?:string;back?:[string,string];icon?:ReactNode;actions?:ReactNode}){
  return <section className="solution-hero"><div className="container"><a className="text-link" href={back[0]}><ArrowLeft size={18}/>{back[1]}</a><p className="eyebrow"><span/>{eyebrow}</p>{icon}<h1>{title}</h1>{description&&<p>{description}</p>}{actions}</div></section>}

/** Banda final de las páginas interiores para invitar a contactar. */
export function ContactBand({text='Cuéntanos qué necesita tu operación y coordinemos una asesoría.'}:{text?:string}){
  return <section className="page-cta"><div className="container page-cta-inner"><div><p className="eyebrow light"><span/>EL PRIMER PASO ES CONVERSAR</p><h2>¿Conversamos sobre tu operación?</h2><p>{text}</p></div><div className="page-cta-buttons"><a className="button" href={`https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent('Hola, me gustaría solicitar información')}`} target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp<ArrowUpRight size={18}/></a><a className="button button-outline" href="/contacto/">Ver contacto<ArrowUpRight size={18}/></a></div></div></section>}

export function Footer(){return <footer><div className="container"><div className="footer-top"><div><Logo/><p>Formando talento,<br/>fortaleciendo la seguridad marítima.</p></div><div className="footer-links"><span>EXPLORA</span>{sections.filter(s=>s.path!=='/').map(s=><a key={s.path} href={s.path}>{s.nav}</a>)}</div><div className="footer-contact"><span>ESTAMOS PARA ACOMPAÑARTE</span><a href={`mailto:${contacto.correo}`}>{contacto.correo}<ArrowUpRight size={16}/></a><a href={`https://wa.me/${contacto.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label={`Contactar por WhatsApp al ${contacto.telefonoVisible}`}>{contacto.telefonoVisible}</a><a href={contacto.instagramUrl} target="_blank" rel="noopener noreferrer"><Instagram size={17}/>{'@' + contacto.instagram}</a><p>Puerto Aysén · Patagonia chilena</p></div></div><div className="footer-bottom"><p>© {new Date().getFullYear()} APARUC. Todos los derechos reservados.</p><span>ASESORÍA · INSPECCIONES · CAPACITACIÓN</span><a href="#contenido" aria-label="Volver arriba">VOLVER ARRIBA ↑</a></div><p className="photo-credit">Ilustraciones de fiordos referenciales. No representan operaciones propias de APARUC.</p></div></footer>}
