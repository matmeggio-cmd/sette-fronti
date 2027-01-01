// Le regole di Roma contro Cartagine, una prova per ciascuna.
import './tutto.mjs';
import test from 'node:test';import assert from 'node:assert/strict';import * as E from '../www/js/engine.js';import {CARTE} from '../www/js/carte.js';import {SCEN} from '../www/js/modes.js';import {playRound} from './sim.mjs';
import {noteDi,statoDi} from '../www/js/regole.js';import {R} from '../www/js/data.js';
const nuova=(o={})=>E.newGame({human:[],scen:'roma',combat:'d6',victory:'vc',seed:5,...o}),vuota=g=>{for(const i in g.reg)g.reg[i].u={};return g};
const terra=(g,i,n)=>E.cnt(g.reg[i].u[n]||{},'L'),note=(g,i,att)=>{const b=E.createBattle(g,i);if(att)assert.equal(b.att,att);return b.notes.join(' ')},gioca=(g,i)=>{for(const _ of E.runBattle(g,E.createBattle(g,i)));};
test('neve: dal round 2 perde 1 unità ogni 3 chi è sulle Alpi; la carta dell’aceto la ferma per un round',()=>{
 for(const [round,n,resta] of[[1,9,9],[2,9,6],[2,2,2],[5,7,5]]){const g=vuota(nuova());g.round=round;g.reg.rcalp.own='QBA';E.add(g,'rcalp','QBA','inf',n);E.phaseEconomy(g);assert.equal(terra(g,'rcalp','QBA'),resta,`round ${round}, ${n} unità`)}
 const g=vuota(nuova());g.round=2;g.reg.rcalp.own='QBA';E.add(g,'rcalp','QBA','inf',9);CARTE.rcaceto.do(g,'QBA');g.round=3;E.phaseEconomy(g);assert.equal(terra(g,'rcalp','QBA'),9);g.round=4;E.phaseEconomy(g);assert.equal(terra(g,'rcalp','QBA'),6)});
test('neve: la fanteria cade prima degli elefanti e ogni nazione conta da sola',()=>{const g=vuota(nuova());g.round=2;E.add(g,'rcalp','QBA','inf',4);E.add(g,'rcalp','QBA','htk',2);E.add(g,'rcalp','QGA','inf',2);E.phaseEconomy(g);assert.equal(g.reg.rcalp.u.QBA.htk,2);assert.equal(g.reg.rcalp.u.QBA.inf,2);assert.equal(terra(g,'rcalp','QGA'),2)});
test('discesa dalle Alpi: +3 dadi solo a chi arriva da lassù',()=>{
 const prova=da=>{const g=nuova();E.phaseEconomy(g);E.turnOrder(g);vuota(g);for(const i of['rcalp','rcins'])g.reg[i].own='QBA';g.reg.rctau.own='QSC';E.add(g,'rctau','QSC','inf',3);E.add(g,da,'QBA','inf',5);const r=E.execOrder(g,'QBA',{k:'L',from:da,to:'rctau',u:{inf:5}});assert.ok(r.ok,r.why);g.nat.QBA.orders=[...g.nat.QBA.orders.filter(o=>o.from!==da),{k:'L',from:da,to:'rctau',u:{inf:5}}];return note(g,'rctau')};
 assert.match(prova('rcalp'),/discesa dalle Alpi/);assert.doesNotMatch(prova('rcins'),/discesa dalle Alpi/)});
test('fiducia: parte da 2, scende con le sconfitte in Italia, sale con le vittorie, conta solo da 2 unità in su',()=>{
 const g=nuova();E.phaseEconomy(g);E.turnOrder(g);E.launchCarriers(g);assert.equal(g.sp.fid,2);
 const b=(i,ax,al)=>{vuota(g);g.reg[i].own='QRO';E.add(g,i,'QBA','arm',ax);E.add(g,i,'QRO','inf',al);gioca(g,i)};
 b('rcpic',30,2);assert.equal(g.sp.fid,1);b('rcpic',30,1);assert.equal(g.sp.fid,1,'una sola unità non conta');b('rcmas',30,3);assert.equal(g.sp.fid,1,'fuori dall’Italia non conta');b('rcpic',2,40);assert.equal(g.sp.fid,2);b('rcpic',2,40);b('rcpic',2,40);assert.equal(g.sp.fid,3,'non supera 3')});
test('fiducia a zero: la città meno presidiata passa ad Annibale, chi ha 4 unità resta fedele',()=>{
 const g=vuota(nuova());g.round=3;g.sp.fid=0;for(const i of['rccap','rctar','rcsir','rcapu','rcluc','rcbru','rcsam'])E.add(g,i,'QRO','inf',4);E.add(g,'rcluc','QRO','inf',-2);E.phaseEconomy(g);
 assert.equal(g.reg.rcluc.own,'QBA');assert.equal(terra(g,'rcluc','QBA'),2);assert.equal(terra(g,'rcluc','QRO'),0);assert.equal(g.reg.rccap.own,'QRO');assert.ok(g.sp.fid>0);assert.equal(['rccap','rctar','rcsir','rcapu','rcbru','rcsam'].reduce((k,i)=>k+terra(g,i,'QRO'),0),26,'la guarnigione si ritira, non muore');
 const h=vuota(nuova());h.round=3;h.sp.fid=0;for(const i of['rccap','rctar','rcsir','rcapu','rcluc','rcbru','rcsam'])E.add(h,i,'QRO','inf',4);E.phaseEconomy(h);assert.equal(h.reg.rcluc.own,'QRO')});
test('la fedeltà dei Latini riporta la fiducia al massimo',()=>{const g=nuova();g.sp.fid=0;CARTE.rclatini.do(g,'QRO');assert.equal(g.sp.fid,3)});
test('cavalleria numida: +2 dadi a chi tiene Cirta e ha più cavalleria',()=>{
 const prova=(pad,ax,al)=>{const g=vuota(nuova());g.reg.rccir.own=pad;g.reg.rczam.own='QCA';E.add(g,'rczam','QCA','inf',4);E.add(g,'rczam','QSC','inf',4);if(ax)E.add(g,'rczam','QCA','mec',ax);if(al)E.add(g,'rczam','QSC','mec',al);return note(g,'rczam')};
 assert.match(prova('QCA',2,1),/cavalleria numida/);assert.doesNotMatch(prova('QCA',1,2),/cavalleria numida/);assert.doesNotMatch(prova('QCA',1,1),/cavalleria numida/);assert.match(prova('QSC',1,2),/cavalleria numida/)});
test('vittoria per obiettivi: due città italiane, o Roma; i Romani con Cartagine o con tre città',()=>{
 const c=SCEN.roma.cap,g=nuova(),p=(L,n)=>L.forEach(i=>g.reg[i].own=n);assert.ok(!c.AX(g)&&!c.AL(g));p(['rccap'],'QBA');assert.ok(!c.AX(g));p(['rctar'],'QCA');assert.ok(c.AX(g));p(['rccap','rctar'],'QRO');p(['rcrom'],'QGA');assert.ok(c.AX(g));
 p(['rcnov','rcsag'],'QSC');assert.ok(!c.AL(g));p(['rccir'],'QSC');assert.ok(c.AL(g));p(['rccir'],'QCA');p(['rccar'],'QRO');assert.ok(c.AL(g))});
test('l’IA scende dalle Alpi e contende l’Italia',()=>{let giu=0,it=0;for(let s=0;s<6;s++){const g=nuova({seed:s*7919+1});for(let k=0;k<3&&!g.over;k++)playRound(g);giu+=terra(g,'rcalp','QBA')<6;it+=['rctau','rcpla','rclig','rcetr','rcven'].some(i=>['QBA','QGA'].includes(g.reg[i].own)&&i!=='rclig'||g.reg[i].own==='QBA')}assert.ok(giu>=5&&it>=4,`${giu} ${it}`)});
test('note e situazione raccontano lo stato delle regole',()=>{const g=nuova();for(const i of['rcalp','rccir','rccap'])assert.ok(noteDi(g,i).length,i);assert.equal(statoDi(g).length,2)});
test('sbarchi: Cartagine manda truppe fuori dall’Africa e Roma ci arriva',()=>{const AF=['rccar','rcuti','rchad'];let fuori=0,dentro=0;for(let s=0;s<10;s++){const g=E.newGame({human:[],scen:'roma',combat:'d6',victory:'vc',seed:s*7919+1});let f=0,d=0;while(!g.over&&g.round<12){playRound(g);for(const n of['QCA','QRO'])for(const o of g.nat[n].orders)if(o.k==='L'&&R[o.from].sea&&!R[o.to].sea)n==='QCA'&&!AF.includes(o.to)?f=1:n==='QRO'&&AF.includes(o.to)&&(d=1)}fuori+=f;dentro+=d}assert.ok(fuori>=8&&dentro>=3,`Cartagine ${fuori}, Roma ${dentro} su 10`)});
