// Le regole dei Vichinghi, una prova per ciascuna.
import './tutto.mjs';
import test from 'node:test';import assert from 'node:assert/strict';import * as E from '../www/js/engine.js';import {CARTE} from '../www/js/carte.js';import {playRound} from './sim.mjs';
import {noteDi,statoDi} from '../www/js/regole.js';import {R,IDS} from '../www/js/data.js';
const nuova=(o={})=>E.newGame({human:[],scen:'vichinghi',combat:'d6',victory:'vc',seed:5,...o}),vuota=g=>{for(const i in g.reg)g.reg[i].u={};return g};
const pronta=()=>{const g=nuova();E.phaseEconomy(g);E.turnOrder(g);E.launchCarriers(g);return vuota(g)},vai=(g,n,i,u)=>E.dests(g,n,i,'L',u),note=(g,i)=>E.createBattle(g,i).notes.join(' ');
test('navi lunghe: dalla foce si risale il fiume, fino a 4 unità',()=>{
 const g=pronta();E.add(g,'vkhed','BDA','inf',6);assert.notEqual(vai(g,'BDA','vkhed',{inf:3}).vkwil,'galleria','senza navi alla foce');
 E.add(g,'vkmfr','BDA','dd',1);const d=vai(g,'BDA','vkhed',{inf:4});for(const i of['vklon','vkwil','vkfri','vklot'])assert.equal(d[i],'galleria',i);assert.ok(!d.vkpar,'la Senna ha un’altra foce');assert.ok(!vai(g,'BDA','vkhed',{inf:5}).vkwil,'cinque sono troppe');
 const r=E.execOrder(g,'BDA',{k:'L',from:'vkhed',to:'vkwil',u:{inf:3}});assert.ok(r.ok,r.why);assert.equal(g.reg.vkwil.u.BDA.inf,3);
 E.add(g,'vkmfr','BWE','dd',1);assert.ok(!vai(g,'BDA','vkhed',{inf:3}).vkwil,'una nave nemica chiude la foce');g.reg.vkmfr.u={BDA:{tra:2}};assert.ok(!vai(g,'BDA','vkhed',{inf:3}).vkwil,'le navi da carico non bastano');
 E.add(g,'vkmfr','BDA','cr',1);E.add(g,'vkfia','BFR','inf',4);assert.ok(!vai(g,'BFR','vkfia',{inf:3}).vkwil,'solo i Vichinghi risalgono')});
test('una palizzata ferma le navi, ma si può assalire',()=>{
 const g=pronta();E.add(g,'vkhed','BDA','inf',6);E.add(g,'vkmfr','BDA','dd',1);E.add(g,'vklon','BAN','bun',1);const d=vai(g,'BDA','vkhed',{inf:3});assert.equal(d.vklon,'galleria');assert.ok(!d.vkwil);assert.equal(d.vklot,'galleria','il Reno resta aperto');assert.ok(noteDi(g,'vkwil').some(q=>/palizzata più a valle/.test(q[1])))});
test('danegeld: chi ha 6 denaro ne paga 3 e il fiume resta chiuso per un round',()=>{
 const g=pronta();E.add(g,'vkhed','BDA','inf',6);E.add(g,'vkmma','BNO','dd',2);for(const n in g.nat)g.nat[n].oil=0;g.nat.BFR.oil=6;E.endRound(g);assert.equal(g.nat.BFR.oil,3);assert.equal(g.nat.BNO.oil,3);assert.equal(g.sp.tre.sen,g.round);
 E.add(g,'vksom','BNO','inf',2);g.reg.vksom.own='BNO';assert.ok(!vai(g,'BNO','vksom',{inf:2}).vkpar,'tregua sulla Senna');assert.ok(noteDi(g,'vkpar').some(q=>/tregua/.test(q[1])));E.endRound(g);assert.equal(g.nat.BFR.oil,3,'con 3 denaro non si paga');assert.equal(vai(g,'BNO','vksom',{inf:2}).vkpar,'galleria','la tregua dura un round')});
test('burh: dal round 4 un dado per ogni burh vicino presidiato, fino a 3',()=>{
 const g=pronta(),prova=()=>{g.reg.vkwil.u={};E.add(g,'vkwil','BWE','inf',2);E.add(g,'vkwil','BDA','inf',2);return note(g,'vkwil')};for(const i of['vkwin','vksom','vkhwi'])E.add(g,i,i==='vkhwi'?'BAN':'BWE','inf',1);
 assert.doesNotMatch(prova(),/burh/);g.round=4;assert.ok(/\+3[^+]*burh vicini/.test(prova()),prova());g.reg.vksom.u={};assert.ok(/\+2[^+]*burh vicini/.test(prova()));E.add(g,'vklon','BAN','inf',1);assert.ok(/\+3/.test(prova()));
 E.add(g,'vkcha','BFR','inf',2);E.add(g,'vkcha','BDA','inf',2);assert.doesNotMatch(note(g,'vkcha'),/burh/)});
test('carte: Dublino e Lotaringia servono in mano amica, le navi arrivano solo in mari liberi',()=>{const g=nuova();assert.ok(CARTE.vkmercat.se(g,'BNO'));g.reg.vkdub.own='BWE';assert.ok(!CARTE.vkmercat.se(g,'BNO'));assert.ok(CARTE.vkspada.se(g,'BFR'));E.add(g,'vkmce','BDA','dd',1);assert.ok(!CARTE.vkremi.mete(g,'BWE').includes('vkmce'))});
test('in dieci partite dell’IA le navi risalgono i fiumi e il danegeld si paga',()=>{let d=0,k=0;for(let s=0;s<10;s++){const g=nuova({seed:s*7919+1});for(let q=0;q<10&&!g.over;q++){playRound(g);for(const n in g.nat)if(n[0]==='B')for(const o of g.nat[n].orders)if(o.k==='L'&&!R[o.from].sea&&!R[o.to].sea&&!R[o.from].adj.includes(o.to)&&['BDA','BNO'].includes(n)&&/vk(lon|wil|lin|mer|hwi|neu|par|cha|ang|tur|fri|lot|mun|con)/.test(o.to))k++}d+=g.sp.dan||0}console.log('risalite',k,'danegeld',d);assert.ok(d>=10&&k>=10,`${k} ${d}`)});
test('note e situazione raccontano lo stato delle regole',()=>{const g=nuova();for(const i of['vklon','vkpar','vkwin','vkmfr','vkmun'])assert.ok(noteDi(g,i).length,i);assert.equal(statoDi(g).length,3)});
