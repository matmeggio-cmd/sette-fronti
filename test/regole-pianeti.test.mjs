// Le regole dei mondi del Faro, una prova per ciascuna.
import './tutto.mjs';
import test from 'node:test';import assert from 'node:assert/strict';import * as E from '../www/js/engine.js';import {CARTE} from '../www/js/carte.js';import {playRound} from './sim.mjs';
import {noteDi,statoDi,pk} from '../www/js/regole.js';
const nuova=(o={})=>E.newGame({human:[],scen:'pianeti',combat:'d6',victory:'vc',seed:5,...o}),pronta=(round=1,o)=>{const g=nuova(o);g.round=round;E.phaseEconomy(g);E.turnOrder(g);E.launchCarriers(g);for(const i in g.reg)g.reg[i].u={};return g};
const terra=(g,i,n)=>E.cnt(g.reg[i].u[n]||{},'L'),note=(g,i)=>E.createBattle(g,i).notes.join(' ');
const PORTALI=['piarv','piarn','piarr','piarb'];
const vie=(g,n,i,u)=>E.dests(g,n,i,'L',u);
test('portali: ogni arco porta a un solo altro arco, e in tre round li tocca tutti',()=>{
 for(const i of PORTALI){const visti=new Set();for(const r of[1,2,3]){const g=pronta(r),n=g.reg[i].own;E.add(g,i,n,'inf',4);const a=PORTALI.filter(j=>j!==i&&vie(g,n,i,{inf:4})[j]==='galleria');assert.equal(a.length,1,`${i} ${r}`);visti.add(a[0])}assert.equal(visti.size,3,i)}});
test('portali: passano fino a 8 unità, anche in un arco nemico, e gli altri territori non c’entrano',()=>{
 const g=pronta(1),[a,b]=pk().cielo(g).portali.find(([a,b])=>g.reg[a].own!==g.reg[b].own),n=g.reg[a].own;E.add(g,a,n,'inf',12);
 assert.equal(vie(g,n,a,{inf:8})[b],'galleria');assert.notEqual(vie(g,n,a,{inf:9})[b],'galleria');
 const r=E.execOrder(g,n,{k:'L',from:a,to:b,u:{inf:8}});assert.ok(r.ok,r.why);assert.equal(terra(g,b,n),8);assert.equal(terra(g,a,n),4);
 E.add(g,'pisol','RCO','inf',3);assert.ok(!Object.values(vie(g,'RCO','pisol',{inf:3})).includes('galleria'))});
// due sbarchi sullo stesso territorio, da una zona accesa e da una in ombra
const sbarco=(g,i,z,n,s)=>{for(const j in g.reg)g.reg[j].u={};g.landed={};g.reg[i].own=s;E.add(g,i,s,'inf',3);E.add(g,i,n,'inf',3);if(z)g.landed[i]={[z]:1};return note(g,i)};
test('raggio del Faro: due zone opposte accese, sei zone in tre round, 3 dadi in meno a chi sbarca',()=>{
 const viste=new Set();for(const r of[1,2,3]){const g=pronta(r),L=pk().cielo(g).luce;assert.equal(L.length,2);L.forEach(z=>viste.add(z));
  for(const z of Object.keys(g.reg).filter(z=>/^(piorb|pighi|piamb|pirot|piqui|pivuo)$/.test(z))){const t=sbarco(g,'pilan',z,'RCN','RCO');L.includes(z)?assert.match(t,/raggio del Faro/):assert.doesNotMatch(t,/raggio del Faro/)}
  assert.doesNotMatch(sbarco(g,'pilan',null,'RCN','RCO'),/raggio del Faro/)}
 assert.equal(viste.size,6)});
test('Specchi contro il Faro: spegne il raggio per il round in corso, non per il prossimo',()=>{
 const g=pronta(1),[z]=pk().cielo(g).luce;assert.match(sbarco(g,'pilan',z,'RCN','RCO'),/raggio del Faro/);CARTE.pispecchi.do(g,'RCO');assert.doesNotMatch(sbarco(g,'pilan',z,'RCN','RCO'),/raggio del Faro/);assert.equal(pk().cielo(g).luce.length,0);g.round=2;assert.equal(pk().cielo(g).luce.length,2)});
test('scudi planetari: 4 dadi in meno finché regge il generatore, e il raggio non si somma',()=>{
 for(const [gen,i,n,s] of[['picup','pimus','RCN','RCO'],['pigen','pidun','RCO','RCN']]){const g=pronta(1),L=pk().cielo(g).luce;
  for(const z of['piqui',...L]){const t=sbarco(g,i,z,n,s);assert.match(t,/scudo planetario/);assert.doesNotMatch(t,/raggio del Faro/)}
  assert.doesNotMatch(sbarco(g,i,null,n,s),/scudo planetario/,'dai portali, da terra e dalle capsule non conta');
  g.reg[gen].own=n;assert.doesNotMatch(sbarco(g,i,'piqui',n,s),/scudo planetario/);assert.match(noteDi(g,i).flat().join(' '),/Scudo spento/)}});
test('scudi: chi difende il proprio mondo, o chi ha il generatore, sbarca senza svantaggi',()=>{const g=pronta(1);assert.doesNotMatch(sbarco(g,'pimus','piqui','RNO','RCN'),/scudo planetario/)});
test('il generatore che cade finisce nel diario, e il raggio cambia zona ogni round',()=>{
 const g=pronta(1);E.add(g,'picup','RCN','inf',9);for(const _ of E.runBattle(g,E.createBattle(g,'picup')));const t=()=>JSON.stringify(g.log);
 if(g.reg.picup.own==='RCN')assert.match(t(),/scudo di Smeralda si spegne/);assert.match(t(),/Il raggio del Faro illumina/);assert.match(t(),/Portali aperti/)});
test('l’IA prende la Lanterna e usa i portali',()=>{let l=0,p=0;for(let s=0;s<6;s++){const g=nuova({seed:s*7919+1});for(let k=0;k<4&&!g.over;k++)playRound(g);l+=g.reg.pilan.own!=='NEU';p+=g.log.some(x=>/dall’Arco[^.]*all’Arco/.test(JSON.stringify(x)))}assert.ok(l>=4,`lanterna ${l}`);assert.ok(p>=1,`archi ${p}`)});
test('note e situazione raccontano portali, raggio e scudi',()=>{const g=nuova(),t=i=>noteDi(g,i).map(x=>x[0]).join();assert.match(t('piarv'),/Portale.*Scudo planetario/);assert.match(t('picup'),/Generatore/);assert.match(t('piamb'),/Raggio del Faro/);assert.equal(statoDi(g).length,3)});
