// Vista di una battaglia già iniziata: la stessa per chi gioca, per gli altri telefoni e per il tabellone.
// Contiene solo dati visibili a tutti: le posture non ci sono.
import {NAT,R,SIDE,U} from './data.js';import {roundel} from './art.js';import {svg} from './mapview.js';import {face,who} from './people.js';import {tray,trayHtml} from './dice.js';import {mount} from './scene.js';import {sfx} from './sound.js';import {vibra} from './agio.js';
export const model=(b,start,now,d6)=>({reg:b.reg,sea:b.sea?1:0,att:b.att,d6:d6?1:0,snow:0,s:start,m:now,c:Object.fromEntries(['AX','AL'].map(q=>[q,[...new Set(b.B[q].map(x=>x.n))]])),title:'',dice:[],hit:'',by:''});
// chi comanda: ritratto e nome di ogni nazione impegnata
export const heads=(L,alt)=>{L=L.filter(n=>NAT[n]);return L.length&&L[0]!=='NEU'?`<div class="hds">${L.map(n=>`<div>${face(n)}<span><b>${who(n)}</b><small>${NAT[n].n}</small></span></div>`).join('')}</div>`:`<small>${alt}</small>`};
export const colHtml=(m,q)=>`<div class="sd ${q}"><h3>${SIDE[q]}${m.att===q?', attacco':', difesa'}</h3>${heads(m.c[q],R[m.reg].n)}${Object.keys(m.s[q]).filter(t=>U[t]).map(t=>{const r=m.r?.[q]?.[t]|0,n=(m.m[q][t]||0)+r;return`<div class="ln ${n?'':'lost'}">${svg(t)}<span class="grow"><b>${n}</b> ${U[t].n}${r?`<br><small class="ris">${r===1?'1 cade dopo aver risposto':r+' cadono dopo aver risposto'}</small>`:''}${m.d6?`<br><small>${m.att===q?'attacco '+U[t].a:'difesa '+U[t].d}</small>`:''}</span></div>`}).join('')}</div>`;
const hitHtml=m=>`${m.by?`<b>${m.by}</b>${m.hit?': ':''}`:''}${m.hit}`;
// pronostici di chi guarda; a battaglia finita si vede chi ha indovinato
const bets=m=>m.bets?.length?`<p class="bets"><span>Pronostici</span>${m.bets.slice(0,8).map(([p,q,k])=>`<i class="${q==='AX'?'AX':'AL'} ${k===1?'ok':k===0?'ko':''}"><b translate="no">${p}</b> ${SIDE[q]||''}</i>`).join('')}</p>`:'';
export const battleHtml=(m,foot='')=>`<h2>${R[m.reg].n}</h2><canvas class="scn" aria-hidden="true"></canvas><p>${m.title}</p>${trayHtml(m.dice.length,m.th)}<p class="hit">${hitHtml(m)}</p>${bets(m)}<div class="bt">${colHtml(m,'AX')}${colHtml(m,'AL')}</div>${foot?`<div class="bar">${foot}</div>`:''}`;
// Mostra una fase: prima il lancio, poi l'esito. root: contenitore; draw(html): lo riempie. Ritorna il lancio, se c'è.
export function stage(root,draw,m,foot='',o={}){if(!m.dice.length){draw(battleHtml(m,foot));mount(root,m);root.tid=0;return null}
  const pre={...m,m:m.p||m.m,r:m.p?m.pr:m.r,hit:'',dice:m.dice};draw(battleHtml(pre,foot));mount(root,{...pre,dice:[]});root.tid=m.tid;const s=tray(root,m,o);
  s.done.then(()=>{if(root.tid!==m.tid||!root.querySelector('canvas.dc'))return;const h=root.querySelector('.hit'),b=root.querySelector('.bt');if(h)h.innerHTML=hitHtml(m);if(b)b.innerHTML=colHtml(m,'AX')+colHtml(m,'AL');mount(root,m);if(m.nk){vibra('forte');sfx('nuke')}});return s}
