// Le regole della guerra delle due rose, una prova per ciascuna.
import './tutto.mjs';
import test from 'node:test';import assert from 'node:assert/strict';import * as E from '../www/js/engine.js';import {CARTE} from '../www/js/carte.js';import {playRound} from './sim.mjs';
import {noteDi,statoDi} from '../www/js/regole.js';
const nuova=(o={})=>E.newGame({human:[],scen:'rose',combat:'d6',victory:'vc',seed:5,...o}),vuota=g=>{for(const i in g.reg)g.reg[i].u={};return g};
const terra=(g,i,n)=>E.cnt(g.reg[i].u[n]||{},'L'),note=(g,i)=>E.createBattle(g,i).notes.join(' '),assalta=(g,i)=>{for(const _ of E.runBattle(g,E.createBattle(g,i)));};
const round=(g,r)=>{g.round=r;E.phaseEconomy(g);return g},pronta=()=>{const g=nuova();E.phaseEconomy(g);E.turnOrder(g);E.launchCarriers(g);return vuota(g)};
test('re: ogni round raggiunge l’esercito più forte tra i vicini amici',()=>{
 const g=vuota(nuova());assert.equal(g.sp.re,'rsoxf');E.add(g,'rsoxf','ELA','inf',2);E.add(g,'rswar','ELA','inf',6);E.add(g,'rsnhp','EYO','inf',9);E.add(g,'rslin','ELA','inf',12);
 round(g,1);assert.equal(g.sp.re,'rsoxf','al primo round resta fermo');round(g,2);assert.equal(g.sp.re,'rswar','non va dal nemico, né in un territorio lontano');
 E.add(g,'rswar','EYO','inf',1);g.reg.rsoxf.u={};E.add(g,'rsoxf','ELA','inf',20);round(g,3);assert.equal(g.sp.re,'rswar','in battaglia non si muove')});
test('re: rendita a chi lo tiene, due dadi in più dove si trova',()=>{
 const g=pronta();E.add(g,'rsoxf','ELA','inf',4);E.add(g,'rsoxf','EYO','inf',4);assert.match(note(g,'rsoxf'),/\+2[^+]*il re è con noi/);
 E.add(g,'rslin','ELA','inf',3);E.add(g,'rslin','EYO','inf',3);assert.doesNotMatch(note(g,'rslin'),/il re è con noi/);
 const r=q=>{const h=nuova();h.sp.re=q;return[E.income(h,'EYO'),E.income(h,'ELA')]},[a,b]=r('rsoxf'),[c,d]=r('rslon');assert.deepEqual(c.map((x,k)=>x-a[k]),[2,0,2]);assert.deepEqual(b.map((x,k)=>x-d[k]),[2,0,2])});
test('re: chi conquista il suo territorio lo cattura e Warwick cambia parte',()=>{
 const g=pronta();E.add(g,'rsoxf','EYO','inf',5);E.capture(g,'rsoxf','EYO');assert.deepEqual(g.sp.cat,[[1,'AL']]);E.add(g,'rsken','EYO','inf',1);E.add(g,'rsdev','ETU','inf',1);
 round(g,2);assert.equal(g.sp.war,'AX');assert.equal(terra(g,'rsdev','ETU'),3);assert.equal(terra(g,'rsken','EYO'),1)});
test('Warwick: 2 fanti, 3 con Calais, nessuno se il porto è nemico o sotto attacco',()=>{
 const p=f=>{const g=vuota(nuova());E.add(g,'rsken','EYO','inf',1);f(g);round(g,2);return terra(g,'rsken','EYO')};
 assert.equal(p(()=>{}),4,'con Calais');assert.equal(p(g=>{g.reg.rscal.own='ELA'}),3);assert.equal(p(g=>{g.reg.rsken.u={};g.reg.rsken.own='ELA'}),0);assert.equal(p(g=>E.add(g,'rsken','ELA','inf',1)),1);
 const g=vuota(nuova());E.add(g,'rsken','EYO','inf',1);round(g,1);assert.equal(terra(g,'rsken','EYO'),1,'al primo round non sbarca')});
test('nobili: si uniscono a chi vince una battaglia vicina contro almeno 4 unità',()=>{
 const p=(k,i='rssta')=>{const g=pronta();E.add(g,'rsche','NEU','inf',3);E.add(g,i,'EYO','inf',30);E.add(g,i,'EYO','arm',10);E.add(g,i,'ELA','inf',k);for(let n=0;n<6&&E.embattled(g,i);n++)assalta(g,i);return g};
 let g=p(4);assert.equal(g.reg.rsche.own,'EYO');assert.equal(terra(g,'rsche','EYO'),3);assert.ok(!g.reg.rsche.u.NEU);assert.equal(g.reg.rsbed.own,'NEU','il Bedfordshire non confina');
 assert.equal(p(2).reg.rsche.own,'NEU','scontro troppo piccolo');assert.equal(p(4,'rsken').reg.rsche.own,'NEU','troppo lontano')});
test('corona: York con il re e Londra per 4 round di fila dal terzo, in ogni tipo di vittoria',()=>{
 for(const victory of['vc','cap']){const g=nuova({victory});g.sp.re='rslon';const fine=()=>{E.endRound(g);return g.over};
  assert.ok(!fine()&&!fine());assert.equal(g.sp.cor,null,'nei primi 2 round non conta');assert.equal(g.round,3);assert.ok(!fine());assert.deepEqual(g.sp.cor,['AL',1]);g.reg.rslon.own='ELA';g.reg.rslon.u={};g.sp.re='rsnhp';assert.ok(!fine());assert.equal(g.sp.cor,null,'il conto riparte')}
 const g=nuova();g.sp.re='rslon';for(let k=0;k<5;k++){E.endRound(g);assert.ok(!g.over,`round ${k+1}`)}E.endRound(g);assert.equal(g.over.w,'AL');assert.match(g.over.why,/incoronazione/);assert.equal(g.round,7,'mai prima della fine del round 6')});
test('corona: a Lancaster bastano Londra o i due castelli degli York',()=>{
 const p=L=>{const g=nuova();g.round=3;for(const i of L){g.reg[i].u={};g.reg[i].own='ELA';E.add(g,i,'ELA','inf',2)}for(let k=0;k<4&&!g.over;k++)E.endRound(g);return g};
 for(const L of[['rslon'],['rsshr','rsnhp']]){const g=p(L);assert.equal(g.over?.w,'AX',L.join());assert.match(g.over.why,/incoronazione/)}assert.ok(!p(['rsnhp']).sp.cor,'un castello solo non basta')});
test('carta Angers: Warwick torna con Lancaster anche se tiene il re',()=>{const g=vuota(nuova());E.add(g,'rsken','EYO','inf',1);E.add(g,'rsdev','ETU','inf',1);CARTE.rsanger.do(g,'ELA');round(g,2);assert.equal(terra(g,'rsdev','ETU'),3);assert.equal(terra(g,'rsken','EYO'),1);round(g,4);assert.equal(g.sp.war,'AL')});
test('in dieci partite dell’IA ogni regola entra in gioco',()=>{let c=0,n=0,a=0;for(let s=0;s<10;s++){const g=nuova({seed:s*7919+1});for(let k=0;k<8&&!g.over;k++)playRound(g);c+=(g.sp.cat||[]).length;n+=Object.keys(g.sp.nob).length;a+=Object.keys(g.sp.arr||{}).length}assert.ok(c>=2&&n>=8&&a>=20,`${c} ${n} ${a}`)});
test('note e situazione raccontano lo stato delle regole',()=>{const g=nuova();for(const i of['rsoxf','rslon','rsken','rsdev','rscal','rsche','rsbed','rsnor'])assert.ok(noteDi(g,i).length,i);assert.equal(statoDi(g).length,3)});
