import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {join,resolve} from 'node:path';
import {pages,legacyPages,renderPage,renderSitemap,origin} from './site-metadata.mjs';

const dist=resolve('dist');
const template=await readFile(join(dist,'index.html'),'utf8');
for(const page of [...pages,...legacyPages]){
 const folder=join(dist,page.path.slice(1));
 await mkdir(folder,{recursive:true});
 await writeFile(join(folder,'index.html'),renderPage(template,page));
}
await writeFile(join(dist,'sitemap.xml'),renderSitemap());
await writeFile(join(dist,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
console.log('Generated '+(pages.length+legacyPages.length)+' HTML route entries and sitemap.');
