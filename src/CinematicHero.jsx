import { useState, useRef } from 'react';
import Icon from './Icon.jsx';

const routes = [
  {slug:'software',title:'Software a medida',tag:'Sistemas',icon:'layers',description:'Plataformas que se adaptan a tu forma de trabajar.'},
  {slug:'automatizacion',title:'Automatización',tag:'Flujos',icon:'workflow',description:'Tareas conectadas para trabajar con menos fricción.'},
  {slug:'inteligencia-artificial',title:'Inteligencia artificial',tag:'IA aplicada',icon:'spark',description:'Asistentes útiles con personas al mando.'},
  {slug:'plataformas',title:'Plataformas digitales',tag:'Web',icon:'globe',description:'Experiencias donde cada clic lleva más lejos.'},
];

function NexusArtwork(){
  const streams=Array.from({length:13},(_,i)=>{
    const y=128+i*25;
    return 'M 35 '+y+' C 165 '+(y-135+i*4)+' 225 '+(y+115)+' 320 '+(y+15)+' S 480 '+(y-145)+' 615 '+(y+4);
  });
  return <svg className="cinema-nexus-svg cinema-flow-art" viewBox="0 0 650 620" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="mv-stream" x1="0" y1="0" x2="1" y2=".65"><stop stopColor="#4cb4cb" stopOpacity="0"/><stop offset=".24" stopColor="#4cb4cb" stopOpacity=".45"/><stop offset=".5" stopColor="#a0f2e7" stopOpacity=".85"/><stop offset=".78" stopColor="#45a9ca" stopOpacity=".5"/><stop offset="1" stopColor="#4cb4cb" stopOpacity="0"/></linearGradient>
      <radialGradient id="mv-flow-glow"><stop stopColor="#227d89" stopOpacity=".24"/><stop offset="1" stopColor="#227d89" stopOpacity="0"/></radialGradient>
    </defs>
    <ellipse cx="325" cy="300" rx="290" ry="210" fill="url(#mv-flow-glow)"/>
    <g className="cinema-flow-field" fill="none" stroke="url(#mv-stream)">
      {streams.map((d,i)=><path key={i} d={d} strokeWidth={i%4===0?1.8:.8} opacity={.42+i%4*.14}/>)}
      {streams.filter((_,i)=>i%3===0).map((d,i)=><path key={'signal'+i} className="cinema-flow-signal" d={d} stroke="#a9fff1" strokeWidth="2" strokeLinecap="round" strokeDasharray="10 380" style={{animationDelay:(i*-2.2)+'s'}}/>)}
    </g>
    {Array.from({length:28},(_,i)=><circle key={i} className="cinema-flow-particle" cx={85+(i*97)%495} cy={135+(i*53)%330} r={i%5===0?1.7:.8} fill="#a6e8ed" opacity=".55" style={{animationDelay:(i*-.37)+'s'}}/>)}
  </svg>;
}

export default function CinematicHero(){
  const [active,setActive]=useState(0);
  const [paused,setPaused]=useState(false);
  const frameRef=useRef(null);
  const resetDepth=()=>{frameRef.current?.style.setProperty('--nexus-x','0deg');frameRef.current?.style.setProperty('--nexus-y','0deg');};
  const trackDepth=event=>{if(paused||event.pointerType!=='mouse'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const rect=event.currentTarget.getBoundingClientRect();event.currentTarget.style.setProperty('--nexus-x',((event.clientY-rect.top)/rect.height-.5)*-8+'deg');event.currentTarget.style.setProperty('--nexus-y',((event.clientX-rect.left)/rect.width-.5)*10+'deg');};
  return <div className={'cinema-visual'+(paused?' cinema-motion-paused':'')} aria-label="Explora las áreas de MUVORY">
    <div ref={frameRef} className="cinema-visual-frame" onPointerMove={trackDepth} onPointerLeave={resetDepth}>
      <span className="cinema-visual-label" aria-hidden="true"><span/> MUVORY / CONNECTED SYSTEMS</span>
      <div className="cinema-depth-layer"><NexusArtwork/></div>
      <div className="cinema-floating-links" aria-label="Explorar servicios">
        {routes.map((item,index)=><a
          key={item.slug}
          className={'cinema-floating-link cinema-floating-link-'+index+(active===index?' is-active':'')}
          href={'/servicios/'+item.slug}
          onMouseEnter={()=>setActive(index)}
          onFocus={()=>setActive(index)}>
          <Icon name={item.icon} size={17}/><span>{item.tag}</span><Icon name="arrowUp" size={12}/>
        </a>)}
      </div>
    </div>
    <div className="cinema-visual-caption">
      <div><span className="cinema-caption-index">0{active+1} / 04</span><strong>{routes[active].title}</strong><p>{routes[active].description}</p></div>
      <button type="button" className="cinema-motion-button" aria-pressed={paused} onClick={()=>{resetDepth();setPaused(v=>!v);}}>{paused?'Reanudar movimiento':'Pausar movimiento'}</button>
    </div>
  </div>;
}
