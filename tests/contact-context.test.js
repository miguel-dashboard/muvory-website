import test from 'node:test';
import assert from 'node:assert/strict';
import {contactHref,readContactOrigin} from '../src/contact-context.js';
import {submitContactWeb3Forms} from '../src/contact.js';
import {readFileSync} from 'node:fs';
test('contact links carry only known commercial entry points',()=>{
 for(const [path,chapter,expected] of [
 ['/servicios/software',null,'Software a medida'],
 ['/servicios/plataformas',null,'Desarrollo web'],
 ['/sectores/logistica',null,'Necesito orientación'],
 ['/portafolio/recruit',null,'Software a medida'],
 ['/casos/control-tower',null,'Software a medida'],
 ['/experience','datos','Dashboards y analítica']
 ]){
  const url=new URL(contactHref(path,chapter),'https://muvory.cl');
  assert.equal(url.pathname,'/contacto');
  assert.equal(readContactOrigin(url.search).service,expected);
 }
 assert.equal(contactHref('/'),'/contacto');
 assert.equal(contactHref('/servicios/unknown'),'/contacto');
 assert.equal(readContactOrigin('?origen=__proto__'),null);
 assert.equal(readContactOrigin('?origen=personal-data'),null);
});
test('form includes editable preselection and prevents duplicate send',()=>{
 const jsx=readFileSync(new URL('../src/ContactForm.jsx',import.meta.url),'utf8');
 assert.match(jsx,/value=\{service\}/);
 assert.match(jsx,/if\(sending.current\)return/);
 assert.match(jsx,/finally \{sending.current=false/);
 assert.match(jsx,/setOrigin\(null\)/);
});
test('provider receives optional commercial origin with explicit form submission',async()=>{
 let payload;
 await submitContactWeb3Forms('test-public-key',{origen:'MR&B Recruit',nombre:'Ejemplo'},async(url,options)=>{payload=JSON.parse(options.body);return {ok:true,json:async()=>({success:true})};});
 assert.equal(payload.origen,'MR&B Recruit');
});
