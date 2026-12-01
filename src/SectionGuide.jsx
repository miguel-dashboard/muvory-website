import {useEffect,useState,useRef} from 'react';
import Icon from './Icon.jsx';
import {contactHref} from './contact-context.js';
import {guideFor,labels} from './section-guide-data.js';
import './section-guide.css';
export {guideFor} from './section-guide-data.js';

export default function SectionGuide(){
 const config=guideFor(window.location.pathname);
 const [active,setActive]=useState(0);
 const rail=useRef(null);
 useEffect(()=>{
  if(!config)return;
  let frame=0;
  const update=()=>{let current=0;const threshold=Math.max(180,(rail.current?.getBoundingClientRect().bottom||0)+24);config.steps.forEach(([hash],i)=>{const el=document.getElementById(hash.slice(1));if(el&&el.getBoundingClientRect().top<=threshold)current=i;});setActive(current);};
  const schedule=()=>{if(!frame)frame=window.requestAnimationFrame(()=>{frame=0;update();});};
  update();window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);
  return()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);if(frame)window.cancelAnimationFrame(frame);};
 },[]);
 if(!config)return null;
 return <div ref={rail} className="mv-guide" data-theme={config.theme}><div className="sv-shell mv-guide-inner">
 <div className="mv-guide-location"><nav className="mv-crumbs" aria-label="Ruta de navegación"><a href="/">Inicio</a><span>/</span><a href={'/'+config.area} aria-current={!config.detail?'page':undefined}>{labels[config.area]}</a>{config.detail&&<><span>/</span><strong aria-current="page">{labels[config.detail]||config.detail}</strong></>}</nav><span className="mv-guide-count">ETAPA {active+1} DE {config.steps.length}</span></div>
 <nav className="mv-guide-steps" aria-label="Guía de esta página">{config.steps.map(([href,label],i)=><a key={href} href={href} aria-current={active===i?'location':undefined}><small>{String(i+1).padStart(2,'0')}</small>{label}</a>)}<a className="mv-guide-contact" href={contactHref(window.location.pathname)}>Conversemos <Icon name="arrow" size={14}/></a></nav>
 </div><div className="mv-guide-progress" aria-hidden="true"><span style={{width:((active+1)/config.steps.length*100)+'%'}}/></div></div>;
}

export function JourneyNext({href,label,eyebrow='CONTINÚA EL RECORRIDO',backHref,backLabel}){
 return <div className="mv-journey-next">
 {backHref?<a className="mv-journey-back" href={backHref}>← {backLabel||'Anterior'}</a>:<span/>}
 <a className="mv-journey-forward" href={href}><span><small>{eyebrow}</small><strong>{label}</strong></span><Icon name="arrow" size={22}/></a>
 </div>;
}
