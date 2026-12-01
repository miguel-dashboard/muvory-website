import { useState, useRef } from 'react';
import Icon from './Icon.jsx';

const routes = [
  {slug:'software',title:'Software a medida',tag:'Sistemas',icon:'layers',description:'Plataformas que se adaptan a tu forma de trabajar.'},
  {slug:'automatizacion',title:'Automatización',tag:'Flujos',icon:'workflow',description:'Tareas conectadas para trabajar con menos fricción.'},
  {slug:'inteligencia-artificial',title:'Inteligencia artificial',tag:'IA aplicada',icon:'spark',description:'Asistentes útiles con personas al mando.'},
  {slug:'plataformas',title:'Plataformas digitales',tag:'Web',icon:'globe',description:'Experiencias donde cada clic lleva más lejos.'},
];

function NexusArtwork() {
  const particles = Array.from({ length: 74 }, (_, i) => {
    const angle = i * 2.399963229728653;
    const distance = Math.sqrt((i + 0.5) / 74);
    return {
      x: 330 + Math.cos(angle) * (74 + distance * 145),
      y: 263 + Math.sin(angle) * (27 + distance * 106),
      r: i % 9 === 0 ? 1.5 : 0.8,
      opacity: 0.22 + ((i * 7) % 10) / 15
    };
  });
  return (
      <svg viewBox="0 0 660 540" className="cinema-nexus-svg cinema-original-orb" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id="orb-core" cx="33%" cy="25%" r="75%">
            <stop offset="0%" stopColor="#A4FFFF" stopOpacity=".46" />
            <stop offset="21%" stopColor="#2B91A0" stopOpacity=".46" />
            <stop offset="50%" stopColor="#0B394C" stopOpacity=".72" />
            <stop offset="81%" stopColor="#011721" stopOpacity=".95" />
            <stop offset="100%" stopColor="#65DFDA" stopOpacity=".58" />
          </radialGradient>
          <radialGradient id="orb-halo">
            <stop offset="0%" stopColor="#2CE2DD" stopOpacity=".38" />
            <stop offset="100%" stopColor="#2CE2DD" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="orb-wave" x1="45" y1="255" x2="610" y2="255" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#52DADE" stopOpacity="0"/>
            <stop offset="32%" stopColor="#67E7E7" stopOpacity=".48"/>
            <stop offset="58%" stopColor="#D4FFFF" stopOpacity=".96"/>
            <stop offset="86%" stopColor="#65DBE6" stopOpacity=".64"/>
            <stop offset="100%" stopColor="#55D5DF" stopOpacity="0"/>
          </linearGradient>
          <filter id="orb-soft-glow" x="-70%" y="-70%" width="240%" height="240%">
            <feGaussianBlur stdDeviation="12"/>
          </filter>
        </defs>
        <ellipse cx="350" cy="288" rx="246" ry="205" fill="url(#orb-halo)"/>
        <ellipse cx="346" cy="458" rx="176" ry="12" fill="#48C7CD" opacity=".20" filter="url(#orb-soft-glow)"/>
        <circle cx="348" cy="252" r="174" fill="url(#orb-core)" stroke="#8DEBEA" strokeOpacity=".41" strokeWidth="1.4"/>
        <ellipse cx="342" cy="254" rx="175" ry="173" stroke="#A9F0EE" strokeOpacity=".30" strokeWidth="1" fill="none"/>
        <g className="orb-svg-meridian"><ellipse cx="348" cy="252" rx="88" ry="174" stroke="#9FE5E3" strokeOpacity=".22" fill="none" transform="rotate(24 348 252)"/></g>
        <g className="orb-svg-latitude"><ellipse cx="348" cy="252" rx="162" ry="55" stroke="#9FE5E3" strokeOpacity=".22" fill="none" transform="rotate(-19 348 252)"/></g>
        <path d="M55 292 C168 378 219 182 311 268 S468 311 606 181" stroke="url(#orb-wave)" strokeWidth="26" strokeOpacity=".20" strokeLinecap="round" fill="none" filter="url(#orb-soft-glow)"/>
        <path d="M55 292 C168 378 219 182 311 268 S468 311 606 181" stroke="url(#orb-wave)" strokeWidth="3" strokeLinecap="round" fill="none"/>
        <path d="M58 333 C204 389 217 185 345 258 S494 303 629 228" stroke="#8BF2EF" strokeOpacity=".50" strokeWidth="1.25" fill="none"/>
        <path d="M97 365 C252 374 247 189 358 269 S504 326 611 244" stroke="#66CBD7" strokeOpacity=".34" strokeWidth="1" fill="none"/>
        <g className="orb-svg-outer-ring"><ellipse cx="346" cy="275" rx="267" ry="100" transform="rotate(-22 346 275)" stroke="#89E8EA" strokeOpacity=".42" strokeWidth="1.8" fill="none" strokeDasharray="600 850"/></g>
        <g className="orb-svg-inner-ring"><ellipse cx="346" cy="275" rx="266" ry="98" transform="rotate(-22 346 275)" stroke="#86E8E6" strokeOpacity=".12" fill="none"/></g>
        {particles.map((p,i)=><circle key={i} cx={p.x} cy={p.y} r={p.r} fill="#A5FFFF" opacity={p.opacity}/>)}
        <circle cx="348" cy="252" r="176" stroke="#B6FCF7" strokeOpacity=".13" strokeWidth="5" fill="none" filter="url(#orb-soft-glow)"/>
      </svg>
  );
}

export default function CinematicHero(){
  const [active,setActive]=useState(0);
  const [paused,setPaused]=useState(false);
  const frameRef=useRef(null);
  const resetDepth=()=>{frameRef.current?.style.setProperty('--nexus-x','0deg');frameRef.current?.style.setProperty('--nexus-y','0deg');};
  const trackDepth=event=>{if(paused||event.pointerType!=='mouse'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const rect=event.currentTarget.getBoundingClientRect();event.currentTarget.style.setProperty('--nexus-x',((event.clientY-rect.top)/rect.height-.5)*-8+'deg');event.currentTarget.style.setProperty('--nexus-y',((event.clientX-rect.left)/rect.width-.5)*10+'deg');};
  return <div className={'cinema-visual'+(paused?' cinema-motion-paused':'')} aria-label="Explora las áreas de MUVORY">
    <div ref={frameRef} className="cinema-visual-frame" onPointerMove={trackDepth} onPointerLeave={resetDepth}>
      <span className="cinema-visual-label" aria-hidden="true"><span/> MUVORY / NEXUS</span>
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
