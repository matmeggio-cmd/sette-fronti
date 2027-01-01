// Le regole di Alessandro Magno, una prova per ciascuna.
import './tutto.mjs';
import test from 'node:test';import assert from 'node:assert/strict';import * as E from '../www/js/engine.js';import {CARTE} from '../www/js/carte.js';import {SCEN} from '../www/js/modes.js';import {IDS,R} from '../www/js/data.js';import {playRound} from './sim.mjs';
import {noteDi,statoDi} from '../www/js/regole.js';
const nuova=(o={})=>E.newGame({human:[],scen:'alessandro',combat:'d6',victory:'vc',seed:5,...o}),vuota=g=>{for(const i in g.reg)g.reg[i].u={};return g};
const terra=(g,i,n)=>E.cnt(g.reg[i].u[n]||{},'L'),note=(g,i)=>E.createBattle(g,i).notes.join(' '),gioca=(g,i)=>{for(const _ of E.runBattle(g,E.createBattle(g,i)));};
const via=()=>{const g=nuova();E.phaseEconomy(g);E.turnOrder(g);E.launchCarriers(g);return vuota(g)},campo=()=>{const g=via();g.round=2;g.reg.aesar.own='XSA';return g};
test('Alessandro: +3 dadi solo dove la cavalleria pesante macedone è più numerosa, da 2 squadroni in su',()=>{
 let g=campo();E.add(g,'aesar','XMA','arm',2);E.add(g,'aesar','XSA','inf',3);assert.match(note(g,'aesar'),/Alessandro in persona/);
 g=campo();E.add(g,'aesar','XMA','arm',1);E.add(g,'aesar','XSA','inf',3);assert.doesNotMatch(note(g,'aesar'),/Alessandro/,'un solo squadrone non basta');
 g=campo();E.add(g,'aesar','XMA','arm',2);E.add(g,'aepel','XMA','arm',3);E.add(g,'aesar','XSA','inf',3);assert.doesNotMatch(note(g,'aesar'),/Alessandro/,'il re è a Pella');
 g=campo();E.add(g,'aesar','XGR','arm',4);E.add(g,'aesar','XSA','inf',3);assert.doesNotMatch(note(g,'aesar'),/Alessandro/,'la Lega greca non ha il re')});
test('Alessandro: se perde è ferito per il round dopo e la Macedonia riceve 2 stress; se vince no',()=>{
 let g=campo();E.add(g,'aesar','XMA','arm',2);E.add(g,'aesar','XSA','inf',40);const s=g.nat.XMA.stress;gioca(g,'aesar');assert.equal(g.sp.fer,3);assert.equal(g.nat.XMA.stress,s+2);
 vuota(g);E.add(g,'aesar','XMA','arm',4);E.add(g,'aesar','XSA','inf',4);g.round=3;assert.doesNotMatch(note(g,'aesar'),/Alessandro/);g.round=4;assert.match(note(g,'aesar'),/Alessandro/);
 g=campo();E.add(g,'aesar','XMA','arm',30);E.add(g,'aesar','XSA','inf',1);gioca(g,'aesar');assert.ok(!(g.sp.fer>2))});
test('Alessandro combatte una sola battaglia per round',()=>{const g=campo();E.add(g,'aesar','XMA','arm',20);E.add(g,'aesar','XSA','inf',1);gioca(g,'aesar');assert.equal(g.sp.usa,2);vuota(g);g.reg.aedas.own='XSA';E.add(g,'aedas','XMA','arm',5);E.add(g,'aedas','XSA','inf',3);assert.doesNotMatch(note(g,'aedas'),/Alessandro/);g.round=3;assert.match(note(g,'aedas'),/Alessandro/)});
test('le carte: la freccia dei Malli lo ferma, la coppa del medico lo rimette in sella',()=>{const g=campo();E.add(g,'aesar','XMA','arm',3);E.add(g,'aesar','XSA','inf',3);assert.ok(CARTE.aefreccia.se(g,'XIN'));CARTE.aefreccia.do(g,'XIN');assert.doesNotMatch(note(g,'aesar'),/Alessandro/);CARTE.aemedico.do(g,'XMA');assert.match(note(g,'aesar'),/Alessandro/)});
const presa=(guarn=1)=>{const g=via();g.round=2;for(const i of IDS)if(!R[i].sea&&g.reg[i].own!=='NEU')E.add(g,i,g.reg[i].own,'inf',3);g.reg.aebab.u={};E.add(g,'aebab','XMA','arm',30);E.add(g,'aebab','XPE','inf',1);g.reg.aetap.u={};E.add(g,'aetap','XPE','inf',guarn);return g};
test('capitali: la prima conquista apre il tesoro, 6 monete una volta sola',()=>{const g=presa(),d=g.nat.XMA.oil;gioca(g,'aebab');assert.equal(g.reg.aebab.own,'XMA');assert.ok(g.nat.XMA.oil>=d+6);assert.equal(g.sp.tes.aebab,1);assert.equal(g.log.filter(l=>/il tesoro/.test(l.t)).length,1);
 g.reg.aebab.u={};E.add(g,'aebab','XPE','arm',30);E.add(g,'aebab','XMA','inf',1);gioca(g,'aebab');assert.equal(g.reg.aebab.own,'XPE');assert.equal(g.log.filter(l=>/il tesoro/.test(l.t)).length,1,'il tesoro è già vuoto')});
test('capitali: al round dopo si arrendono i vicini con meno di 2 unità, non gli altri; e solo se la capitale è ancora presa',()=>{
 let g=presa(1);gioca(g,'aebab');g.round=3;E.phaseEconomy(g);assert.equal(g.reg.aetap.own,'XMA');assert.equal(terra(g,'aetap','XMA'),1);assert.equal(terra(g,'aetap','XPE'),0);assert.equal(g.reg.aesus.own,'XPE','Susa ha 3 unità');
 g=presa(2);gioca(g,'aebab');g.round=3;E.phaseEconomy(g);assert.equal(g.reg.aetap.own,'XPE');
 g=presa(1);gioca(g,'aebab');g.reg.aebab.own='XPE';g.round=3;E.phaseEconomy(g);assert.equal(g.reg.aetap.own,'XPE')});
test('porti persiani: 1 dado in meno per ogni porto perduto, solo nel Mediterraneo; senza porti 2 navi tornano a casa',()=>{
 const g=vuota(nuova()),porti=n=>['aeali','aecip','aetir'].forEach((i,k)=>g.reg[i].own=k<n?'XGR':'XSA');g.round=3;for(const i of['aecpr','aegol']){E.add(g,i,'XGR','dd',3);E.add(g,i,'XSA','dd',5)}
 porti(0);assert.doesNotMatch(note(g,'aecpr'),/porti perduti/);porti(2);assert.match(note(g,'aecpr'),/porti perduti/);assert.match(note(g,'aecpr'),/[−-]2[^.]*porti perduti|porti perduti[^.]*[−-]2/);assert.doesNotMatch(note(g,'aegol'),/porti perduti/);
 E.phaseEconomy(g);assert.equal(g.reg.aecpr.u.XSA.dd,5);porti(3);g.round=4;E.phaseEconomy(g);assert.equal(g.reg.aecpr.u.XSA.dd,3);assert.equal(g.reg.aegol.u.XSA.dd,5)});
test('vittoria per obiettivi: una capitale del Gran Re; per i Persiani Pella, oppure Atene e Mitilene',()=>{const c=SCEN.alessandro.cap,g=nuova(),p=(L,n)=>L.forEach(i=>g.reg[i].own=n);assert.ok(!c.AX(g)&&!c.AL(g));p(['aetir','aesar'],'XMA');assert.ok(!c.AX(g));p(['aemen'],'XGR');assert.ok(c.AX(g));p(['aeate'],'XSA');assert.ok(!c.AL(g));p(['aemit'],'XSA');assert.ok(c.AL(g));p(['aeate'],'XGR');p(['aepel'],'XPE');assert.ok(c.AL(g))});
test('l’IA marcia: dopo 5 round la Macedonia è entrata in Asia',()=>{let k=0;for(let s=0;s<6;s++){const g=nuova({seed:s*7919+1});for(let r=0;r<5&&!g.over;r++)playRound(g);k+=['aesar','aedas','aegor','aeali'].filter(i=>['XMA','XGR'].includes(g.reg[i].own)).length>1}assert.ok(k>=4,String(k))});
test('note e situazione raccontano lo stato delle regole',()=>{const g=nuova();for(const i of['aetra','aebab','aetir'])assert.ok(noteDi(g,i).length,i);assert.equal(statoDi(g).length,2)});
test('l’IA marcia oltre la Cilicia: Babilonia cade in più di una partita su sei',()=>{let k=0;for(let s=0;s<18;s++){const g=nuova({seed:s*7919+1});let b=0;while(!g.over&&g.round<12){playRound(g);if(['XMA','XGR'].includes(g.reg.aebab.own))b=1}k+=b}assert.ok(k>3,`Babilonia presa in ${k} partite su 18`)});
