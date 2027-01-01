// Le regole dell’isola del Brusio, una prova per ciascuna.
import './tutto.mjs';
import test from 'node:test';import assert from 'node:assert/strict';import * as E from '../www/js/engine.js';import {CARTE} from '../www/js/carte.js';import {playRound} from './sim.mjs';
import {noteDi,statoDi,pk} from '../www/js/regole.js';
const nuova=(o={})=>E.newGame({human:[],scen:'zombi',combat:'d6',victory:'vc',seed:5,...o}),pronta=(round=1,o)=>{const g=nuova(o);g.round=round;E.phaseEconomy(g);E.turnOrder(g);E.launchCarriers(g);for(const i in g.reg)g.reg[i].u={};return g};
const LAB=['zbosp','zbser','zbacq'],conta=(g,i,n)=>E.cnt(g.reg[i].u[n]||{},'L'),note=(g,i)=>E.createBattle(g,i).notes.join(' ');
const diario=g=>g.log.map(l=>l.t).join('\n');
// prepara uno scontro: i vivi (own AL) o gli infetti difendono i, e si combatte fino in fondo
const scontro=(seed,i,own,u,{lab}={})=>{const g=pronta(1,{seed});for(const l of LAB)g.reg[l].own=lab||'VFO';g.reg[i].own=own;for(const n in u)for(const t in u[n])E.add(g,i,n,t,u[n][t]);const b=E.createBattle(g,i);for(const _ of E.runBattle(g,b));return g};
test('chi cade si rialza: 1 gruppo ogni 3 perdite dei vivi, al massimo 2, solo se restano infetti',()=>{
 let visti=0;for(let s=1;s<25;s++){const g=scontro(s,'zbmer','VCO',{VCO:{inf:8},VFO:{inf:14}}),m=diario(g).match(/Chi cade si rialza nei Mercati Generali: (\d)/);
  if(conta(g,'zbmer','VFO')&&!conta(g,'zbmer','VCO')){visti++;assert.equal(+m?.[1],2)}if(!conta(g,'zbmer','VFO'))assert.ok(!m)}assert.ok(visti>5,visti)});
test('chi cade si rialza: con meno di 3 perdite non si rialza nessuno, e le barricate non contano',()=>{
 for(let s=1;s<12;s++){const g=scontro(s,'zbmer','VCO',{VCO:{inf:2,bun:2},VFO:{inf:14}});assert.doesNotMatch(diario(g),/Chi cade si rialza/)}});
test('si guarisce solo se i vivi vincono, eliminano almeno 3 infetti e tengono un laboratorio',()=>{
 let si=0;for(let s=1;s<20;s++){const u={VCO:{inf:14},VFO:{inf:4}},g=scontro(s,'zbmer','VCO',u,{lab:'VSO'});if(!conta(g,'zbmer','VFO')){si++;assert.match(diario(g),/Qualcuno guarisce nei Mercati Generali/)}
  assert.doesNotMatch(diario(scontro(s,'zbmer','VCO',u)),/Qualcuno guarisce/);assert.doesNotMatch(diario(scontro(s,'zbmer','VCO',{VCO:{inf:14},VFO:{inf:2}},{lab:'VSO'})),/Qualcuno guarisce/)}assert.ok(si>5,si)});
test('il rumore: con 3 unità rumorose il territorio rimbomba per un solo round',()=>{
 const g=scontro(3,'zbmer','VCO',{VCO:{inf:3,art:3},VFO:{inf:3}});assert.equal(g.sp.eco.zbmer,2);assert.match(noteDi(g,'zbmer').flat().join(' '),/Troppo rumore/);
 g.round=2;assert.match(noteDi(g,'zbmer').flat().join(' '),/Rimbomba/);assert.match(statoDi(g).flat().join(' '),/rimbomba nei Mercati Generali/);g.round=3;assert.doesNotMatch(noteDi(g,'zbmer').flat().join(' '),/Rimbomba|Troppo rumore/);
 assert.ok(!scontro(3,'zbmer','VCO',{VCO:{inf:6,art:2},VFO:{inf:3}}).sp.eco.zbmer)});
test('dove rimbomba gli infetti arrivano da 2 territori, fino a 4 unità; i vivi no',()=>{
 const g=pronta(2);g.sp.eco={zbmer:2};g.reg.zbsta.own='VFO';E.add(g,'zbsta','VFO','inf',8);const v=(n,i,u)=>E.dests(g,n,i,'L',u);
 assert.equal(v('VFO','zbsta',{inf:4}).zbmer,'galleria');assert.ok(!v('VFO','zbsta',{inf:5}).zbmer);g.sp.eco={};assert.ok(!v('VFO','zbsta',{inf:4}).zbmer);
 g.sp.eco={zbsta:2};E.add(g,'zbmer','VCO','inf',4);assert.notEqual(v('VCO','zbmer',{inf:4}).zbsta,'galleria')});
test('dadi: attirati dal rumore gli infetti, in punta di piedi i vivi che attaccano senza unità rumorose',()=>{
 const g=pronta(2);g.reg.zbmer.own='VCO';E.add(g,'zbmer','VCO','inf',4);E.add(g,'zbmer','VFO','inf',4);assert.doesNotMatch(note(g,'zbmer'),/attirati/);g.sp.eco={zbmer:2};assert.match(note(g,'zbmer'),/attirati dal rumore/);
 g.reg.zbmer.own='VFO';assert.match(note(g,'zbmer'),/in punta di piedi/);E.add(g,'zbmer','VCO','art',1);assert.doesNotMatch(note(g,'zbmer'),/in punta di piedi/)});
test('Tutti in pantofole: niente eco nuova e niente dadi dal rumore, solo per questo round',()=>{
 const g=pronta(2);g.sp.eco={zbmer:2};g.reg.zbmer.own='VCO';E.add(g,'zbmer','VCO','art',4);E.add(g,'zbmer','VFO','inf',4);CARTE.zbpant.do(g,'VCO');assert.doesNotMatch(note(g,'zbmer'),/attirati/);
 for(const _ of E.runBattle(g,E.createBattle(g,'zbmer')));assert.notEqual(g.sp.eco.zbmer,3);g.round=3;assert.notEqual(g.sp.zitti,g.round)});
test('la cura: provette a inizio round, massimo 2, perse in mano agli infetti, ferme dove si combatte',()=>{
 const g=pronta(2);g.reg.zbosp.own='VSO';g.reg.zbser.own='VCO';g.reg.zbacq.own='VFO';g.sp.prov={zbosp:2,zbser:0,zbacq:2};pk().round(g);assert.deepEqual(g.sp.prov,{zbosp:2,zbser:1,zbacq:1});
 E.add(g,'zbser','VCO','inf',2);E.add(g,'zbser','VBR','inf',2);pk().round(g);assert.deepEqual(g.sp.prov,{zbosp:2,zbser:1,zbacq:0});g.round=1;g.reg.zbser.u={};pk().round(g);assert.equal(g.sp.prov.zbser,1)});
test('la cura fa vincere i vivi solo con 6 provette e solo dal round 6',()=>{
 const g=nuova();g.sp.prov={zbosp:2,zbser:2,zbacq:2};g.round=5;assert.ok(!pk().fine(g));g.round=6;assert.equal(pk().fine(g).w,'AL');g.sp.prov.zbacq=1;assert.ok(!pk().fine(g))});
test('La provetta di scorta vale solo in un laboratorio dei vivi non ancora pieno',()=>{
 const g=pronta(2);g.reg.zbosp.own='VSO';g.reg.zbser.own='NEU';g.reg.zbacq.own='VFO';g.sp.prov={zbosp:1,zbser:0,zbacq:0};assert.deepEqual(CARTE.zbprov.mete(g,'VSO'),['zbosp']);CARTE.zbprov.do(g,'VSO','zbosp');assert.equal(g.sp.prov.zbosp,2);assert.deepEqual(CARTE.zbprov.mete(g,'VSO'),[])});
test('partite intere: le tre regole si vedono, e nessuna cura prima del round 6',()=>{
 const v={};for(let s=0;s<8;s++){const g=nuova({seed:s*7919+1,combat:s%2?'dcol':'d6'});for(let k=0;k<12&&!g.over;k++)playRound(g);const t=diario(g);for(const r of['Chi cade si rialza','Il rumore rimbomba','Qualcuno guarisce','una provetta nuova'])v[r]=(v[r]||0)+t.includes(r);if(/cura/.test(g.over?.why))assert.ok(g.round>=6)}
 for(const r in v)assert.ok(v[r]>=5,`${r} ${v[r]}`)});
