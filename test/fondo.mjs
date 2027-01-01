// iPhone, gioco aperto dalla schermata Home con la pagina accorciata di 48 punti: sfondi fino in fondo, pulsanti raggiungibili
import http from 'node:http';import fs from 'node:fs';import {createRequire} from 'node:module';const {chromium,devices}=createRequire(import.meta.url)('playwright');
const R=new URL('../www/',import.meta.url).pathname,D=process.argv[2],M={js:'text/javascript',css:'text/css',html:'text/html'},err=[];
const s=http.createServer((q,r)=>{const f=q.url.split('?')[0].slice(1)||'index.html';fs.readFile(R+f,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':M[f.split('.').pop()]||'application/octet-stream'});r.end(b)})}).listen(0);await new Promise(r=>s.once('listening',r));const U=`http://localhost:${s.address().port}/`;
const b=await chromium.launch(),x=await b.newContext({...devices['iPhone 11'],viewport:{width:414,height:848},screen:{width:414,height:896},deviceScaleFactor:1,locale:'it-IT',serviceWorkers:'block'}),p=await x.newPage();p.setDefaultTimeout(12000);p.on('pageerror',e=>err.push(e.message));
await p.addInitScript(()=>{Object.defineProperty(navigator,'standalone',{value:true});if(origin==='null')return;localStorage.setItem('settefronti.tut','1');sessionStorage.setItem('settefronti.visto','1');localStorage.setItem('settefronti.berlino.guida','1');localStorage.setItem('settefronti.ardenne.guida','1')});
const c=async a=>{await p.locator(`[data-a="${a}"]`).first().click();await p.waitForTimeout(700)};
const vedi=async(n,su)=>{await p.waitForTimeout(500);const r=await p.evaluate(su=>{const v=e=>e&&!e.hidden&&e.getClientRects().length,L=su.map(q=>[q,document.querySelector(q)]).map(([q,e])=>[q,v(e)?Math.round(e.getBoundingClientRect().bottom):null]);
  const fuori=[...document.querySelectorAll('button')].filter(e=>{const r=e.getBoundingClientRect();if(!r.width||r.top>innerHeight-4||r.bottom<=innerHeight+1)return false;for(let q=e.parentElement;q;q=q.parentElement)if(q.scrollHeight>q.clientHeight+2&&/auto|scroll/.test(getComputedStyle(q).overflowY))return false;return true}).map(e=>e.textContent.slice(0,20));
  return{L,fuori,g:document.documentElement.style.getPropertyValue('--g'),col:document.documentElement.style.backgroundColor}},su);
  if(r.g!=='48px')err.push(n+': striscia non misurata '+r.g);for(const [q,y] of r.L)if(y!==896)err.push(`${n}: ${q} arriva a ${y}, non a 896`);if(r.fuori.length)err.push(n+': pulsanti fuori: '+r.fuori);if(!r.col&&!n.startsWith('scelta'))err.push(n+': colore non trovato');console.log(n,JSON.stringify(r));if(D)await p.screenshot({path:`${D}/${n}.png`})};
try{await p.goto(U);await p.waitForSelector('[data-a=gioca]');await vedi('menu',['#full','.cop']);
  await c('gioca');await vedi('epoche',['#full']);await c('ep:ww');await vedi('mappe',['#full']);await c('z:1942');await vedi('nuova',['#full']);
  await c('new');await p.waitForFunction(()=>SF.g?.round===1&&document.querySelector('#full').hidden);await p.waitForTimeout(1500);await vedi('partita',['#map','#sheet']);
  await p.locator('#bmenu').click();await vedi('situazione',['#full']);
  await p.goto(U);await p.waitForSelector('[data-a=opzioni]');await p.waitForTimeout(500);await c('opzioni');await vedi('impostazioni',['#full']);
  for(const h of['','#ardenne','#gallipoli','#midway','#kippur','#arnhem','#jutland','#iwojima']){await p.goto('about:blank');await p.goto(U+'tattica.html'+h);await p.waitForSelector('[data-a="lato:R"]');await vedi('scelta'+h.slice(1),['#s','#m']);await c('lato:R');await p.waitForFunction(()=>BT.g&&!BT.occ);await vedi('battaglia'+h.slice(1),['#m','#p'])}
  // in Safari normale non cambia nulla
  const y=await b.newContext({...devices['iPhone 11'],locale:'it-IT',serviceWorkers:'block'}),q=await y.newPage();await q.goto(U);await q.waitForSelector('#full:not([hidden])');if(await q.evaluate(()=>document.documentElement.style.getPropertyValue('--g')||document.documentElement.style.backgroundColor))err.push('la pagina normale è cambiata');
}catch(e){err.push(e.message.slice(0,300))}
console.log(err.length?'ERRORI: '+err.join('\n  '):'OK');await b.close();s.close();process.exit(err.length?1:0);
