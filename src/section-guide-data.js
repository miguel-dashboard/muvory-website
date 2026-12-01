export const labels={
 servicios:'Servicios',sectores:'Sectores',portafolio:'Proyectos',
 software:'Software a medida',automatizacion:'Automatización','inteligencia-artificial':'Inteligencia artificial',datos:'Dashboards y analítica',plataformas:'Web y plataformas',
 juridico:'Gestión jurídica',logistica:'Logística',comercio:'Comercio','control-tower':'MR&B Control Tower',recruit:'MR&B Recruit',ventas:'Sistema de ventas'
};
const colors={servicios:'cyan',sectores:'violet',portafolio:'blue',software:'cyan',automatizacion:'green','inteligencia-artificial':'violet',datos:'blue',plataformas:'cyan',juridico:'violet',logistica:'blue',comercio:'amber','control-tower':'blue',recruit:'green',ventas:'amber'};
export function guideFor(path){
 const parts=path.split('/').filter(Boolean);
 if(parts[0]==='casos')parts[0]='portafolio';
 const [area,detail]=parts;
 if(!['servicios','sectores','portafolio'].includes(area))return null;
 if(detail&&!labels[detail])return null;
 const steps=area==='servicios'?(detail?[['#sv-content','Solución'],['#enfoque','Nuestro enfoque'],['#laboratorio','Cómo funciona'],['#siguiente','Otras soluciones']]:[['#sv-content','Visión general'],['#explorar','Especialidades']]):area==='sectores'?(detail?[['#sector-content','Visión general'],['#situaciones','Desafíos'],['#propuesta','Solución'],['#sector-lab','Experiencia'],['#otros-sectores','Otros sectores']]:[['#sector-content','Visión general'],['#areas','Áreas']]):detail?(detail==='control-tower'?[['#case-main','Proyecto'],['#film','Recorrido'],['#demo-control','Probar sistema'],['#recorrido','Caso completo']]:[['#pf-main','Proyecto'],['#historia','El desafío'],['#demostracion','Experiencia'],['#otros-proyectos','Más proyectos']]):[['#pf-main','Portafolio'],['#proyectos','Sistemas']];
 return {area,detail,theme:colors[detail||area]||'cyan',steps};
}
