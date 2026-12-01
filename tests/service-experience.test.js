import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=file=>readFileSync(new URL('../src/'+file,import.meta.url),'utf8');
test('each service has an independent interactive experience',()=>{
 const source=read('ServiceExperience.jsx');
 for(const view of ['Software','Automation','Intelligence','Analytics','WebPlatform'])assert.match(source,new RegExp('function '+view+'\\('));
 for(const control of ['Filtrar actividades','Ejecutar flujo','Ver respuesta','Periodo del panel','Vista del dispositivo'])assert.ok(source.includes(control),control);
 assert.match(source,/Respuestas predefinidas; sin conexión a una IA en vivo/);
 assert.match(source,/datos de ejemplo/);
 assert.doesNotMatch(source,/\bfetch\s*\(|localStorage|sessionStorage|XMLHttpRequest/);
 assert.match(read('Services.jsx'),/<ServiceExperience service=\{service\}/);
 assert.match(read('Services.jsx'),/sv-method-strip/);
});
test('visual changes are scoped to service pages and support motion preferences',()=>{
 const css=read('service-experience.css');
 for(const slug of ['automatizacion','inteligencia-artificial','datos','plataformas'])assert.ok(css.includes('.sx-'+slug));
 assert.match(css,/prefers-reduced-motion/);
 assert.doesNotMatch(css,/\.hero-cinematic|\.muvory-home-hub|\.cinema-original-orb/);
});
