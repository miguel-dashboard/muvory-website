import {useEffect,useState} from 'react';
import Icon from './Icon.jsx';
import './section-guide.css';
const labels={
 servicios:'Servicios',sectores:'Sectores',portafolio:'Proyectos',
 software:'Software a medida',automatizacion:'Automatización','inteligencia-artificial':'Inteligencia artificial',datos:'Dashboards y analítica',plataformas:'Web y plataformas',
 juridico:'Gestión jurídica',logistica:'Logística',comercio:'Comercio','control-tower':'MR&B Control Tower',recruit:'MR&B Recruit',ventas:'Sistema de ventas'
};
const colors={servicios:'cyan',sectores:'violet',portafolio:'blue',software:'cyan',automatizacion:'green','inteligencia-artificial':'violet',datos:'blue',plataformas:'cyan',juridico:'violet',logistica:'blue',comercio:'amber','control-tower':'blue',recruit:'green',ventas:'amber'};
export function guideFor(path){
 const parts=path.split('/').filter(Boolean);
 if(parts[0]==='casos'){parts[0]='portafolio';}
 const [area,detail]=parts;
 if(!['servicios','sectores','portafolio'].includes(area))return null;
 const steps=area==='servicios'?(detail?[['#sv-content','Solución'],['#laboratorio','Cómo funciona']]:[['#sv-content','Visión general'],['#explorar','Especialidades']]):area==='sectores'?(detail?[['#sector-content','Visión general'],['#situaciones','Desafíos'],['#propuesta','Solución'],['#sector-lab','Experiencia']]:[['#sector-content','Visión general'],['#areas','Áreas']]):detail?(detail==='control-tower'?[['#case-main','Proyecto'],['#film','Recorrido'],['#demo-control','Probar sistema'],['#recorrido','Caso completo']]:[['#pf-main','Proyecto'],['#demostracion','Experiencia']]):[['#pf-main','Portafolio'],['#proyectos','Sistemas']];
 return {area,detail,theme:colors[detail||area]||'cyan',steps};
}
export default function SectionGuide(){
 const config=guideFor(window.location.pathname);
 const [active,setActive]=useState(0);
 useEffect(()=>{
  if(!config)return;
  const update=()=>{let current=0;config.steps.forEach(([hash],i)=>{const el=document.getElementById(hash.slice(1));if(el&&el.getBoundingClientRect().top<=180)current=i;});setActive(current);};
  update();window.addEventListener('scroll',update,{passive:true});return()=>window.removeEventListener('scroll',update);
 },[]);
 if(!config)return null;
 return <div className="mv-guide" data-theme={config.theme}><div className="sv-shell mv-guide-inner">
 <nav className="mv-crumbs" aria-label="Ruta de navegación"><a href="/">Inicio</a><span>/</span><a href={'/'+config.area}>{labels[config.area]}</a>{config.detail&&<><span>/</span><strong aria-current="page">{labels[config.detail]||config.detail}</strong></>}</nav>
 <nav className="mv-guide-steps" aria-label="Guía de esta página">{config.steps.map(([href,label],i)=><a key={href} href={href} aria-current={active===i?'location':undefined}><small>{String(i+1).padStart(2,'0')}</small>{label}</a>)}<a className="mv-guide-contact" href="/contacto">Conversemos <Icon name="arrow" size={14}/></a></nav>
 </div></div>;
}
