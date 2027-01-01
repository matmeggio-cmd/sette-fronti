// Le regole del Giappone dei samurai, una prova per ciascuna.
import './tutto.mjs';
import test from 'node:test';import assert from 'node:assert/strict';import * as E from '../www/js/engine.js';import {CARTE} from '../www/js/carte.js';import {playRound} from './sim.mjs';
import {noteDi,statoDi} from '../www/js/regole.js';
const nuova=(o={})=>E.newGame({human:[],scen:'samurai',combat:'d6',victory:'vc',seed:5,...o}),vuota=g=>{for(const i in g.reg)g.reg[i].u={};return g};
const terra=(g,i,n)=>E.cnt(g.reg[i].u[n]||{},'L'),note=(g,i)=>E.createBattle(g,i).notes.join(' '),assalta=(g,i)=>{for(const _ of E.runBattle(g,E.createBattle(g,i)));};
const pronta=()=>{const g=nuova();E.phaseEconomy(g);E.turnOrder(g);E.launchCarriers(g);return vuota(g)};
test('mura: +4 dadi al primo assalto, +2 al secondo, poi nulla; un round di pace le ripara',()=>{
 const g=pronta();for(const [k,d] of[[0,'+4'],[1,'+2'],[2,null]]){g.reg.sjmin.u={};E.add(g,'sjmin','JTY','inf',9);E.add(g,'sjmin','JTO','inf',1);const t=note(g,'sjmin');if(d)assert.ok(t.includes(d)&&/mura del castello/.test(t),t);else assert.doesNotMatch(t,/mura/);assalta(g,'sjmin');assert.equal(g.sp.mura.sjmin[0],k+1)}
 vuota(g);g.round++;E.phaseEconomy(g);assert.ok(g.sp.mura.sjmin,'il round dopo la breccia resta');g.round++;E.phaseEconomy(g);assert.ok(!g.sp.mura.sjmin);
 E.add(g,'sjech','JTY','inf',3);E.add(g,'sjech','JTO','inf',3);assert.doesNotMatch(note(g,'sjech'),/mura/)});
test('onore: assalto respinto a chi difende, castello preso a chi attacca',()=>{
 const g=pronta();E.add(g,'sjmin','JTY','inf',12);E.add(g,'sjmin','JTO','inf',1);assalta(g,'sjmin');assert.deepEqual(g.sp.on,{AX:1,AL:0});
 const h=pronta();E.add(h,'sjmin','JTO','inf',3);E.capture(h,'sjmin','JTO');assert.equal(h.reg.sjmin.own,'JTO');assert.deepEqual(h.sp.on,{AX:0,AL:1});E.add(h,'sjech','JTO','inf',3);E.capture(h,'sjech','JTO');assert.deepEqual(h.sp.on,{AX:0,AL:1},'Echizen non ha un grande castello')});
test('clan incerti: tradisce il più debole dello schieramento con meno onore, con le sue truppe',()=>{
 const base=(on,round=3)=>{const g=vuota(nuova());g.round=round;g.sp.on=on;for(const [i,n,k] of[['sjchi','JMO',2],['sjizu','JMO',3],['sjawa','JTY',4],['sjkag','JTO',1],['sjhit','JTO',4],['sjise','JTO',4]])E.add(g,i,n,'inf',k);E.phaseEconomy(g);return g};
 let g=base({AX:0,AL:2});assert.equal(g.reg.sjchi.own,'JTO');assert.equal(terra(g,'sjchi','JTO'),2);assert.equal(terra(g,'sjchi','JMO'),0);assert.equal(g.reg.sjizu.own,'JMO','uno solo per volta');assert.equal(g.reg.sjkag.own,'JTO');
 g=base({AX:2,AL:0});assert.equal(g.reg.sjkag.own,'JTY');assert.equal(terra(g,'sjkag','JTY'),1);
 g=base({AX:1,AL:1});assert.equal(g.reg.sjchi.own,'JMO','pari onore');g=base({AX:0,AL:2},4);assert.equal(g.reg.sjchi.own,'JMO','round senza prova');
 g=vuota(nuova());g.round=3;g.sp.on={AX:0,AL:1};for(const i of['sjchi','sjizu','sjawa'])E.add(g,i,'JMO','inf',4);E.phaseEconomy(g);for(const i of['sjchi','sjizu','sjawa'])assert.notEqual(g.reg[i].own,'JTO','con 4 unità resta fedele')});
test('Tokaido: due tappe, fino a 4 unità, solo se quella in mezzo è libera',()=>{
 const g=pronta(),d=(n,i,u)=>E.dests(g,n,i,'L',u);E.add(g,'sjmik','JTO','inf',6);E.add(g,'sjise','JTO','inf',6);
 E.add(g,'sjsag','JTO','inf',2);g.reg.sjsur.own='JTY';assert.notEqual(d('JTO','sjsag',{inf:2}).sjmik,'galleria','Suruga è nemica');g.reg.sjsur.own='JTO';assert.equal(d('JTO','sjowa',{inf:4}).sjomi,'galleria');assert.notEqual(d('JTO','sjowa',{inf:5}).sjomi,'galleria');
 E.add(g,'sjise','JTY','inf',1);assert.notEqual(d('JTO','sjowa',{inf:4}).sjomi,'galleria','nemici a Ise');
 g.reg.sjise.u={};E.add(g,'sjowa','JTO','inf',3);const r=E.execOrder(g,'JTO',{k:'L',from:'sjowa',to:'sjomi',u:{inf:3}});assert.ok(r.ok,r.why);assert.equal(terra(g,'sjomi','JTO'),3)});
test('carte: le lettere danno onore, l’argento chiede Izumo',()=>{const g=nuova();CARTE.sjletter.do(g,'JTO');assert.equal(g.sp.on.AL,1);assert.ok(CARTE.sjargent.se(g,'JMO'));g.reg.sjizu.own='JTO';assert.ok(!CARTE.sjargent.se(g,'JMO'))});
test('in dieci partite dell’IA i clan tradiscono e i castelli cadono',()=>{let t=0,c=0;for(let s=0;s<10;s++){const g=nuova({seed:s*7919+1});for(let k=0;k<10&&!g.over;k++)playRound(g);t+=Object.keys(g.sp.tr).length;c+=g.sp.on.AX+g.sp.on.AL}assert.ok(t>=5&&c>=40,`${t} ${c}`)});
test('note e situazione raccontano lo stato delle regole',()=>{const g=nuova();for(const i of['sjmin','sjchi','sjmus'])assert.ok(noteDi(g,i).length,i);assert.equal(noteDi(g,'sjise').length,3);assert.equal(statoDi(g).length,2)});
