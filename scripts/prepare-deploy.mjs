import { cp, mkdir, readdir, rm, access, readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { prepareStockPhotos } from './stock-photos.mjs';

const allowed = new Set(['.html','.css','.js','.png','.jpg','.jpeg','.webp','.svg','.ico','.avif','.woff','.woff2']);
await rm('dist',{recursive:true,force:true});
await mkdir('dist',{recursive:true});
async function copyPublic(source,target) {
  await mkdir(target,{recursive:true});
  for(const entry of await readdir(source,{withFileTypes:true})) {
    if(entry.isFile() && allowed.has(extname(entry.name))) await cp(join(source,entry.name),join(target,entry.name));
    // Only explicit public subdirectories are published. No Git metadata,
    // workflows, environment files, scripts or documentation enter dist.
    if(source==='.' && entry.isDirectory() && ['assets','en','vi'].includes(entry.name)) await copyPublic(entry.name,join(target,entry.name));
  }
}
await copyPublic('.','dist');
await prepareStockPhotos();
const pages=['','en/','vi/'].flatMap(prefix=>['index.html','gravur.html','smart-qr.html','growth-ai.html','events.html','photo-film.html','digital.html'].map(file=>prefix+file));
for(const file of [...pages,'chat.js','script.js','experience.js','studio-motion.js','craft.js','offer.js','styles.css','umbrella.css','studio.css','craft.css','datenschutz.html']) await access(join('dist',file));
for(const page of pages) {
  if(!(await readFile(join('dist',page),'utf8')).includes('src="/chat.js"')) throw new Error(`${page}: Chat-Einbindung fehlt.`);
}
for(const file of ['chat.js','script.js','experience.js','craft.js','studio-motion.js']) {
  const result=spawnSync(process.execPath,['--check',join('dist',file)],{stdio:'inherit'});
  if(result.status!==0)process.exit(result.status||1);
}
console.log('21 mehrsprachige Seiten inklusive Produktseiten und Chat für die Veröffentlichung vorbereitet.');
