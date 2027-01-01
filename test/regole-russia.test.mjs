// Le regole della guerra civile russa, una prova per ciascuna.
import './tutto.mjs';
import test from 'node:test';import assert from 'node:assert/strict';import * as E from '../www/js/engine.js';import {CARTE} from '../www/js/carte.js';import {playRound} from './sim.mjs';
import {noteDi,statoDi,guarnigione} from '../www/js/regole.js';
const nuova=(o={})=>E.newGame({human:[],scen:'russia',combat:'d6',victory:'vc',seed:5,...o}),vuota=g=>{for(const i in g.reg)g.reg[i].u={};return g};
const pronta=()=>{const g=nuova();E.phaseEconomy(g);E.turnOrder(g);E.launchCarriers(g);return vuota(g)},note=(g,i)=>E.createBattle(g,i).notes.join(' '),combatti=(g,i)=>{for(const _ of E.runBattle(g,E.createBattle(g,i)));};
const CAMPAGNE=['rvtam','rvsam','rvkaz','rvvor','rvkie','rvode','rvufa','rvorb','rvsta','rvleo','rvtom','rvcel'];
test('treni blindati: 1 dado per ogni treno amico nella stazione vicina della stessa linea, fino a 3',()=>{
 const g=pronta();E.add(g,'rvsam','LMO','inf',4);E.add(g,'rvsam','LKO','inf',4);assert.doesNotMatch(note(g,'rvsam'),/treni blindati sulla linea/);
 E.add(g,'rvsar','LMO','htk',1);assert.match(note(g,'rvsam'),/Rossi \+1 dadi: treni blindati sulla linea/);E.add(g,'rvsar','LMO','htk',4);assert.match(note(g,'rvsam'),/Rossi \+3 dadi: treni blindati sulla linea/);
 g.reg.rvsar.u={};E.add(g,'rvkaz','LMO','htk',2);assert.doesNotMatch(note(g,'rvsam'),/treni blindati sulla linea/,'Kazan’ confina ma sta fuori dalla Transiberiana');E.add(g,'rvufa','LKO','htk',1);assert.match(note(g,'rvsam'),/Bianchi \+1 dadi: treni blindati sulla linea/)});
test('treni blindati: ferrovia sabotata o stazione contesa non aiutano',()=>{
 const g=pronta();E.add(g,'rvsam','LMO','inf',4);E.add(g,'rvsam','LKO','inf',4);E.add(g,'rvsar','LMO','htk',2);g.sab='rvsar';assert.doesNotMatch(note(g,'rvsam'),/treni blindati/);g.sab=null;assert.match(note(g,'rvsam'),/treni blindati/);
 E.add(g,'rvsar','LKO','inf',1);assert.doesNotMatch(note(g,'rvsam'),/treni blindati/)});
test('rivolte contadine: dal round 2, una per parte, solo dove non c’è nessuno',()=>{
 const g=nuova();for(const i of['rvtam','rvvor','rvorb'])g.reg[i].u={};E.phaseEconomy(g);assert.equal(g.reg.rvtam.own,'LMO','al round 1 non succede nulla');
 g.round=2;E.phaseEconomy(g);const R=CAMPAGNE.filter(i=>g.reg[i].own==='NEU');assert.equal(R.length,2);assert.ok(R.includes('rvorb'));for(const i of R)assert.equal(g.reg[i].u.NEU.inf,2);
 g.round=3;E.phaseEconomy(g);assert.equal(CAMPAGNE.filter(i=>g.reg[i].own==='NEU').length,3);g.round=4;E.phaseEconomy(g);assert.equal(CAMPAGNE.filter(i=>g.reg[i].own==='NEU').length,3,'dove c’è una truppa non insorge nessuno');
 assert.equal(guarnigione(g,'LMO','rvtam'),1);assert.equal(guarnigione(g,'LMO','rvyar'),0)});
test('cambiare bandiera: 1 fanteria ogni 3 perse dal nemico, al massimo 2, e la Polonia è esclusa',()=>{
 const prova=(chi,nem,k,i)=>{const g=pronta();g.reg[i].own=nem;E.add(g,i,nem,'inf',k);E.add(g,i,chi,'htk',30);combatti(g,i);assert.equal(g.reg[i].own,chi);return E.units(g,i,chi).inf||0};
 assert.equal(prova('LMO','LKO',2,'rvper'),0);assert.equal(prova('LMO','LKO',3,'rvper'),1);assert.equal(prova('LMO','LKO',12,'rvper'),2);assert.equal(prova('LDE','LMO',7,'rvcha'),2);assert.equal(prova('LPO','LPI',6,'rvsmo'),0);assert.equal(prova('LPI','LPO',6,'rvbre'),0)});
test('gli aiuti alleati dal mare calano dal round 6',()=>{const prende=r=>{const g=nuova();g.round=r;CARTE.rvcasse.do(g,'LDE');return['oil','iron','mat'].map(k=>g.nat.LDE[k])};assert.deepEqual(prende(3),[1,3,3]);assert.deepEqual(prende(6),[0,1,1])});
test('ogni regola scatta davvero nelle partite dell’IA',()=>{const c={treni:0,riv:0,ban:0};for(let s=0;s<20;s++){const g=nuova({seed:s*7919+1});let t=0;for(let k=0,v=null;!v&&k<10;k++){v=playRound(g);t+=Object.keys(g.reg).some(i=>noteDi(g,i).some(n=>/danno/.test(n[1])))}c.treni+=t>0;c.riv+=(g.sp.riv||0)>0;c.ban+=(g.sp.ban||0)>1}
 assert.ok(c.treni>=15&&c.riv>=10&&c.ban>=18,JSON.stringify(c))});
test('note e situazione raccontano lo stato delle regole',()=>{const g=nuova();for(const i of['rvmos','rvtam','rvmac','rvufa'])assert.ok(noteDi(g,i).length,i);assert.equal(noteDi(g,'rvyar').length,0);assert.equal(statoDi(g).length,3)});
