// Le regole di Atene contro Sparta, una prova per ciascuna.
import './tutto.mjs';
import test from 'node:test';import assert from 'node:assert/strict';import * as E from '../www/js/engine.js';import {CARTE} from '../www/js/carte.js';import {SCEN} from '../www/js/modes.js';import {playRound} from './sim.mjs';import {noteDi,statoDi} from '../www/js/regole.js';
const nuova=(o={})=>E.newGame({human:[],scen:'grecia',combat:'d6',victory:'vc',seed:5,...o}),ROTTA=['gcpro','gctra','gcege','gcsrn'];
const mari=(g,o={})=>{for(const i in g.reg)if(['gcion','gcsic','gcgco','gclac','gcsrn','gcmir','gcege','gctra','gcica','gcpro','gcpon'].includes(i))g.reg[i].u={};for(const i in o)for(const [n,k] of Object.entries(o[i]))E.add(g,i,n,'dd',k);return g};
const senzaStress=g=>{g.nat.YAT.stress=0;return g},detto=(g,r)=>g.log.filter(l=>r.test(l.t)).length,nave=(g,i,n)=>E.cnt(g.reg[i].u[n]||{},'N');
test('Lunghe Mura: con la flotta ateniese nel golfo Atene non si attacca; con la flotta nemica almeno pari sì',()=>{
 let g=mari(nuova(),{gcsrn:{YAT:3}});E.phaseEconomy(g);assert.ok(!g.sp.ass);for(const n of['YSP','YCO','YTE'])assert.equal(E.allowed(g,n,'gcate','L'),false,n);assert.ok(E.allowed(g,'YTE','gcatt','L'),'l’Attica è fuori dalle mura');assert.ok(E.allowed(g,'YDE','gcate','L'),'gli alleati entrano');
 g=mari(nuova(),{gcsrn:{YAT:3,YCO:2}});E.phaseEconomy(g);assert.ok(!g.sp.ass,'due navi contro tre non bastano');
 g=mari(nuova(),{gcsrn:{YAT:2,YCO:2}});E.phaseEconomy(g);assert.equal(g.sp.ass,1);assert.ok(E.allowed(g,'YTE','gcate','L'));assert.equal(detto(g,/sotto assedio/),1);
 mari(g,{gcsrn:{YAT:2}});assert.ok(E.allowed(g,'YTE','gcate','L'),'l’assedio vale per tutto il round');g.round=2;E.phaseEconomy(g);assert.equal(E.allowed(g,'YTE','gcate','L'),false);
 g=mari(nuova());E.phaseEconomy(g);assert.ok(!g.sp.ass,'golfo vuoto: nessun assedio')});
test('Strada del grano: pane se è aperta, fame se si spezza in un anello qualsiasi',()=>{
 const prova=f=>{const g=senzaStress(mari(nuova()));f(g);const s=g.nat.YAT.stress;E.phaseEconomy(g);return[detto(g,/Il grano del Mar Nero/),detto(g,/strada del grano è chiusa/),g.nat.YAT.stress-s]};
 assert.deepEqual(prova(()=>{}).slice(0,2),[1,0]);
 for(const i of['gcbiz','gcses'])assert.deepEqual(prova(g=>{g.reg[i].own='YSP';g.reg[i].u={YSP:{inf:3}}}).slice(0,2),[0,1],i);
 for(const i of ROTTA)assert.deepEqual(prova(g=>E.add(g,i,'YCO','dd',1)).slice(0,2),[0,1],i);
 assert.deepEqual(prova(g=>{E.add(g,'gcege','YCO','dd',2);E.add(g,'gcege','YDE','dd',3)}).slice(0,2),[1,0],'la scorta basta');
 const a=nuova(),b=nuova();for(const g of[a,b])senzaStress(mari(g));E.add(b,'gcpro','YCO','dd',1);E.phaseEconomy(a);E.phaseEconomy(b);assert.equal(a.nat.YAT.mat-b.nat.YAT.mat,3);assert.equal(b.nat.YAT.stress-a.nat.YAT.stress,2)});
test('Oro del Gran Re: dal round 3, a chi ha meno navi; pari niente; chi attacca la Persia lo perde',()=>{
 const con=(r,o)=>{const g=mari(nuova(),o);g.round=r;return g},oro=g=>{E.phaseEconomy(g);return g.log.filter(l=>/L’oro del Gran Re/.test(l.t)).map(l=>l.t)},P={gcsrn:{YAT:4},gcgco:{YCO:2}};
 assert.equal(oro(con(2,P)).length,0);let g=con(3,P);assert.match(oro(g)[0],/3 monete e 1 trireme/);assert.equal(nave(g,'gcgco','YCO'),3);
 g=con(3,{gcsrn:{YAT:2},gcgco:{YCO:5}});assert.equal(oro(g).length,1);assert.equal(nave(g,'gcsrn','YAT'),3);
 assert.equal(oro(con(3,{gcsrn:{YAT:3},gcgco:{YCO:3}})).length,0);
 g=con(3,P);E.phaseEconomy(g);E.turnOrder(g);E.launchCarriers(g);g.reg.gcsar.u={NEU:{inf:1}};g.reg.gcsar.nside='AL';E.add(g,'gcsar','YSP','arm',30);for(const _ of E.runBattle(g,E.createBattle(g,'gcsar')));assert.equal(g.reg.gcsar.own,'YSP');assert.ok(g.sp.off.AX);
 const n=detto(g,/L’oro del Gran Re/);mari(g,P);g.round=4;E.phaseEconomy(g);assert.equal(detto(g,/L’oro del Gran Re/),n,'il Gran Re si è offeso')});
test('carte: la peste, Pilo, le navi sopra l’Istmo e Argo',()=>{
 let g=nuova(),f=g.reg.gcate.u.YAT.inf,s=g.nat.YAT.stress;CARTE.gcpeste.do(g,'YSP');assert.equal(g.reg.gcate.u.YAT.inf,f-2);assert.equal(g.nat.YAT.stress,s+2);
 f=g.reg.gcmes.u.YSP.inf;s=g.nat.YSP.stress;CARTE.gcpilo.do(g,'YAT');assert.equal(g.reg.gcmes.u.YSP.inf,f-1);assert.equal(g.nat.YSP.stress,s+2);
 mari(g,{gcgco:{YCO:4}});assert.ok(CARTE.gcdiolkos.se(g,'YCO'));CARTE.gcdiolkos.do(g,'YCO','gcsrn');assert.equal(nave(g,'gcsrn','YCO'),3);assert.equal(nave(g,'gcgco','YCO'),1);g.reg.gccor.own='YAT';assert.ok(!CARTE.gcdiolkos.se(g,'YCO'));
 assert.ok(!CARTE.gcargo.se(g,'YAT'));g.round=3;assert.ok(CARTE.gcargo.se(g,'YAT'));CARTE.gcargo.do(g,'YAT');assert.equal(g.reg.gcarg.own,'YAT');assert.ok(E.cnt(g.reg.gcarg.u.YAT,'L')>=6);assert.ok(!CARTE.gcargo.se(g,'YAT'))});
test('vittoria per obiettivi: Atene o due porti dell’impero; Sparta o due città alleate',()=>{const c=SCEN.grecia.cap,p=(g,i,n)=>g.reg[i].own=n;let g=nuova();assert.ok(!c.AX(g)&&!c.AL(g));p(g,'gcbiz','YSP');assert.ok(!c.AX(g));p(g,'gcles','YCO');assert.ok(c.AX(g));p(g,'gcmeg','YAT');assert.ok(!c.AL(g));p(g,'gcsir','YDE');assert.ok(c.AL(g));g=nuova();p(g,'gcate','YTE');assert.ok(c.AX(g));p(g,'gcspa','YAT');assert.ok(c.AL(g))});
test('note e situazione raccontano lo stato delle regole',()=>{const g=mari(nuova(),{gcsrn:{YAT:3}});for(const i of['gcate','gcsrn','gcbiz','gcpro','gcsar'])assert.ok(noteDi(g,i).length,i);assert.equal(statoDi(g).length,3)});
test('l’IA gioca con le tre regole: assedi, fame e oro capitano davvero',()=>{let a=0,f=0,o=0;for(let s=0;s<12;s++){const g=nuova({seed:s*7919+1}),visti=new Set();for(let r=0;r<10&&!g.over;r++){playRound(g);for(const l of g.log)if(!visti.has(l)){visti.add(l);if(/sotto assedio/.test(l.t))a++;if(/grano è chiusa/.test(l.t))f++;if(/^L’oro del Gran Re/.test(l.t))o++}}}assert.ok(a>0&&f>0&&o>20,`assedi ${a}, fame ${f}, oro ${o}`)});
