import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pages,legacyPages,renderPage,renderSitemap,origin} from '../scripts/site-metadata.mjs';
import {services} from '../src/services-data.js';
import {sectors} from '../src/sectors-data.js';
const template=readFileSync(new URL('../index.html',import.meta.url),'utf8');
test('all commercial destinations are in the sitemap exactly once',()=>{
 const paths=pages.map(p=>p.path);
 assert.equal(new Set(paths).size,paths.length);
 for(const path of ['/', '/portafolio', '/portafolio/control-tower','/portafolio/recruit','/portafolio/ventas','/contacto','/nosotros','/experience','/inteligencia-artificial',...services.map(s=>'/servicios/'+s.slug),...sectors.map(s=>'/sectores/'+s.slug)])assert.ok(paths.includes(path),path);
 const sitemap=renderSitemap();
 for(const path of paths)assert.ok(sitemap.includes('<loc>'+origin+path+'</loc>'));
 assert.doesNotMatch(sitemap,/casos\/control-tower/);
});
test('each static entry has distinct metadata and retains the SPA mount',()=>{
 for(const p of [...pages,...legacyPages]){
  assert.ok(p.description&&p.description.length>30,p.path);
  const html=renderPage(template,p);
  assert.ok(html.includes('rel="canonical" href="'+origin+(p.canonical||p.path)+'"'));
  assert.ok(html.includes('property="og:url"'));
  assert.ok(html.includes('id="root"'));
  assert.equal((html.match(/rel="canonical"/g)||[]).length,1);
 }
 assert.match(renderPage(template,pages.find(p=>p.path==='/portafolio/recruit')),/MR&amp;B Recruit/);
});
