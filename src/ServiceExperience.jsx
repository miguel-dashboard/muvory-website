import {useState} from 'react';
import Icon from './Icon.jsx';
import './service-experience.css';

const activities=[['Solicitud de cliente','Comercial'],['Revisión de documentos','Administración'],['Preparación de entrega','Operaciones']];
const metrics={semana:[12,18,15,23,19,28,24],mes:[42,58,49,71,64,83,76]};
const questions=[
 ['Atención','¿Cómo responder consultas repetidas?','Un asistente puede consultar respuestas aprobadas y derivar las solicitudes que necesitan atención humana.'],
 ['Documentos','¿Cómo organizar solicitudes?','Puede sugerir categorías y responsables según reglas definidas, para que el equipo valide la clasificación.'],
 ['Análisis','¿Cómo explorar información?','Puede preparar una síntesis de los registros autorizados y señalar asuntos que conviene revisar.']
];
function Panel({title,children,reset}){
 return <div className="sx-panel"><header><span><Icon name="layers" size={17}/>{title}</span><button type="button" onClick={reset}>Reiniciar</button></header><div className="sx-panel-body">{children}</div><footer>Demostración interactiva · datos de ejemplo</footer></div>;
}
function Software(){
 const [done,setDone]=useState([]);const [filter,setFilter]=useState('Todas');
 const visible=activities.filter((_,i)=>filter==='Todas'||(filter==='Completadas'?done.includes(i):!done.includes(i)));
 return <Panel title="Centro de gestión" reset={()=>{setDone([]);setFilter('Todas');}}><div className="sx-software-grid"><aside><span>GESTIÓN</span><strong>Actividades</strong><span>Responsables</span><span>Seguimiento</span></aside><div><div className="sx-metric-row"><div><small>Pendientes</small><b>{activities.length-done.length}</b></div><div><small>Completadas</small><b>{done.length}</b></div></div><div className="sx-switch" role="group" aria-label="Filtrar actividades">{['Todas','Pendientes','Completadas'].map(v=><button key={v} type="button" aria-pressed={filter===v} onClick={()=>setFilter(v)}>{v}</button>)}</div><div className="sx-task-list">{visible.map(row=>{const i=activities.indexOf(row);return <label key={i}><input type="checkbox" checked={done.includes(i)} onChange={()=>setDone(old=>old.includes(i)?old.filter(n=>n!==i):[...old,i])}/><span><strong>{row[0]}</strong><small>{row[1]}</small></span><em>{done.includes(i)?'Completada':'Pendiente'}</em></label>})}{!visible.length&&<p>No hay actividades en esta vista.</p>}</div></div></div></Panel>;
}
function Automation(){
 const [step,setStep]=useState(0);const names=['Recibir solicitud','Validar información','Actualizar registro','Notificar al equipo'];
 return <Panel title="Flujo de automatización" reset={()=>setStep(0)}><div className="sx-flow-title"><strong>{step===4?'Flujo completado':'Solicitud entrante'}</strong><span>{step}/4 etapas</span></div><div className="sx-flow">{names.map((name,i)=><div key={name} className={i<step?'sx-done':i===step?'sx-current':''}><span><Icon name={i<step?'check':i===0?'layers':i===3?'spark':'workflow'} size={21}/></span><strong>{name}</strong><small>{i<step?'Completado':i===step?'Siguiente':'En espera'}</small></div>)}</div><div className="sx-action"><p aria-live="polite">{step===4?'El registro y la notificación de ejemplo quedaron preparados.':'Sigue el recorrido de una solicitud entre herramientas.'}</p><button type="button" disabled={step===4} onClick={()=>setStep(s=>Math.min(4,s+1))}>{step===0?'Ejecutar flujo':'Siguiente acción'} <Icon name="arrow" size={17}/></button></div></Panel>;
}
function Intelligence(){
 const [mode,setMode]=useState(0);const [answered,setAnswered]=useState(false);
 return <Panel title="Asistente digital" reset={()=>{setMode(0);setAnswered(false);}}><div className="sx-ai-grid"><div className="sx-ai-art"><img src="/muvory-ai-assistant.avif" alt="Asistente digital MUVORY" width="260" height="208" loading="lazy"/><span>ASISTENCIA CON SUPERVISIÓN</span></div><div><div className="sx-switch" role="group" aria-label="Aplicaciones del asistente">{questions.map((q,i)=><button type="button" key={q[0]} aria-pressed={i===mode} onClick={()=>{setMode(i);setAnswered(false);}}>{q[0]}</button>)}</div><div className="sx-chat"><span>CONSULTA</span><strong>{questions[mode][1]}</strong>{answered?<div className="sx-response" role="status"><span><Icon name="spark" size={14}/> RESPUESTA GUIADA</span><p>{questions[mode][2]}</p></div>:<button type="button" onClick={()=>setAnswered(true)}>Ver respuesta <Icon name="arrow" size={17}/></button>}</div></div></div><p className="sx-note">Respuestas predefinidas; sin conexión a una IA en vivo.</p></Panel>;
}
function Analytics(){
 const [period,setPeriod]=useState('semana');const [selected,setSelected]=useState(3);
 const values=metrics[period];const total=values.reduce((a,b)=>a+b,0);
 return <Panel title="Inteligencia de datos" reset={()=>{setPeriod('semana');setSelected(3);}}><div className="sx-switch" role="group" aria-label="Periodo del panel">{['semana','mes'].map(p=><button key={p} type="button" aria-pressed={p===period} onClick={()=>{setPeriod(p);setSelected(3);}}>{p==='semana'?'Semana':'Mes'}</button>)}</div><div className="sx-metric-row"><div><small>Total de registros</small><b>{total}</b></div><div><small>Promedio por tramo</small><b>{Math.round(total/values.length)}</b></div><div><small>Tramo seleccionado</small><b>{values[selected]}</b></div></div><div className="sx-chart" role="group" aria-label="Seleccionar tramo del gráfico">{values.map((v,i)=><button key={i} type="button" aria-label={'Tramo '+(i+1)+': '+v} aria-pressed={i===selected} onClick={()=>setSelected(i)}><span style={{height:(v/Math.max(...values)*100)+'%'}}><b>{v}</b></span><small>{String(i+1).padStart(2,'0')}</small></button>)}</div><p aria-live="polite" className="sx-note">Tramo {selected+1}: {values[selected]} registros.</p></Panel>;
}
function WebPlatform(){
 const [device,setDevice]=useState('Escritorio');const [page,setPage]=useState('Inicio');
 return <Panel title="Experiencia digital" reset={()=>{setDevice('Escritorio');setPage('Inicio');}}><div className="sx-switch" role="group" aria-label="Vista del dispositivo">{['Escritorio','Móvil'].map(v=><button type="button" key={v} aria-pressed={device===v} onClick={()=>setDevice(v)}>{v}</button>)}</div><div className={'sx-browser-stage '+(device==='Móvil'?'sx-mobile':'')}><div className="sx-browser"><div className="sx-browser-top"><span>● ● ●</span><span>Tu plataforma</span></div><nav aria-label="Navegación de ejemplo">{['Inicio','Servicios','Contacto'].map(v=><button type="button" key={v} aria-pressed={page===v} onClick={()=>setPage(v)}>{v}</button>)}</nav><div className="sx-web-body"><small>UNA EXPERIENCIA DIGITAL</small><strong>{page==='Inicio'?'Tu próxima idea empieza aquí.':page==='Servicios'?'Encuentra la solución que necesitas.':'Hablemos de tu proyecto.'}</strong><p>{page==='Contacto'?'Un acceso directo para iniciar una conversación.':'Información clara, accesible y fácil de explorar.'}</p><button type="button" onClick={()=>setPage(page==='Inicio'?'Servicios':page==='Servicios'?'Contacto':'Inicio')}>{page==='Inicio'?'Explorar':page==='Servicios'?'Contactar':'Volver al inicio'} <Icon name="arrow" size={15}/></button></div></div></div></Panel>;
}
const views={software:Software,automatizacion:Automation,'inteligencia-artificial':Intelligence,datos:Analytics,plataformas:WebPlatform};
export default function ServiceExperience({service}){
 const View=views[service.slug]||Software;
 return <div className={'sx-experience sx-'+service.slug}><View key={service.slug}/></div>;
}
