const serviceOptions={
 software:'Software a medida',automatizacion:'Automatización de procesos','inteligencia-artificial':'Agentes de inteligencia artificial',datos:'Dashboards y analítica',plataformas:'Desarrollo web'
};
const sectorOptions={juridico:'Gestión jurídica',logistica:'Transporte y logística',comercio:'Comercio'};
const projectOptions={'control-tower':'MR&B Control Tower',recruit:'MR&B Recruit',ventas:'Sistema de ventas y notas'};
const allowedOrigins={
 ...Object.fromEntries(Object.entries(serviceOptions).map(([key,label])=>['servicio-'+key,{label,service:label}])),
 ...Object.fromEntries(Object.entries(sectorOptions).map(([key,label])=>['sector-'+key,{label,service:'Necesito orientación'}])),
 ...Object.fromEntries(Object.entries(projectOptions).map(([key,label])=>['proyecto-'+key,{label,service:'Software a medida'}])),
 ...Object.fromEntries(Object.entries(serviceOptions).map(([key,label])=>['experience-'+key,{label:'Experience · '+label,service:label}])),
 'experience':{label:'MUVORY Experience',service:'Necesito orientación'}
};
export function contactHref(path,chapter){
 const [area,detail]=String(path||'').split('/').filter(Boolean);
 const key=area==='servicios'?'servicio-'+detail:area==='sectores'?'sector-'+detail:area==='portafolio'||area==='casos'?'proyecto-'+detail:area==='experience'?(chapter?'experience-'+chapter:'experience'):area==='inteligencia-artificial'?'servicio-inteligencia-artificial':'';
 return Object.hasOwn(allowedOrigins,key)?'/contacto?origen='+encodeURIComponent(key):'/contacto';
}
export function readContactOrigin(search){
 const key=new URLSearchParams(search||'').get('origen');
 return key&&Object.hasOwn(allowedOrigins,key)?{...allowedOrigins[key]}:null;
}
