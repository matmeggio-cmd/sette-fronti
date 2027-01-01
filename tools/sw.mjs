// Genera www/sw.js: elenco dei file e versione ricavata dal loro contenuto. Uso: npm run sw (dopo ogni modifica a www/)
import fs from 'node:fs';import path from 'node:path';import {createHash} from 'node:crypto';
const W=new URL('../www/',import.meta.url).pathname;
let versione='';export const makeVersione=()=>{make();return`// Generato da tools/sw.mjs: non modificare a mano\nexport const VERSIONE='${versione}';\n`};
export function make(){const L=[];const walk=d=>{for(const e of fs.readdirSync(d,{withFileTypes:true})){const f=path.join(d,e.name);if(e.isDirectory())walk(f);else{const r=path.relative(W,f);if(r!=='sw.js'&&!r.endsWith('.txt')&&!e.name.startsWith('.'))L.push(r)}}};walk(W);L.sort();
  const h=createHash('sha256');for(const f of L)if(f!=='js/versione.js')h.update(f+'\0').update(fs.readFileSync(W+f));const v=h.digest('hex').slice(0,12);
  // la pagina confronta questo file prima di aprire una guerra (js/carica.js)
  versione=v;const dopo=f=>/^audio\/suoni_/.test(f)||/^audio\/.*_(gg|vn|kr|gf|antica|medio|giappone|imperi|fantasy|futuro|zombi)\.mp3$/.test(f);
  return`// Generato da tools/sw.mjs: non modificare a mano
const V='sette-fronti-${v}',F=${JSON.stringify(['./',...L.filter(f=>f!=='index.html'&&!dopo(f))])};
// 'reload' evita che la cache del browser mescoli file di versioni diverse
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'}))))));
// la versione nuova subentra quando il gioco viene chiuso e riaperto, oppure se chi gioca lo chiede dal menu e non ci sono altre schermate aperte
self.addEventListener('message',e=>{if(e.data==='subentra')e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length>1?e.ports[0]?.postMessage('altre'):self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('sette-fronti-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(caches.open(V).then(async c=>await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'&&await c.match('./'))||fetch(e.request).then(r=>{
    // la musica delle altre guerre si scarica la prima volta che si gioca quella guerra, poi resta
    if(r.ok&&r.status===200&&/\\/audio\\/[^/]+\\.mp3$/.test(u.pathname))e.waitUntil(c.put(e.request,r.clone()).catch(()=>{}));return r})))});
`}
if(process.argv[1]===new URL(import.meta.url).pathname){fs.writeFileSync(W+'sw.js',make());fs.writeFileSync(W+'js/versione.js',makeVersione());console.log('www/sw.js aggiornato')}
