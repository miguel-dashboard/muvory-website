import { useEffect, useState, useRef } from 'react';
import Brand from './Brand.jsx';
import SectionGuide, {JourneyNext} from './SectionGuide.jsx';
import Icon from './Icon.jsx';
import {contactHref} from './contact-context.js';
import { services, getService } from './services-data.js';
import ServiceVisual, { StudioPreview } from './ServiceVisual.jsx';
import ServiceExperience from './ServiceExperience.jsx';
import './services.css';
import './services-premium.css';

export function ServiceHeader(){
  const [open,setOpen] = useState(false);
  const menuToggle=useRef(null);
  const contact=contactHref(window.location.pathname);
  return <><header className="sv-header" onKeyDown={event=>{if(event.key==='Escape'&&open){setOpen(false);menuToggle.current?.focus();}}}>
    <div className="sv-shell sv-header-inner">
      <Brand href="/"/>
      <button type="button" ref={menuToggle} className="sv-menu-toggle" aria-expanded={open} aria-controls="sv-main-nav" onClick={()=>setOpen(value=>!value)}><Icon name={open?'close':'menu'} size={21}/><span>Menú</span></button>
      <nav id="sv-main-nav" className={open?'sv-nav sv-nav-open':'sv-nav'} aria-label="Navegación de servicios">
        <a href="/" onClick={()=>setOpen(false)}>Inicio</a>
        <a href="/servicios" onClick={()=>setOpen(false)}>Servicios</a>
        <a href="/sectores" onClick={()=>setOpen(false)}>Sectores</a>
        <a href="/portafolio" onClick={()=>setOpen(false)}>Proyectos</a>
        <a href="/experience" onClick={()=>setOpen(false)}>Experiencia</a>
        <a href="/inteligencia-artificial" onClick={()=>setOpen(false)}>Inteligencia artificial</a>
        <a href="/nosotros" onClick={()=>setOpen(false)}>Nosotros</a>
        <a className="sv-mobile-contact" href={contact} onClick={()=>setOpen(false)}>Hablemos de tu proyecto</a>
      </nav>
      <a className="sv-header-cta" href={contact}>Hablemos <Icon name="arrowUp" size={16}/></a>
    </div>
  </header><SectionGuide/></>;
}
function ServiceCard({service}){
  return <article className="sv-showcase-row">
    <div className="sv-showcase-copy">
      <span className="sv-showcase-index">{service.index} / 05 · {service.eyebrow}</span>
      <h3>{service.name}</h3>
      <p>{service.lead}</p>
      <a href={'/servicios/'+service.slug} className="sv-showcase-action">Descubrir esta solución <Icon name="arrow" size={18}/></a>
    </div>
    <a href={'/servicios/'+service.slug} className="sv-showcase-media" aria-label={'Conocer '+service.name}>
      <ServiceVisual service={service}/>
    </a>
  </article>;
}

function ServicesHome(){
  useEffect(()=>{document.title='Servicios tecnológicos a medida | MUVORY Technologies';},[]);
  return <div className="sv-site">
    <a className="skip-link" href="#sv-content">Saltar al contenido</a>
    <ServiceHeader/>
    <main id="sv-content">
      <section className="sv-hero sv-hero-index">
        <div className="sv-shell sv-index-hero-layout">
          <div className="sv-index-copy"><span className="sv-kicker"><span/>MUVORY / SERVICIOS</span><h1>Sistemas y automatización <em>para trabajar mejor.</em></h1><p>Construimos software a medida, automatizaciones e inteligencia artificial para reducir tareas manuales, organizar información y dar más control a tu operación.</p>
          <div className="sv-hero-actions"><a className="sv-primary" href="#explorar">Explorar servicios <Icon name="arrow" size={18}/></a><a className="sv-secondary" href="/contacto">Cuéntanos tu idea <Icon name="arrowUp" size={17}/></a></div>
          </div>
          <StudioPreview/>
        </div>
        <div className="sv-shell sv-hero-bottom"><span>DISEÑAMOS · DESARROLLAMOS · CONECTAMOS</span><span>01 — 05 / ÁREAS DE ESPECIALIDAD</span></div>
      </section>
      <section className="sv-services-section" id="explorar"><div className="sv-shell">
        <div className="sv-section-heading"><div><span className="sv-kicker">SERVICIOS QUE RESUELVEN</span><h2>La herramienta correcta <em>para cada problema.</em></h2></div><p>Explora qué podemos desarrollar y cómo cada servicio puede aportar valor en tu trabajo diario.</p></div>
        <div className="sv-showcase">{services.map(service=><ServiceCard key={service.slug} service={service}/>)}</div>
        <div className="sv-sectors-invite"><div><span>EXPERIENCIA EN EL MUNDO REAL</span><strong>Tres sectores donde conocemos los problemas desde dentro.</strong><p>Abogados, transporte y minimarkets: experiencia práctica que usamos para diseñar sistemas más útiles y propuestas concretas.</p></div><a href="/sectores">Conocer nuestro enfoque <Icon name="arrow" size={18}/></a></div>
      </div></section>
      <section className="sv-final-cta"><div className="sv-shell"><span className="sv-kicker">PROYECTOS CON IDENTIDAD PROPIA</span><h2>Tu problema merece una solución a medida.</h2><p>Podemos explorar tu idea desde cero. Lo importante es entender el problema antes de elegir una tecnología.</p><a className="sv-primary" href="/contacto">Hablemos de tu desafío <Icon name="arrow" size={17}/></a></div></section>
    </main>
    <ServiceFooter/>
  </div>;
}
function ServiceDetail({service}){
  useEffect(()=>{document.title=service.name+' | MUVORY Technologies';},[service.slug]);
  return <div className={'sv-site sv-service-tone-'+service.slug}>
    <ServiceHeader/>
    <main id="sv-content">
      <section className="sv-hero sv-detail-hero"><div className="sv-shell">
        <a className="sv-back" href="/servicios"><Icon name="arrow" size={17}/> Todos los servicios</a>
        <div className="sv-detail-hero-grid">
          <div><span className="sv-kicker">{service.index} / {service.eyebrow}</span><h1>{service.title}</h1><p>{service.lead}</p><div className="sv-hero-actions"><a href={contactHref("/servicios/"+service.slug)} className="sv-primary">Cuéntanos tu proyecto <Icon name="arrow" size={18}/></a><a href="#laboratorio" className="sv-secondary">Ver ejemplo <Icon name="arrow" size={17}/></a></div></div>
          <div className="sv-detail-art"><ServiceVisual service={service}/></div>
        </div>
      </div></section>
      <section className="sv-detail-context" id="enfoque"><div className="sv-shell sv-context-grid">
        <div><span className="sv-kicker">EL PUNTO DE PARTIDA</span><h2>Entender antes de construir.</h2><p>{service.problem}</p></div>
        <div><span className="sv-kicker">NUESTRO ENFOQUE</span><h2>Una solución con dirección.</h2><p>{service.approach}</p></div><JourneyNext href="#laboratorio" label="Descubre cómo funciona" backHref="#sv-content" backLabel="Volver a la solución"/>
      </div></section>
      <section id="laboratorio" className="sv-lab"><div className="sv-shell">
        <div className="sv-section-heading"><div><span className="sv-kicker">RECORRIDO INTERACTIVO</span><h2>Explora <em>cómo funciona.</em></h2></div><p>Interactúa con una experiencia diseñada para esta especialidad.</p></div>
        <div className="sv-lab-grid"><div className="sv-lab-description"><h3>{service.name}</h3><p>Descubre qué puede aportar esta tecnología al trabajo de tu equipo.</p>
          <div className="sv-feature-list">{service.features.map((feature,index)=><div key={feature}><span>0{index+1}</span><strong>{feature}</strong><Icon name="check" size={18}/></div>)}</div>
          <a className="sv-secondary" href={'/experience#'+service.demo}>Explorar MUVORY Experience <Icon name="arrow" size={17}/></a>
        </div><ServiceExperience service={service}/></div><div className="sv-method-strip" aria-label="Nuestro proceso de desarrollo">{service.walkthrough.map((part,index)=><div key={part.title}><small>0{index+1} / METODOLOGÍA</small><strong>{part.title}</strong><p>{part.body}</p></div>)}</div><JourneyNext href="#siguiente" label="Explora otras soluciones" backHref="#enfoque" backLabel="Nuestro enfoque"/>
      </div></section>
      <section className="sv-next-services" id="siguiente"><div className="sv-shell"><span className="sv-kicker">CONTINÚA EXPLORANDO</span><h2>Otras posibilidades para tu proyecto.</h2><div>{services.filter(item=>item.slug!==service.slug).slice(0,3).map(item=><a href={'/servicios/'+item.slug} key={item.slug}><Icon name={item.icon} size={20}/><span>{item.name}</span><Icon name="arrowUp" size={16}/></a>)}</div></div></section>
      <section className="sv-final-cta"><div className="sv-shell"><span className="sv-kicker">DESARROLLO A MEDIDA</span><h2>Conversemos sobre lo que necesitas resolver.</h2><p>Cuéntanos qué necesitas. Revisaremos el contexto, el alcance y una posible ruta de trabajo.</p><a className="sv-primary" href={contactHref("/servicios/"+service.slug)}>Conversar con MUVORY <Icon name="arrow" size={17}/></a></div></section>
    </main>
    <ServiceFooter/>
  </div>;
}
export function ServiceFooter(){
  return <footer className="sv-footer"><div className="sv-shell"><Brand footer href="/"/><p>Software · Automatización · IA · Experiencias digitales</p><a href="/portafolio">Proyectos desarrollados</a><a href="mailto:contacto@muvory.cl">contacto@muvory.cl</a><span>© {new Date().getFullYear()} MUVORY Technologies</span></div></footer>;
}
export default function Services({slug}){
  const service=slug?getService(slug):null;
  useEffect(()=>{window.scrollTo(0,0);},[slug]);
  if(slug&&!service)return <div className="sv-site"><a className="skip-link" href="#sv-content">Saltar al contenido</a><ServiceHeader/><main id="sv-content" className="sv-not-found sv-shell"><span className="sv-kicker">PÁGINA NO ENCONTRADA</span><h1>Este servicio no está disponible.</h1><a className="sv-primary" href="/servicios">Ver todos los servicios <Icon name="arrow" size={18}/></a></main><ServiceFooter/></div>;
  return service?<ServiceDetail key={service.slug} service={service}/>:<ServicesHome/>;
}
