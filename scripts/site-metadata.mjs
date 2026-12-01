import {services} from '../src/services-data.js';
import {sectors} from '../src/sectors-data.js';

export const origin='https://muvory.cl';
const page=(path,title,description)=>({path,title:title+' | MUVORY Technologies',description});
export const pages=[
 page('/','Tecnología que entiende tu negocio','Software a medida, automatización, inteligencia artificial y plataformas digitales para resolver desafíos de operación, gestión y crecimiento.'),
 page('/servicios','Servicios tecnológicos','Conoce las soluciones de software, automatización, IA, analítica y plataformas digitales de MUVORY.'),
 ...services.map(s=>page('/servicios/'+s.slug,s.name,s.lead)),
 page('/sectores','Soluciones por sector','Explora aplicaciones de tecnología en logística, gestión jurídica y comercio.'),
 ...sectors.map(s=>page('/sectores/'+s.slug,s.name,s.summary)),
 page('/portafolio','Proyectos y demostraciones','Explora Control Tower, MR&B Recruit y un ejemplo de gestión comercial con recorridos y simulaciones interactivas.'),
 page('/portafolio/control-tower','MR&B Control Tower','Conoce el MVP de control de entregas e incidencias y prueba una simulación con datos ficticios.'),
 page('/portafolio/recruit','MR&B Recruit','Conoce la captación de transportistas y prueba un flujo ilustrativo de postulación y revisión.'),
 page('/portafolio/ventas','Sistema de ventas y notas','Explora una demostración conceptual de notas de venta con cantidades, totales y registro simulado.'),
 page('/experience','Experiencia interactiva','Experimenta con demostraciones de software, automatización, inteligencia artificial y datos.'),
 page('/inteligencia-artificial','Inteligencia artificial aplicada','Descubre ejemplos de asistentes y herramientas de IA con supervisión humana.'),
 page('/nosotros','Conoce MUVORY','Nuestro enfoque combina experiencia práctica con ingeniería de software para diseñar soluciones a medida.'),
 page('/contacto','Hablemos de tu proyecto','Cuéntanos qué quieres crear, mejorar o automatizar. Contacta con MUVORY Technologies.')
];
export const legacyPages=[{...pages.find(p=>p.path==='/portafolio/control-tower'),path:'/casos/control-tower',canonical:'/portafolio/control-tower'}];
const esc=value=>String(value).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function renderPage(template,p){
 const url=origin+(p.canonical||p.path);
 const tags=[
  '<link rel="canonical" href="'+esc(url)+'" />',
  '<meta property="og:url" content="'+esc(url)+'" />',
  '<meta property="og:locale" content="es_CL" />',
  '<meta name="twitter:card" content="summary" />'
 ].join('\n    ');
 return template
 .replace(/<title>.*?<\/title>/s,'<title>'+esc(p.title)+'</title>')
 .replace(/<meta name="description" content="[^"]*"\s*\/>/,'<meta name="description" content="'+esc(p.description)+'" />')
 .replace(/<meta property="og:title" content="[^"]*"\s*\/>/,'<meta property="og:title" content="'+esc(p.title)+'" />')
 .replace(/<meta property="og:description" content="[^"]*"\s*\/>/,'<meta property="og:description" content="'+esc(p.description)+'" />')
 .replace('</head>',tags+'\n  </head>');
}
export function renderSitemap(){
 return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+pages.map(p=>'  <url><loc>'+esc(origin+p.path)+'</loc></url>').join('\n')+'\n</urlset>\n';
}
