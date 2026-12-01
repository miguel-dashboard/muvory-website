import {useEffect,useRef,useState} from 'react';
import Brand from './Brand.jsx';
import Icon from './Icon.jsx';
import {contactHref} from './contact-context.js';
import ServiceExperience from './ServiceExperience.jsx';
import {getService} from './services-data.js';
import {ProductPreview} from './ProductLab.jsx';
import {projects} from './Portfolio.jsx';
import {experienceSlides,boundedSlide,nextSlide,previousSlide,slideIndexFromHash} from './experience-utils.js';
import './experience.css';

const actions={
 software:'Marca una actividad y filtra el panel para observar cómo cambia su estado.',
 automatizacion:'Ejecuta cada acción del flujo y observa cómo avanza una solicitud.',
 'inteligencia-artificial':'Elige una aplicación del asistente y descubre una respuesta guiada.',
 datos:'Cambia el periodo y selecciona una barra para explorar sus indicadores.',
 plataformas:'Alterna entre escritorio y móvil y navega por las pantallas de la plataforma.'
};
const themes={software:'cyan',automatizacion:'green','inteligencia-artificial':'violet',datos:'blue',plataformas:'ice'};

export default function Experience(){
 const [current,setCurrent]=useState(()=>slideIndexFromHash(window.location.hash));
 const [visited,setVisited]=useState(()=>[slideIndexFromHash(window.location.hash)]);
 const [focused,setFocused]=useState(false);
 const gesture=useRef(null);
 const stageRef=useRef(null);
 const navRef=useRef(null);
 const focusButton=useRef(null);
 const slide=experienceSlides[current];
 const count=experienceSlides.length;
 const service=getService(slide.id);
 useEffect(()=>{
  const previousTitle=document.title;
  document.title='MUVORY Experience | Explora nuestra tecnología';
  const onHash=()=>{const hash=window.location.hash;if(experienceSlides.some(item=>'#'+item.id===hash))setCurrent(slideIndexFromHash(hash));};
  window.addEventListener('hashchange',onHash);
  return()=>{document.title=previousTitle;window.removeEventListener('hashchange',onHash);};
 },[]);
 useEffect(()=>{setVisited(old=>old.includes(current)?old:[...old,current]);},[current]);
 function goTo(index){
  const next=boundedSlide(index);
  setCurrent(next);
  window.history.replaceState(window.history.state,'','#'+experienceSlides[next].id);
  const top=stageRef.current?.getBoundingClientRect().top;
  if(top!==undefined&&top<80)stageRef.current.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
 }
 useEffect(()=>{
  const onKey=e=>{
   if(e.key==='Escape'&&focused){setFocused(false);window.requestAnimationFrame(()=>focusButton.current?.focus());return;}
   if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target?.closest?.('button,a,input,select,textarea,[contenteditable="true"]'))return;
   if(e.key==='ArrowRight'){e.preventDefault();goTo(nextSlide(current));}
   if(e.key==='ArrowLeft'){e.preventDefault();goTo(previousSlide(current));}
  };
  window.addEventListener('keydown',onKey);
  return()=>window.removeEventListener('keydown',onKey);
 },[current,focused]);
 const touchStart=e=>{if(e.target?.closest?.('button,a,input,select,textarea,label')){gesture.current=null;return;}const t=e.touches[0];gesture.current=[t.clientX,t.clientY];};
 const touchEnd=e=>{const start=gesture.current;gesture.current=null;if(!start)return;const t=e.changedTouches[0],dx=t.clientX-start[0],dy=t.clientY-start[1];if(Math.abs(dx)>75&&Math.abs(dx)>Math.abs(dy)*1.6)goTo(dx<0?nextSlide(current):previousSlide(current));};
 const goProjects=()=>{setFocused(false);window.requestAnimationFrame(()=>document.getElementById('xp-projects')?.scrollIntoView({block:'start'}));};
 return <div className={'xp-app xp-studio-room'+(focused?' xp-focus-mode':'')} data-theme={themes[slide.id]}>
  <a className="skip-link" href="#experience-main">Saltar al contenido</a>
  <header className="xp-header"><div className="xp-shell xp-header-inner"><Brand href="/"/><div className="xp-header-tag"><span/> EXPERIENCE <small>· ESTUDIO INTERACTIVO</small></div><a className="xp-close" href="/">Volver al sitio <Icon name="close" size={17}/></a></div></header>
  <main id="experience-main" tabIndex={-1} className="xp-main"><div className="xp-shell">
   <section className="xr-welcome"><div><nav className="xr-breadcrumb" aria-label="Ruta de navegación"><a href="/">Inicio</a><span>/</span><strong>MUVORY Experience</strong></nav><span className="xp-overline">DESCUBRE · INTERACTÚA · CONSTRUYE</span><h1>La tecnología, <em>en tus manos.</em></h1><p>Explora nuestras capacidades y experimenta con interfaces que convierten ideas en soluciones.</p></div><div className="xr-welcome-links"><a href="#xp-lab">Explorar tecnología <Icon name="arrow" size={17}/></a><a href="#xp-projects">Ver nuestros proyectos <Icon name="arrowUp" size={17}/></a></div></section>
   <div className="xp-intro"><span className="xp-overline">ESTUDIO / CINCO ESPECIALIDADES</span><span className="xp-intro-note">{visited.length} de {count} capítulos explorados</span></div>
   <div className="xp-layout" id="xp-lab" ref={stageRef}>
    <aside className="xp-sidebar" aria-label="Capítulos de Experience"><div className="xp-sidebar-head"><span className="xp-overline">TU RECORRIDO</span><h2>Explora a tu ritmo.</h2><p>Elige una especialidad o avanza por los cinco capítulos.</p></div><nav ref={navRef} aria-label="Seleccionar capítulo" className="xp-steps"><ol>{experienceSlides.map((item,index)=><li key={item.id}><button type="button" onClick={()=>goTo(index)} aria-current={current===index?'step':undefined} className={current===index?'xp-step-active':''}><span className="xp-step-number">{item.number}</span><span><strong>{item.label}</strong><small>{item.scene}</small></span><Icon name={visited.includes(index)&&current!==index?'check':item.icon} size={19}/></button></li>)}</ol></nav><p className="xp-sidebar-hint">Usa las flechas del teclado o el menú para cambiar de capítulo.</p></aside>
    <div className="xp-content">
     <div className="xr-stage-top"><div><span className="xp-overline">CAPÍTULO {slide.number} / {String(count).padStart(2,'0')}</span><div className="xr-progress" aria-hidden="true"><i style={{width:((current+1)/count*100)+'%'}}/></div></div><button ref={focusButton} type="button" className="xr-focus" aria-pressed={focused} onClick={()=>setFocused(v=>!v)}>{focused?'Salir de modo presentación':'Modo presentación'} <Icon name={focused?'close':'arrowUp'} size={16}/></button></div>
     <section className="xp-stage" onTouchStart={touchStart} onTouchEnd={touchEnd} aria-label={'Capítulo '+(current+1)+': '+slide.label}>
      <div className="xp-stage-copy" key={slide.id+'-copy'}><span className="xp-overline">{slide.kicker}</span><h2 aria-live="polite">{slide.heading}</h2><p className="xp-stage-lead">{slide.description}</p><ul className="xp-benefits">{slide.benefits.map(value=><li key={value}><Icon name="check" size={14}/>{value}</li>)}</ul><div className="xr-instruction"><Icon name="spark" size={20}/><div><strong>Ahora pruébalo tú</strong><p>{actions[slide.id]}</p></div></div><a className="xr-service" href={'/servicios/'+slide.id}>Conocer esta especialidad <Icon name="arrow" size={17}/></a></div>
      <div className="xp-stage-scene" key={slide.id+'-scene'}><ServiceExperience service={service}/></div>
     </section>
     <div className="xp-stage-bottom"><p><Icon name="spark" size={18}/>{slide.takeaway}</p><div className="xp-stage-controls"><button type="button" onClick={()=>goTo(previousSlide(current))} disabled={current===0} className="xp-previous"><Icon name="arrow" size={18}/> Anterior</button><div className="xp-progress" role="group" aria-label="Progreso del recorrido">{experienceSlides.map((item,index)=><button key={item.id} onClick={()=>goTo(index)} type="button" aria-label={'Ir a '+item.label} aria-current={current===index?'step':undefined}><span/></button>)}</div>{current<count-1?<button type="button" className="xp-next" onClick={()=>goTo(nextSlide(current))}>Siguiente <Icon name="arrow" size={18}/></button>:<button type="button" className="xp-next" onClick={goProjects}>Ver proyectos <Icon name="arrow" size={18}/></button>}</div></div>
    </div>
   </div>
   <section id="xp-projects" className="xr-projects"><div className="xr-section-head"><div><span className="xp-overline">MUVORY / PORTAFOLIO</span><h2>De la tecnología <em>al negocio real.</em></h2><p>Conoce los desarrollos, recorre sus interfaces y descubre cómo aplicamos estas especialidades.</p></div><a href="/portafolio">Todo el portafolio <Icon name="arrow" size={17}/></a></div><div className="xr-project-grid">{projects.map(project=><article key={project.slug} className={'xr-project xr-project-'+project.type}><a href={project.href} className="xr-project-art" aria-label={'Explorar '+project.name}><ProductPreview type={project.type}/></a><div className="xr-project-copy"><small>{project.category}</small><h3>{project.name}</h3><p>{project.description}</p><div><a href={project.href}>Probar sistema <Icon name="arrow" size={15}/></a><a href={project.href+'#film'}>Ver recorrido ▶</a></div></div></article>)}</div></section>
   <div className="xp-outro"><div><span className="xp-overline">CONSTRUYAMOS ALGO JUNTOS</span><strong>¿Cómo podría verse tu solución?</strong></div><a href={contactHref("/experience",slide.id)}>Cuéntanos qué necesitas <Icon name="arrow" size={18}/></a></div>
  </div></main>
  <nav className="xp-mobile-dock" aria-label="Navegación móvil del recorrido">{experienceSlides.map((item,index)=><button key={item.id} type="button" onClick={()=>goTo(index)} aria-current={current===index?'step':undefined}><Icon name={item.icon} size={21}/><span>{item.id==='plataformas'?'Web':item.label}</span></button>)}</nav>
  <footer className="xp-footer"><div className="xp-shell"><span>© {new Date().getFullYear()} MUVORY Technologies.</span><a href="/contacto">contacto@muvory.cl</a></div></footer>
 </div>;
}
