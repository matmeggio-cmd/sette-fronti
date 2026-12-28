// Teatri nuovi: dati coerenti, regole proprie e ritorno alla mappa del mondo.
import test from 'node:test';import assert from 'node:assert/strict';
import * as E from '../www/js/engine.js';import {playRound} from './sim.mjs';
import {MAPPE,MAP,R,IDS,NAT,ORDER,VC,U} from '../www/js/data.js';import {SCEN,OBJ,MODS,setScenario} from '../www/js/modes.js';import {TEATRI,DOTI} from '../www/js/teatri.js';
import {IND} from '../www/js/indole.js';import {ROUND} from '../www/js/art.js';import {shapes,box} from '../www/js/units.js';import * as Z from '../www/js/regole.js';import {viewFor} from '../www/js/view.js';
const N=Object.entries(SCEN).filter(([,s])=>s.th),mods=Object.fromEntries(Object.keys(MODS).map(m=>[m,1]));
const g0=(scen,o={})=>E.newGame({scen,combat:'dcol',mods:{},human:[],victory:'vc',seed:5,...o});
test('teatri: regioni e nazioni non si ripetono tra le mappe',()=>{const s=new Set();let k=0;for(const m in MAPPE){for(const i of Object.keys(R).filter(i=>MAPPE[m].ids.includes(i))){s.add(i)}k+=MAPPE[m].ids.length}assert.equal(s.size,k);const o=Object.values(TEATRI).flatMap(t=>t.ord);assert.equal(new Set(o).size,o.length)});
for(const [id,s] of N)test(`teatro ${id}: mappa, nazioni e scenario completi`,()=>{const g=g0(id,{mods});assert.equal(MAP.th,s.th);assert.deepEqual([...ORDER].sort(),[...s.nat].sort());
  for(const i of IDS){assert.ok(R[i].n,i);assert.ok(R[i].adj.length,i+' isolata');for(const j of R[i].adj)assert.ok(R[j].adj.includes(i),`${i}-${j}`);for(const n in g.reg[i].u)if(n!=='NEU')for(const t in g.reg[i].u[n])if(E.cnt(g.reg[i].u[n]))assert.equal(U[t].k==='N',!!R[i].sea&&U[t].k==='N',`${i} ${n} ${t}`)}
  for(const n of ORDER){assert.ok(IND[n]?.b,n);assert.ok(ROUND[n],n);assert.ok(DOTI[n]?.length&&OBJ[n]?.length,n);assert.equal(g.reg[NAT[n].cap].own,n,n+' senza capitale');for(const t in U)assert.ok(shapes(t,n).length&&box(t,n).length===4,t+n)}
  assert.ok(VC.length>=s.vc.AX&&VC.length>=s.vc.AL);assert.ok(R[s.focus])});
for(const [id] of N)test(`teatro ${id}: partite intere senza errori`,()=>{for(const combat of['dcol','d6']){const g=g0(id,{mods,combat,seed:31});for(let v=null,k=0;!v&&k++<12;){v=playRound(g);assert.ok(JSON.stringify(viewFor(g)).length);for(const i of IDS)for(const n in g.reg[i].u)for(const t in g.reg[i].u[n])for(const c of[g.reg[i].u[n][t]].flat())assert.ok(c>=0)}assert.ok(g.over)}});
test('teatri: tornando alla seconda guerra mondiale tutto è come prima',()=>{setScenario('1942');const a=[IDS.length,ORDER.join(),VC.length,U.par.n,U.arm.n].join('|');setScenario('viet');assert.notEqual([IDS.length,ORDER.join(),VC.length,U.par.n,U.arm.n].join('|'),a);setScenario('1942');assert.equal([IDS.length,ORDER.join(),VC.length,U.par.n,U.arm.n].join('|'),a)});
test('Grande Guerra: le trincee nascono dopo due round e i carri arrivano dal quarto',()=>{const g=g0('1914');assert.equal(Z.trincee(g,'gren'),false);g.round=3;assert.equal(Z.trincee(g,'gren'),true);Z.preso(g,'gren','WFR','WGE');assert.equal(Z.trincee(g,'gren'),false);assert.equal(TEATRI.gg.dal.arm,4)});
test('Corea: la Cina entra in guerra se cade Pyongyang',()=>{const g=g0('corea');assert.ok(E.atPeace(g,'KRC'));Z.preso(g,'knpy','KRA','KRN');assert.ok(!E.atPeace(g,'KRC'))});
test('Guerra fredda: a 1 perde chi ha conquistato di più',()=>{const g=g0('fredda');assert.equal(g.sp.def.v,5);let r=null;for(let k=0;k<4;k++){Z.preso(g,'fddr','CUS','CPW');r=Z.fine(g)}assert.equal(g.sp.def.v,1);assert.equal(r.w,'AX');const h=g0('fredda');h.sp.def.v=3;Z.fine(h);assert.equal(h.sp.def.v,4)});
test('Vietnam: guerriglia, sentiero e proteste',()=>{const g=g0('viet'),a=g.nat.VNC.mat;Z.round(g);assert.equal(g.nat.VNC.mat-a,Z.SENT.length);g.round=5;const s=g.nat.VNA.stress;Z.round(g);assert.equal(g.nat.VNA.stress,s+1);assert.ok(g.log.some(l=>/Guerriglia/.test(l.t)))});
test('Normandia: sorpresa, riserve, porti artificiali e batterie',()=>{const g=g0('normandia');assert.equal(E.maxOrders(g,'OGE'),4);assert.equal(E.maxOrders(g,'OUS'),9);
  assert.ok(!Object.values(E.dests(g,'OGE','zche','L',{inf:1})).includes('imbarco'));assert.ok(Object.values(E.dests(g,'OUK','zpsm','L',{inf:1})).includes('imbarco'));assert.equal(E.dests(g,'OUS','yut','L',{inf:1}).zuta,'sbarco');
  assert.deepEqual(R.zpld.adj.filter(i=>R[i].sea).sort(),['yma','yut']);assert.deepEqual(R.zpsm.adj.filter(i=>R[i].sea).sort(),['yma','yse']);
  // da ogni porto inglese gli aerei arrivano alle spiagge
  assert.ok(E.dests(g,'OUS','zpld','A',{ftr:1}).zoma);assert.ok(E.dests(g,'OUK','zpsm','A',{ftr:1}).zswo);
  g.round=2;assert.equal(E.maxOrders(g,'OGE'),9);const a=g.reg.zber.u.OGE.arm;Z.round(g);assert.equal(g.reg.zber.u.OGE.arm,a+2);
  const m=()=>g.nat.OUS.mat;g.round=6;let x=m();Z.round(g);assert.equal(m(),x);for(const i of['zoma','zgol']){g.reg[i].own='OUS';g.reg[i].u={OUS:{inf:1}}}x=m();Z.round(g);assert.equal(m(),x+2);
  E.add(g,'zhav','OUK','inf',3);g.landed={zhav:{yse:1}};assert.ok(E.createBattle(g,'zhav').notes.some(t=>/-4 dadi: batterie costiere/.test(t)))});
test('Normandia: a tempo scaduto con gli obiettivi vince chi difende; la Resistenza colpisce solo i tedeschi',()=>{const g=g0('normandia',{victory:'cap'});g.round=10;g.phase=7;assert.equal(E.endRound(g),'AX');
  for(let s=1;s<60;s++){const h=g0('normandia',{seed:s,mods:{ev:1}});h.nx='partigiani';h.phase=7;h.round=2;E.endRound(h);if(h.ev==='partigiani'&&h.sab)for(const i of Object.keys(h.sab))assert.equal(h.reg[i].own,'OGE')}});
test('Normandia: crateri dove si combatte',()=>{const g=g0('normandia');const n=Object.keys(g.sp.cr).length;playRound(g);assert.ok(Object.keys(g.sp.cr).length>n);for(const v of Object.values(viewFor(g,[]).sp.cr))assert.ok(v[0]<=6)});
