import {readdir,readFile,writeFile} from 'node:fs/promises';import{createHash}from'node:crypto';
async function walk(dir,prefix=''){let out=[];for(const e of await readdir(dir,{withFileTypes:true})){const rel=prefix+e.name;if(e.isDirectory())out.push(...await walk(dir+'/'+e.name,rel+'/'));else if(e.name!=='sw.js')out.push(rel);}return out;}
const files=await walk('dist');let h=createHash('sha256');for(const f of files)h.update(await readFile('dist/'+f));const version='engineer-in-5-'+h.digest('hex').slice(0,12);
await writeFile('dist/sw.js',`const CACHE=${JSON.stringify(version)};const FILES=${JSON.stringify(['./',...files.map(f=>'./'+f)])};
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('engineer-in-5-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;event.respondWith(caches.match(event.request).then(hit=>hit||fetch(event.request).catch(()=>event.request.mode==='navigate'?caches.match('./index.html'):Response.error())));});`);
console.log('Offline precache:',files.length,'files;',version);
