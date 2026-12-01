import {useState} from 'react';
import Icon from './Icon.jsx';
import './industry-experience.css';

function Frame({type,title,children,reset}){
 return <div className={'ix-panel ix-'+type}><header><span><Icon name={type==='legal'?'briefcase':type==='route'?'truck':'store'} size={19}/>{title}</span><button type="button" onClick={reset}>Reiniciar</button></header><div className="ix-body">{children}</div><footer>Demostración interactiva · datos de ejemplo</footer></div>;
}
const tasks=[{name:'Revisar antecedentes',owner:'Administración',due:'Día 1'},{name:'Preparar documentación',owner:'Equipo jurídico',due:'Día 3'},{name:'Confirmar próximo hito',owner:'Responsable del asunto',due:'Día 5'}];
function Legal(){
 const [done,setDone]=useState([]);const [tab,setTab]=useState('Agenda');
 return <Frame type="legal" title="Gestión de expedientes" reset={()=>{setDone([]);setTab('Agenda');}}>
 <div className="ix-file"><span className="ix-icon"><Icon name="briefcase" size={25}/></span><div><small>EXPEDIENTE 001</small><h3>Asunto en seguimiento</h3><span>Responsable: Equipo jurídico</span></div><b>{done.length===3?'Revisión completa':'En gestión'}</b></div>
 <div className="ix-tabs" role="group" aria-label="Vista del expediente">{['Agenda','Documentos'].map(t=><button type="button" key={t} aria-pressed={tab===t} onClick={()=>setTab(t)}>{t}</button>)}</div>
 <div className="ix-progress"><span>Avance de revisión</span><strong>{done.length}/3</strong><div><i style={{width:(done.length/3*100)+'%'}}/></div></div>
 {tab==='Agenda'?<div className="ix-agenda">{tasks.map((task,i)=><label key={task.name}><span className="ix-day">{task.due}</span><span><strong>{task.name}</strong><small>{task.owner}</small></span><input type="checkbox" checked={done.includes(i)} onChange={()=>setDone(old=>old.includes(i)?old.filter(n=>n!==i):[...old,i])} aria-label={'Completar '+task.name}/></label>)}</div>:<div className="ix-docs">{['Ficha del asunto','Antecedentes','Registro de gestiones'].map((v,i)=><div key={v}><Icon name="layers" size={19}/><span>{v}</span><small>{i===0?'Registrado':'Por revisar'}</small></div>)}</div>}
 <p className="ix-note" role="status">{done.length===3?'Todas las tareas de revisión están completas.':'Organiza los antecedentes, las responsabilidades y los próximos hitos.'}</p>
 </Frame>;
}
const routeSteps=[['Bodega','Carga preparada'],['Despacho','Salida registrada'],['En ruta','Seguimiento de entrega'],['Destino','Entrega completada']];
function Logistics(){
 const [stage,setStage]=useState(0);const [incident,setIncident]=useState(false);const [resolved,setResolved]=useState(false);
 return <Frame type="route" title="Seguimiento de despacho" reset={()=>{setStage(0);setIncident(false);setResolved(false);}}>
 <div className="ix-route-head"><div><small>DESPACHO / R-001</small><h3>{routeSteps[stage][0]}</h3><span>{routeSteps[stage][1]}</span></div><b>{incident&&!resolved?'Incidencia abierta':stage===3?'Entregado':'En seguimiento'}</b></div>
 <div className="ix-route-map"><svg viewBox="0 0 400 150" role="img" aria-label="Trayecto esquemático desde la bodega al destino"><g stroke="#6b8496" opacity=".22" fill="none"><path d="M0 30L400 50M0 110L400 90M60 0L90 150M180 0L160 150M290 0L330 150M0 140L400 15"/></g><path d="M38 108L140 42L258 105L360 40" fill="none" stroke="#547085" strokeWidth="3" strokeDasharray="5 7"/><path d={['M38 108','M38 108L140 42','M38 108L140 42L258 105','M38 108L140 42L258 105L360 40'][stage]} stroke="#8fe3ee" strokeWidth="4" fill="none" strokeLinecap="round"/>{[[38,108],[140,42],[258,105],[360,40]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r={i===stage?10:6} fill={i<=stage?'#8fe3ee':'#547085'}/>{i===stage&&<circle className="ix-map-pulse" cx={x} cy={y} r="17" fill="none" stroke="#8fe3ee"/>}<text x={x} y={y+(i%2===0?24:-17)} fontSize="11" textAnchor="middle" fill="#d5e9f4">{routeSteps[i][0]}</text></g>)}</svg></div>
 <div className="ix-route-steps">{routeSteps.map(([name],i)=><div className={i<=stage?'ix-step-on':''} key={name}><span>{i<stage?<Icon name="check" size={15}/>:i+1}</span><small>{name}</small></div>)}</div>
 <div className="ix-incident"><div><small>ORIGEN DE INCIDENCIA</small><strong>{incident?(resolved?'Bodega · incidencia resuelta':'Bodega · demora de carga'):'Sin incidencia registrada'}</strong></div>{incident&&!resolved?<button type="button" onClick={()=>setResolved(true)}>Resolver</button>:<button type="button" disabled={incident||stage!==0} onClick={()=>setIncident(true)}>Registrar demora</button>}</div>
 <div className="ix-actions"><a href="/portafolio/control-tower">Conocer Control Tower <Icon name="arrowUp" size={15}/></a><button type="button" className="ix-primary" disabled={stage===3||(incident&&!resolved)} onClick={()=>setStage(s=>Math.min(3,s+1))}>{stage===3?'Entrega completada':'Avanzar despacho'} <Icon name="arrow" size={16}/></button></div>
 </Frame>;
}
const products=[{name:'Arroz 1 kg',initial:12,min:5},{name:'Leche 1 L',initial:4,min:6},{name:'Aceite 1 L',initial:8,min:4}];
function Retail(){
 const [stock,setStock]=useState(products.map(p=>p.initial));const [selected,setSelected]=useState(1);const [movement,setMovement]=useState('');
 const low=products.filter((p,i)=>stock[i]<p.min).length;
 const adjust=delta=>{if(stock[selected]+delta<0)return;setStock(old=>old.map((n,i)=>i===selected?n+delta:n));setMovement(products[selected].name+' · '+(delta>0?'Entrada +':'Salida ')+delta);};
 return <Frame type="retail" title="Inventario y reposición" reset={()=>{setStock(products.map(p=>p.initial));setSelected(1);setMovement('');}}>
 <div className="ix-stock-metrics"><div><small>Unidades en stock</small><strong>{stock.reduce((a,b)=>a+b,0)}</strong></div><div><small>Requieren reposición</small><strong>{low}</strong></div></div>
 <div className="ix-stock-list" role="group" aria-label="Seleccionar producto">{products.map((p,i)=><button type="button" key={p.name} aria-pressed={i===selected} onClick={()=>setSelected(i)}><span className="ix-icon"><Icon name="layers" size={19}/></span><span><strong>{p.name}</strong><small>Mínimo: {p.min} unidades</small></span><b>{stock[i]}</b><em className={stock[i]<p.min?'ix-low':''}>{stock[i]<p.min?'Reponer':'Disponible'}</em></button>)}</div>
 <div className="ix-stock-action"><div><small>PRODUCTO SELECCIONADO</small><strong>{products[selected].name}</strong></div><div><button type="button" disabled={stock[selected]===0} onClick={()=>adjust(-1)}>− Venta</button><button type="button" className="ix-primary" onClick={()=>adjust(6)}>+ Recepción</button></div></div>
 <p className="ix-note" role="status">{movement||'Registra una venta o una recepción para actualizar el stock.'}</p>
 </Frame>;
}
export default function IndustryExperience({sector}){
 const View=sector.slug==='juridico'?Legal:sector.slug==='logistica'?Logistics:Retail;
 return <View key={sector.slug}/>;
}
