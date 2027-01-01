// Le regole di Aurenda, una prova per ciascuna.
import './tutto.mjs';
import test from 'node:test';import assert from 'node:assert/strict';import * as E from '../www/js/engine.js';import {CARTE} from '../www/js/carte.js';import {playRound} from './sim.mjs';
import {noteDi,statoDi} from '../www/js/regole.js';
const nuova=(o={})=>E.newGame({human:[],scen:'fantasy',combat:'d6',victory:'vc',seed:5,...o}),vuota=g=>{for(const i in g.reg)g.reg[i].u={};return g};
const terra=(g,i,n)=>E.cnt(g.reg[i].u[n]||{},'L'),note=(g,i)=>E.createBattle(g,i).notes.join(' ');
test('drago: dorme fino al round 4, poi brucia 2 unità nemiche vicine per chi tiene il monte',()=>{
 for(const [round,resta] of[[3,6],[4,4]]){const g=vuota(nuova());g.round=round;g.reg.fysop.own='FNA';E.add(g,'fysop','FNA','inf',1);E.add(g,'fyzan','FOR','inf',2);E.add(g,'fymin','FOM','inf',6);E.phaseEconomy(g);assert.equal(terra(g,'fymin','FOM'),resta);assert.equal(terra(g,'fyzan','FOR'),2);assert.equal(terra(g,'fysop','FNA'),1)}
 const g=vuota(nuova());g.round=5;E.add(g,'fymin','FOM','inf',6);E.phaseEconomy(g);assert.equal(terra(g,'fymin','FOM'),6,'nessuno lo comanda')});
test('notte lunga: +2 dadi alla Corona di Cenere che attacca nei round 3, 6 e 9, o con Eclissi',()=>{
 const prova=(round,ecl)=>{const g=vuota(nuova());g.round=round;if(ecl)CARTE.fyeclissi.do(g,'FOM');E.add(g,'fyven','FNA','inf',3);E.add(g,'fyven','FOR','inf',3);return note(g,'fyven')};
 assert.match(prova(3),/notte lunga/);assert.doesNotMatch(prova(4),/notte lunga/);assert.match(prova(4,1),/notte lunga/);
 const g=vuota(nuova());g.round=3;E.add(g,'fyzan','FOR','inf',3);E.add(g,'fyzan','FNA','inf',3);assert.doesNotMatch(note(g,'fyzan'),/notte lunga/)});
test('foreste antiche: +3 dadi a chi difende, finché un drago non le brucia; una carta le fa ricrescere',()=>{
 const g=nuova();E.phaseEconomy(g);E.turnOrder(g);E.launchCarriers(g);vuota(g);E.add(g,'fyfel','FEL','inf',9);E.add(g,'fyfel','FOM','inf',1);assert.match(note(g,'fyfel'),/foresta antica/);for(const _ of E.runBattle(g,E.createBattle(g,'fyfel')));assert.ok(!g.sp.arse.fyfel);
 g.reg.fyfel.u={};E.add(g,'fyfel','FEL','inf',9);E.add(g,'fyfel','FOM','inf',1);E.add(g,'fyfel','FOM','bmb',1);assert.doesNotMatch(note(g,'fyfel'),/foresta antica/);for(const _ of E.runBattle(g,E.createBattle(g,'fyfel')));assert.ok(g.sp.arse.fyfel);
 g.reg.fyfel.u={};E.add(g,'fyfel','FEL','inf',9);E.add(g,'fyfel','FOR','inf',1);assert.doesNotMatch(note(g,'fyfel'),/foresta antica/);CARTE.fygermogli.do(g,'FEL');assert.match(note(g,'fyfel'),/foresta antica/)});
test('miniere: solo i nani, solo 4 unità, anche in mano nemica',()=>{
 const g=nuova();E.phaseEconomy(g);E.turnOrder(g);const d=(n,i,u)=>E.dests(g,n,i,'L',u);assert.equal(d('FNA','fyven',{inf:4}).fymin,'galleria');assert.equal(d('FNA','fyven',{inf:4}).fypoz,'galleria');assert.notEqual(d('FNA','fyven',{inf:5}).fypoz,'galleria');E.add(g,'fyven','FUO','inf',2);assert.equal(d('FUO','fyven',{inf:2}).fypoz,undefined);assert.equal(d('FNA','fymar',{inf:1}).fypoz,undefined);
 E.add(g,'fyven','FNA','inf',3);const p=terra(g,'fypoz','FNA'),r=E.execOrder(g,'FNA',{k:'L',from:'fyven',to:'fypoz',u:{inf:3}});assert.ok(r.ok,r.why);assert.equal(terra(g,'fypoz','FNA'),p+3)});
test('l’IA contende il monte e la città neutrale',()=>{let m=0,c=0;for(let s=0;s<6;s++){const g=nuova({seed:s*7919+1});for(let k=0;k<4&&!g.over;k++)playRound(g);m+=g.reg.fysop.own!=='NEU';c+=g.reg.fymez.own!=='NEU'}assert.ok(m>=4&&c>=4,`${m} ${c}`)});
test('note e situazione raccontano lo stato delle regole',()=>{const g=nuova();assert.ok(noteDi(g,'fysop').length&&noteDi(g,'fyfel').length&&noteDi(g,'fymin').length);assert.equal(statoDi(g).length,2)});
