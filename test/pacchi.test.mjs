// Ogni guerra-pacchetto rispetta il contratto di docs/PACCHI.md. Una sola: SOLO=roma node --test test/pacchi.test.mjs
import './tutto.mjs';
import test from 'node:test';import assert from 'node:assert/strict';
import {PACCHI} from '../www/js/pacchi.js';import {ERE} from '../www/js/ere.js';import * as E from '../www/js/engine.js';import {playRound} from './sim.mjs';
import {MAPPE,R,IDS,NAT,ORDER,U,TYPES,veste} from '../www/js/data.js';import {SCEN,OBJ,MODS,EPOCHE,SERA,setScenario} from '../www/js/modes.js';import {TEATRI} from '../www/js/teatri.js';import {CHI,CAR} from '../www/js/comandanti.js';import * as PP from '../www/js/people.js';
import {CARTE,MAZZI} from '../www/js/carte.js';import {shapes,FIGURE as U_,vst} from '../www/js/units.js';import {ICONE,BASE,RIQ} from '../www/js/vesti.js';import {setLang,T} from '../www/js/i18n.js';import {ART} from '../www/js/art.js';
const L=Object.values(PACCHI).filter(p=>!process.env.SOLO||process.env.SOLO.split(',').includes(p.id));
for(const p of L){
 test(`pacco ${p.id}: dati completi`,()=>{const s=SCEN[p.id],ns=Object.keys(p.naz);assert.ok(s&&s.th===p.id);assert.ok(EPOCHE[p.epoca].s.includes(p.id));assert.ok(Number.isFinite(p.data));assert.deepEqual([...p.teatro.ord].sort(),ns.sort());assert.deepEqual([...s.nat].sort(),ns);
  setScenario(p.id);assert.ok(s.cap?.AX&&s.cap?.AL&&s.capT);assert.ok(s.sp?.length>=2,'regole raccontate');if(s.breve){assert.equal(s.breve.length,s.sp.length);s.breve.forEach((x,k)=>x&&assert.ok(x.length<135&&x.length<s.sp[k].length,'frase breve '+x))}assert.ok(SERA.h[p.id]?.d6&&SERA.h[p.id]?.dcol,'vantaggio della partita in una sera');assert.ok(p.teatro.no.length||p.era==='futuro');
  for(const n of ns){assert.match(n,/^[A-Z]{3}$/);assert.equal(CHI[n]?.length,3,n);assert.ok(CAR[n],n);assert.equal(OBJ[n]?.length>0,true);assert.equal(MAZZI[n]?.length,6);assert.ok(R[NAT[n].cap].cap)}
  for(const i of IDS)assert.match(i,/^[a-z]{5}$/);
  const tr=IDS.filter(i=>!R[i].sea);assert.ok(tr.length>=22,'almeno 22 territori');assert.ok(tr.filter(i=>R[i].ind).length>=ns.length)});
 test(`pacco ${p.id}: ogni unità ha nome, figura e icona sue`,()=>{setScenario(p.id);for(const n of ORDER)for(const t of E.typesFor({round:99,cfg:{scen:p.id,mods:{units:1}},nat:{},reg:{},...E.newGame({scen:p.id,human:[],combat:'d6',mods:{units:1},seed:1})},n)){const f=vst(t,n);assert.ok(U_[f],`${n} ${t}: manca la figura ${f}`);assert.ok(shapes(t,n).length>1);if(f!==t){assert.ok(U[BASE[f]]?.k===U[t].k||U[f],`${f}: BASE`);assert.ok(ICONE[f]||ART[f]||U[f],`${f}: icona`);assert.ok(RIQ[f]||U[f],`${f}: riquadro`)}}});
 test(`pacco ${p.id}: testi in inglese e spagnolo`,async()=>{const S=new Set(),s=SCEN[p.id];setScenario(p.id);const g=E.newGame({scen:p.id,combat:'dcol',mods:Object.fromEntries(Object.keys(MODS).map(m=>[m,1])),human:[],victory:'vc',seed:11});
  for(const i of IDS){S.add(R[i].n);if(R[i].vc)S.add(R[i].vc)}for(const n of ORDER){S.add(NAT[n].n);CHI[n].forEach(x=>S.add(x));for(const k of MAZZI[n]){S.add(CARTE[k].t);S.add(CARTE[k].d)}OBJ[n].forEach(o=>S.add(o[0]))}
  for(const t of TYPES){S.add(U[t].n);if(U[t].h)S.add(U[t].h)}[s.n,s.d,s.t,s.capT,...s.sp.flat(),...(s.breve||[]).filter(Boolean),TEATRI[p.id].n,EPOCHE[p.epoca].n,EPOCHE[p.epoca].d,...Object.values(s.names)].forEach(x=>S.add(x));
  for(let k=0;k<9&&!g.over;k++){playRound(g);for(const l of g.log)S.add(l.t)}
  const C=[...S].filter(x=>typeof x==='string'&&x);for(const l of['en','es']){await setLang(l,false);const M=new Set();globalThis.SFmiss=(t,w)=>w&&M.add(t);C.forEach(T);globalThis.SFmiss=null;await setLang('it',false);assert.deepEqual([...M].slice(0,20),[],l)}});
}
test('pacchi: le epoche del menu hanno nome, date e testo',()=>{for(const k in EPOCHE){const e=EPOCHE[k];assert.ok(e.n&&e.y&&e.d&&e.c&&e.s.includes(e.m),k);for(const n of e.v)assert.ok(NAT[n],k)}});
