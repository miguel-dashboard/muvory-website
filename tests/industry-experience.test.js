import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=file=>readFileSync(new URL('../src/'+file,import.meta.url),'utf8');
test('each industry has a distinct interactive experience',()=>{
 const source=read('IndustryExperience.jsx');
 for(const name of ['Legal','Logistics','Retail'])assert.match(source,new RegExp('function '+name+'\\('));
 for(const action of ['Vista del expediente','Registrar demora','Avanzar despacho','Seleccionar producto','+ Recepción'])assert.ok(source.includes(action),action);
 assert.match(source,/datos de ejemplo/);
 assert.doesNotMatch(source,/\bfetch\s*\(|localStorage|sessionStorage|XMLHttpRequest/);
 assert.match(read('Sectors.jsx'),/<IndustryExperience sector=\{sector\}/);
 assert.match(read('Sectors.jsx'),/id="otros-sectores"/);
});
test('industry visual treatments respect responsive and reduced-motion preferences',()=>{
 const css=read('industry-experience.css');
 assert.match(css,/\.ix-route/);
 assert.match(css,/\.ix-retail/);
 assert.match(css,/prefers-reduced-motion/);
 assert.doesNotMatch(css,/\.hero-cinematic|\.muvory-home-hub|\.cinema-original-orb/);
});
