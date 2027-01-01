// Le regole di Napoleone, una prova per ciascuna.
import './tutto.mjs';
import test from 'node:test';import assert from 'node:assert/strict';import * as E from '../www/js/engine.js';import {CARTE} from '../www/js/carte.js';import {playRound} from './sim.mjs';
import {noteDi,statoDi,oltremare,chiuso} from '../www/js/regole.js';
const nuova=(o={})=>E.newGame({human:[],scen:'napoleone',combat:'d6',victory:'vc',seed:5,...o}),vuota=g=>{for(const i in g.reg)g.reg[i].u={};return g};
const pronta=round=>{const g=nuova();if(round)g.round=round;E.phaseEconomy(g);E.turnOrder(g);E.launchCarriers(g);return vuota(g)},note=(g,i)=>E.createBattle(g,i).notes.join(' '),combatti=(g,i)=>{for(const _ of E.runBattle(g,E.createBattle(g,i)));};
test('imperatore: 3 dadi in più solo con la Guardia francese e solo nella prima battaglia del round',()=>{
 const g=pronta();E.add(g,'npmor','ZAU','inf',2);E.add(g,'npmor','ZFR','inf',6);assert.doesNotMatch(note(g,'npmor'),/imperatore/);E.add(g,'npmor','ZFR','htk',2);assert.match(note(g,'npmor'),/imperatore/);
 E.add(g,'npboe','ZAU','inf',2);E.add(g,'npboe','ZFR','htk',2);assert.match(note(g,'npboe'),/imperatore/);combatti(g,'npmor');assert.doesNotMatch(note(g,'npboe'),/imperatore/);
 CARTE.npaquile.do(g,'ZFR');assert.match(note(g,'npboe'),/imperatore/,'le aquile valgono una seconda battaglia');combatti(g,'npboe');assert.doesNotMatch(note(g,'npboe'),/imperatore/);
 g.round++;g.reg.npboe.u={};E.add(g,'npboe','ZAU','inf',2);E.add(g,'npboe','ZFR','htk',2);assert.match(note(g,'npboe'),/imperatore/);
 const h=pronta();E.add(h,'npvie','ZAU','htk',1);E.add(h,'npvie','ZFR','inf',3);assert.doesNotMatch(note(h,'npvie'),/imperatore/,'la Guardia degli altri non conta')});
test('imperatore: se perde, la Francia riceve 2 punti di stress',()=>{
 const g=pronta(),s=g.nat.ZFR.stress;E.add(g,'npvie','ZAU','inf',14);E.add(g,'npvie','ZAU','art',6);E.add(g,'npvie','ZFR','htk',1);combatti(g,'npvie');assert.equal(g.nat.ZFR.stress,s+2);
 const h=pronta(),t=h.nat.ZFR.stress;E.add(h,'npvie','ZAU','inf',1);E.add(h,'npvie','ZFR','htk',8);combatti(h,'npvie');assert.equal(h.nat.ZFR.stress,t)});
test('blocco continentale: ogni porto non francese rende 1 risorsa, solo al Regno Unito',()=>{
 const g=nuova(),somma=()=>oltremare(g,'ZUK').reduce((a,b)=>a+b),P=['npola','nphan','npdan','npkon','nppie','nppor','npand','npnap','npven','npcos'];assert.equal(somma(),7);g.reg.nppor.own='ZFR';assert.equal(somma(),6);
 for(const i of P)g.reg[i].own='ZFR';assert.equal(somma(),0);for(const i of P)g.reg[i].own='ZUK';assert.equal(somma(),10);for(const n of['ZFR','ZAU','ZRU','ZPR'])assert.equal(oltremare(g,n),null)});
test('guerriglia: dal round 3 con meno di 3 unità francesi; niente rendite e 2 dadi a chi attacca',()=>{
 const g=vuota(nuova());E.add(g,'npmad','ZFR','inf',2);assert.equal(chiuso(g,'npmad'),false);g.round=3;assert.equal(chiuso(g,'npmad'),true);assert.equal(E.yieldOf(g,'npmad',0),0);
 E.add(g,'npmad','ZUK','inf',3);assert.match(note(g,'npmad'),/guerriglia/);E.add(g,'npmad','ZFR','inf',1);assert.equal(chiuso(g,'npmad'),false);assert.doesNotMatch(note(g,'npmad'),/guerriglia/);
 assert.equal(chiuso(g,'npgua'),false,'solo nella penisola');g.reg.nppor.own='ZUK';assert.equal(chiuso(g,'nppor'),false,'solo contro la Francia')});
test('Prussia: neutrale fino al round 3, prima se cade la Moravia o la Danimarca',()=>{
 const g=nuova();assert.ok(E.atPeace(g,'ZPR'));g.round=2;E.phaseEconomy(g);assert.ok(E.atPeace(g,'ZPR'));g.round=3;E.phaseEconomy(g);assert.ok(!E.atPeace(g,'ZPR'));
 for(const i of['npmor','npdan']){const h=pronta(1);E.add(h,i,'ZFR','inf',9);E.add(h,i,i==='npmor'?'ZAU':'NEU','inf',1);if(i==='npdan')h.reg[i].nside='AL';combatti(h,i);assert.equal(h.reg[i].own,'ZFR');assert.ok(!E.atPeace(h,'ZPR'),i)}});
test('ogni regola scatta davvero nelle partite dell’IA',()=>{const c={imp:0,gue:0,neu:0,blo:new Set()};for(let s=0;s<8;s++){const g=nuova({seed:s*7919+1});for(let k=0,v=null;!v&&k<10;k++){v=playRound(g);c.blo.add(oltremare(g,'ZUK').join())}c.imp+=!!g.sp.imp;c.gue+=g.log.some(l=>/^Guerriglia/.test(l.t));c.neu+=['npdan','npval','npser','npcos'].some(i=>g.reg[i].own!=='NEU')}
 assert.ok(c.imp>=6&&c.gue>=6&&c.neu>=3&&c.blo.size>3,JSON.stringify({...c,blo:c.blo.size}))});
test('note e situazione raccontano lo stato delle regole',()=>{const g=nuova();for(const i of['npren','npand','nppor','npdan'])assert.ok(noteDi(g,i).length,i);assert.equal(noteDi(g,'npung').length,0);assert.equal(statoDi(g).length,3)});
