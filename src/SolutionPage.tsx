import { useState } from 'react';
import { ArrowUpRight, Phone, Mail } from 'lucide-react';
import { PageHero } from './components';
import { services } from './data';
import { solutionContent, serviceRegulations } from './solutionContent';
import { contacto } from './contacto';
import { servicePath } from './routes';

/** Página de una especialidad (itemIndex = -1) o de un servicio puntual dentro de ella. */
export function SolutionPage({ index, itemIndex }: { index: number; itemIndex: number }) {
  const solution = solutionContent[index];
  const service = services[index];
  const individual = itemIndex >= 0;
  const title = individual ? service.items[itemIndex].replace(/\.$/, '') : service.title;
  const regulations = individual ? serviceRegulations[index][itemIndex].map(i => solution.regulations[i]) : solution.regulations;
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const contactText = `Hola ApaRuc, ${name.trim() ? `soy ${name.trim()}. ` : ''}Me interesa ${title}. ${message.trim()}`.trim();
  return <>
    <PageHero
      eyebrow={`SOLUCIÓN ${String(index + 1).padStart(2, '0')} / 06`}
      title={title}
      description={individual ? solution.details[itemIndex] : solution.description}
      back={individual ? [servicePath(index), service.title] : ['/servicios/', 'Todos los servicios']}
      icon={<service.icon size={38} strokeWidth={1.4} />}
      actions={<a className="button" href="#contacto">{individual ? 'Consultar este servicio' : 'Consultar por esta solución'}<ArrowUpRight size={18} /></a>}
    />
    {!individual && <section className="section">
      <div className="container">
        <h2>Servicios para tu operación</h2>
        <div className="solution-service-grid">
          {service.items.map((item, i) => <article className="solution-service" key={item}>
            <h3><a href={servicePath(index, item)}>{item.replace(/\.$/, '')}<ArrowUpRight size={18}/></a></h3>
            <p>{solution.details[i]}</p>
            <a className="text-link" href={servicePath(index, item)}>Ver información del servicio<ArrowUpRight size={16}/></a>
            <a className="text-link" href={`${servicePath(index, item)}#contacto`}>Consultar este servicio<ArrowUpRight size={16} /></a>
          </article>)}
        </div>
      </div>
    </section>}
    <section className="section solution-regulations" aria-labelledby="respaldo-titulo">
      <div className="container">
        <p className="eyebrow"><span />SEGURIDAD Y CUMPLIMIENTO</p>
        <h2 id="respaldo-titulo">Respaldo normativo</h2>
        <div className="solution-service-grid">
          {regulations.map(([title, text]) => <article className="regulation" key={title}><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </div>
    </section>
    <section id="contacto" className="section solution-contact">
      <div className="container solution-contact-grid">
        <div>
          <p className="eyebrow"><span />CONVERSEMOS SOBRE TU OPERACIÓN</p>
          <h2>Consulta a ApaRuc</h2>
          <p>Cuéntanos qué necesitas para coordinar la asesoría de tu operación marítima.</p>
          <div className="contact-links">
            <a href={contacto.telHref}><Phone size={22}/><span><small>LLÁMANOS</small>{contacto.telefonoVisible}</span></a>
            <a href={`mailto:${contacto.correo}?subject=${encodeURIComponent(`Consulta: ${title}`)}&body=${encodeURIComponent(contactText)}`}><Mail size={22}/><span><small>ESCRÍBENOS</small>{contacto.correo}</span></a>
          </div>
          <p>Puerto Aysén · Patagonia Chilena</p>
        </div>
        <form className="solution-form" onSubmit={event => {
          event.preventDefault();
          window.open(`https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(contactText)}`, '_blank', 'noopener,noreferrer');
        }}>
          <label htmlFor="servicio-consultado">Servicio de interés</label>
          <input id="servicio-consultado" name="servicio" value={title} readOnly />
          <label htmlFor="consulta-nombre">Tu nombre</label>
          <input id="consulta-nombre" autoComplete="name" value={name} onChange={e => setName(e.target.value)} maxLength={120}/>
          <label htmlFor="consulta-mensaje">¿Qué necesita tu operación?</label>
          <textarea id="consulta-mensaje" rows={4} value={message} onChange={e => setMessage(e.target.value)} maxLength={3000}/>
          <button className="button" type="submit">Continuar por WhatsApp<ArrowUpRight size={18}/></button>
          <p className="contact-channel-note">Tu consulta se abrirá en WhatsApp para que puedas enviarla.</p>
        </form>
      </div>
    </section>
    <nav className="container solution-navigation" aria-label="Otras soluciones marítimas">
      <h2>Otras soluciones marítimas</h2>
      {solutionContent.map((s, i) => i !== index && <a className="text-link" href={servicePath(i)} key={s.slug}>{services[i].title}<ArrowUpRight size={16}/></a>)}
    </nav>
  </>;
}
