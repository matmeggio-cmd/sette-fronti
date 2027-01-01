// Le regole della guerra civile americana, una prova per ciascuna.
import './tutto.mjs';
import test from 'node:test';import assert from 'node:assert/strict';import * as E from '../www/js/engine.js';import {CARTE} from '../www/js/carte.js';import {playRound} from './sim.mjs';
import {noteDi,statoDi,oltremare,chiuso} from '../www/js/regole.js';
const nuova=(o={})=>E.newGame({human:[],scen:'secessione',combat:'d6',victory:'vc',seed:5,...o}),vuota=g=>{for(const i in g.reg)g.reg[i].u={};return g};
const pronta=round=>{const g=nuova();if(round)g.round=round;E.phaseEconomy(g);E.turnOrder(g);E.launchCarriers(g);return vuota(g)},note=(g,i)=>E.createBattle(g,i).notes.join(' '),combatti=(g,i)=>{for(const _ of E.runBattle(g,E.createBattle(g,i)));};
const PORTI=['cwnor','cwwil','cwcha','cwsav','cwmob','cwnol','cwgal'],OVEST=['cwark','cwshr','cwgal','cwtex','cwokl','cwmow'];
test('blocco navale: 1 moneta e 1 ferro per porto aperto, solo alla Confederazione',()=>{
 const g=vuota(nuova()),somma=()=>['TVI','TTE'].reduce((s,n)=>s+oltremare(g,n)[0],0);assert.equal(somma(),7);assert.deepEqual(oltremare(g,'TVI'),[4,4,0]);assert.deepEqual(oltremare(g,'TTE'),[3,3,0]);assert.equal(oltremare(g,'TPO'),null);assert.equal(oltremare(g,'TOV'),null);
 E.add(g,'cwsca','TPO','dd',1);assert.equal(somma(),5,'una nave davanti a Charleston chiude anche Savannah');E.add(g,'cwsca','TVI','cr',1);assert.equal(somma(),7,'il mare conteso non è bloccato');
 E.add(g,'cwsge','TPO','tra',3);assert.equal(somma(),7,'i vaporetti non bloccano');g.reg.cwnol.own='TOV';assert.equal(somma(),6);for(const i of PORTI)g.reg[i].own='TPO';assert.equal(somma(),0)});
test('Mississippi: chi controlla il fiume lancia 2 dadi in più sulle rive, chiunque attacchi',()=>{
 const g=pronta();E.add(g,'cwmem','TTE','inf',3);E.add(g,'cwmem','TOV','inf',4);assert.doesNotMatch(note(g,'cwmem'),/cannoniere sul fiume/);
 E.add(g,'cwfba','TOV','dd',1);assert.match(note(g,'cwmem'),/cannoniere sul fiume/);E.add(g,'cwfal','TTE','dd',1);assert.doesNotMatch(note(g,'cwmem'),/cannoniere sul fiume/,'un tratto a testa: nessun vantaggio');
 g.reg.cwfba.u={};assert.match(note(g,'cwmem'),/cannoniere sul fiume/);E.add(g,'cwman','TVI','inf',3);E.add(g,'cwman','TPO','inf',4);assert.doesNotMatch(note(g,'cwman'),/cannoniere sul fiume/,'solo sulle rive')});
test('Mississippi: con le tre città all’Unione, l’Ovest confederato è tagliato fuori',()=>{
 const g=vuota(nuova());for(const i of['cwmem','cwvic'])g.reg[i].own='TOV';for(const i of OVEST)assert.equal(chiuso(g,i),false);g.reg.cwnol.own='TPO';
 for(const i of OVEST){assert.equal(chiuso(g,i),true,i);assert.equal(E.yieldOf(g,i,2),0,i)}assert.equal(chiuso(g,'cwcor'),false);g.reg.cwark.own='TOV';assert.equal(chiuso(g,'cwark'),false,'non vale per l’Unione')});
test('Kentucky: chi invade una metà spinge l’altra verso il nemico, con 3 fanterie in più',()=>{
 for(const [chi,m,altro,s]of[['TTE','cwpad','cwlou','TOV'],['TOV','cwlou','cwpad','TTE']]){const g=pronta();E.add(g,m,'NEU','inf',1);g.reg[m].nside=E.foe(chi==='TTE'?'AL':'AX');E.add(g,altro,'NEU','inf',2);E.add(g,m,chi,'inf',12);combatti(g,m);
  assert.equal(g.reg[m].own,chi);assert.equal(g.reg[altro].own,s);assert.equal(E.units(g,altro,s).inf,5);assert.equal(g.reg[altro].u.NEU,undefined)}});
test('Kentucky: se nessuno lo tocca, al round 4 si unisce all’Unione',()=>{
 const g=nuova();for(const r of[2,3]){g.round=r;E.phaseEconomy(g);assert.equal(g.reg.cwlou.own,'NEU')}g.round=4;E.phaseEconomy(g);for(const i of['cwlou','cwpad']){assert.equal(g.reg[i].own,'TOV');assert.ok(E.cnt(E.units(g,i,'TOV'),'L')>=4)}});
test('proclama di emancipazione: dal round 3, stress alla Confederazione e sollievo all’Unione',()=>{
 const g=nuova(),C=CARTE.cwproclama;g.round=2;assert.ok(!C.se(g,'TPO'));g.round=3;assert.ok(C.se(g,'TPO'));g.nat.TPO.stress=5;const a=g.nat.TVI.stress,b=g.nat.TTE.stress;C.do(g,'TPO');assert.equal(g.nat.TPO.stress,2);assert.equal(g.nat.TVI.stress,a+1);assert.equal(g.nat.TTE.stress,b+1)});
test('ogni regola scatta davvero nelle partite dell’IA',()=>{const c={inv:0,pace:0,taglio:0,porti:new Set()};for(let s=0;s<20;s++){const g=nuova({seed:s*7919+1});for(let k=0,v=null;!v&&k<10;k++){v=playRound(g);c.porti.add(PORTI.length&&['TVI','TTE'].reduce((q,n)=>q+oltremare(g,n)[0],0))}const T=g.log.map(l=>l.t).join('\n');c.inv+=/Kentucky è stato invaso/.test(T);c.pace+=/Kentucky ha scelto/.test(T);c.taglio+=/Mississippi è dell/.test(T)}
 assert.ok(c.inv>=3&&c.pace>=2&&c.taglio>=1&&c.porti.size>4,JSON.stringify({...c,porti:[...c.porti]}))});
test('note e situazione raccontano lo stato delle regole',()=>{const g=nuova();for(const i of['cwcha','cwmem','cwlou','cwtex'])assert.ok(noteDi(g,i).length,i);assert.equal(noteDi(g,'cwpit').length,0);assert.equal(statoDi(g).length,3)});
test('l’Unione dell’IA entra per prima in Kentucky in una parte delle partite',()=>{let u=0,c=0;for(let s=0;s<24;s++){const g=nuova({seed:s*7919+1});for(let k=0;k<4&&!g.over;k++)playRound(g);if(g.log.some(l=>/Kentucky è stato invaso/.test(l.t)))g.sp.ky==='AL'?u++:c++}assert.ok(u>=3&&c>=3,`Unione ${u}, Confederazione ${c}`)});
