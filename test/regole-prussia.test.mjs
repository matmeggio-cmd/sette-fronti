// Le regole della guerra franco-prussiana, una prova per ciascuna.
import './tutto.mjs';
import test from 'node:test';import assert from 'node:assert/strict';import * as E from '../www/js/engine.js';import {CARTE} from '../www/js/carte.js';import {playRound} from './sim.mjs';import {R} from '../www/js/data.js';
import {noteDi,statoDi,chiuso} from '../www/js/regole.js';
const nuova=(o={})=>E.newGame({human:[],scen:'prussia',combat:'d6',victory:'vc',seed:5,...o}),vuota=g=>{for(const i in g.reg)g.reg[i].u={};return g};
const pronta=()=>{const g=nuova();E.phaseEconomy(g);E.turnOrder(g);E.launchCarriers(g);return vuota(g)},note=(g,i)=>E.createBattle(g,i).notes.join(' '),combatti=(g,i)=>{for(const _ of E.runBattle(g,E.createBattle(g,i)));};
const vicini=i=>R[i].adj.filter(j=>!R[j].sea),terra=(g,i,n)=>E.cnt(E.units(g,i,n),'L'),fanti=(g,i,n)=>E.units(g,i,n).inf||0;
// toglie a chi difende k territori attorno alla fortezza
const stringi=(g,i,k,n)=>{vicini(i).filter(j=>!['DPR','DBA'].includes(g.reg[j].own)).slice(0,k).forEach(j=>g.reg[j].own=n)},ostili=(g,i)=>vicini(i).filter(j=>['DPR','DBA'].includes(g.reg[j].own)).length;
test('fortezze: chi difende Parigi, Metz o Belfort lancia 4 dadi in più, un campo aperto no',()=>{
 const g=pronta();for(const i of['fppar','fpmet','fpbel','fpnan']){E.add(g,i,'DRE','inf',3);E.add(g,i,'DPR','inf',4)}
 for(const i of['fppar','fpmet','fpbel'])assert.match(note(g,i),/fortezza/,i);assert.doesNotMatch(note(g,'fpnan'),/fortezza/)});
test('fortezze: la difesa vale anche per i tedeschi che le hanno prese',()=>{const g=pronta();g.reg.fpmet.own='DPR';E.add(g,'fpmet','DPR','inf',3);E.add(g,'fpmet','DRE','inf',4);assert.match(note(g,'fpmet'),/fortezza/)});
test('assedio: con 3 territori vicini nemici la fortezza è chiusa e perde 2 unità a round',()=>{
 const g=vuota(nuova());E.add(g,'fppar','DRE','inf',5);E.add(g,'fppar','DRE','bun',1);stringi(g,'fppar',2,'DPR');assert.equal(ostili(g,'fppar'),2);assert.equal(chiuso(g,'fppar'),false);g.round=3;E.phaseEconomy(g);assert.equal(fanti(g,'fppar','DRE'),5,'con 2 vicini nemici nessuno ha fame');
 stringi(g,'fppar',1,'DBA');assert.equal(ostili(g,'fppar'),3);assert.equal(chiuso(g,'fppar'),true);assert.equal(E.yieldOf(g,'fppar',2),0);g.round=5;E.phaseEconomy(g);assert.equal(fanti(g,'fppar','DRE'),3);assert.match(g.log.at(-1).t+g.log.map(l=>l.t).join(' '),/Assedio di Parigi: 2 unità/);
 g.round=7;E.phaseEconomy(g);g.round=9;E.phaseEconomy(g);assert.equal(fanti(g,'fppar','DRE'),0);assert.equal(E.units(g,'fppar','DRE').bun,1,'le ridotte non si arrendono');assert.equal(g.reg.fppar.own,'DRE','la fame non fa cambiare padrone')});
test('assedio: se un esercito riapre la strada, la fortezza torna a vivere',()=>{const g=vuota(nuova());stringi(g,'fpmet',2,'DPR');assert.equal(chiuso(g,'fpmet'),true);g.reg.fpnan.own='DRE';g.reg.fpver.own='DRE';g.reg.fpstr.own='DRE';assert.equal(chiuso(g,'fpmet'),false)});
test('nodi ferroviari: 1 fanteria nei round pari, solo se collegati a una capitale',()=>{
 const N=['fpstr','fpnan','fpcha','fporl','fpdig','fpfra'],g=vuota(nuova());g.round=3;E.phaseEconomy(g);for(const i of N)assert.equal(fanti(g,i,g.reg[i].own),0,'round dispari '+i);
 g.round=4;E.phaseEconomy(g);for(const i of N)assert.equal(fanti(g,i,g.reg[i].own),1,i);
 const h=vuota(nuova());for(const j of vicini('fpstr'))h.reg[j].own='DPR';h.round=4;E.phaseEconomy(h);assert.equal(fanti(h,'fpstr','DRE'),0,'isolato: nessun treno');h.reg.fpnan.own='DPR';assert.ok(noteDi(h,'fpnan').some(n=>/round pari/.test(n[1])),'il nodo serve chi lo tiene')});
test('mobilitazione: nel primo round la Francia ha 2 ordini in meno',()=>{const g=nuova(),q=n=>E.maxOrders(g,n);g.round=1;const a=q('DRE'),b=q('DPR');g.round=2;assert.equal(q('DRE')-a,2);assert.equal(q('DPR')-b,0)});
test('Repubblica: alla seconda città perduta nascono 9 fanterie, una volta sola',()=>{
 const g=pronta();for(const n of['DRE','DLO'])g.nat[n].stress=7;const prendi=i=>{E.add(g,i,'DPR','inf',9);combatti(g,i);assert.equal(g.reg[i].own,'DPR',i)};
 prendi('fpsed');assert.ok(!g.sp.rep);const st=n=>g.nat[n].stress,a=st('DRE'),b=st('DLO');prendi('fpstr');assert.equal(g.sp.rep,g.round);for(const i of['fptou','fplio','fplil'])assert.equal(fanti(g,i,'DLO'),3,i);assert.ok(st('DRE')<a,'il sollievo vale più della sconfitta');assert.equal(st('DLO'),b-6);
 prendi('fpmet');assert.equal(fanti(g,'fptou','DLO'),3,'la seconda volta non arriva nessuno')});
test('carta dei topi in vetrina: solo contro una fortezza assediata',()=>{const g=vuota(nuova()),C=CARTE.fpfame;E.add(g,'fpmet','DRE','inf',4);const m=C.mete(g,'DPR');stringi(g,'fpmet',3,'DPR');assert.ok(C.mete(g,'DPR').includes('fpmet'));assert.ok(!m.includes('fppar'));C.do(g,'DPR','fpmet');assert.equal(fanti(g,'fpmet','DRE'),2)});
test('ogni regola scatta davvero nelle partite dell’IA',()=>{const c={fame:0,rep:0,treni:0,parigi:0};for(let s=0;s<24;s++){const g=nuova({seed:s*7919+1,victory:s%2?'vc':'cap'});for(let k=0,v=null;!v&&k<10;k++)v=playRound(g);const T=g.log.map(l=>l.t).join('\n');c.fame+=/per fame/.test(T);c.rep+=/nasce la Repubblica/.test(T);c.treni+=/Riservisti in treno/.test(T);c.parigi+=/Assedio di Parigi/.test(T)}
 assert.ok(c.fame>=12&&c.rep>=8&&c.treni===24&&c.parigi>=1,JSON.stringify(c))});
test('note e situazione raccontano lo stato delle regole',()=>{const g=nuova();for(const i of['fppar','fpmet','fpstr','fpfra','fpsed'])assert.ok(noteDi(g,i).length,i);assert.equal(noteDi(g,'fprou').length,0);assert.equal(statoDi(g).length,3)});
test('l’IA tedesca stringe Parigi: assediata in almeno un terzo delle partite',()=>{let k=0;for(let s=0;s<15;s++){const g=nuova({seed:s*7919+1});let b=0;while(!g.over&&g.round<12){playRound(g);if(chiuso(g,'fppar')&&['DRE','DLO'].includes(g.reg.fppar.own))b=1}k+=b}assert.ok(k>=5,`Parigi assediata in ${k} partite su 15`)});
