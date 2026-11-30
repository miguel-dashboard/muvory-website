import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {guideFor} from '../src/section-guide-data.js';
const read=file=>readFileSync(new URL('../src/'+file,import.meta.url),'utf8');
test('approved homepage does not get a guide; interior routes have distinct themes',()=>{
 assert.equal(guideFor('/'),null);
 assert.equal(guideFor('/portafolio/recruit').theme,'green');
 assert.equal(guideFor('/portafolio/ventas').theme,'amber');
 assert.equal(guideFor('/servicios/inteligencia-artificial').theme,'violet');
 assert.equal(guideFor('/portafolio/control-tower').theme,'blue');
 assert.deepEqual(guideFor('/casos/control-tower'),guideFor('/portafolio/control-tower'));
});
test('all guide steps have existing navigation targets',()=>{
 for(const [path,files] of [
 ['/servicios/software',['Services.jsx']],['/servicios',['Services.jsx']],
 ['/sectores/logistica',['Sectors.jsx']],['/sectores',['Sectors.jsx']],
 ['/portafolio/recruit',['Portfolio.jsx']],['/portafolio/ventas',['Portfolio.jsx']],
 ['/portafolio/control-tower',['ControlTowerCase.jsx']],['/portafolio',['Portfolio.jsx']]
 ]){
  const source=files.map(read).join('\n');
  for(const [anchor] of guideFor(path).steps)assert.ok(source.includes('id="'+anchor.slice(1)+'"'),path+' '+anchor);
 }
});
