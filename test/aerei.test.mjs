// Atterraggio: territorio amico, portaerei con posto, altrimenti aerei perduti. E l'avviso prima di confermare
import './tutto.mjs';
import test from 'node:test';import assert from 'node:assert/strict';
import * as E from '../www/js/engine.js';import {IDS,R,NAT} from '../www/js/data.js';import {viewFor} from '../www/js/view.js';
const nuova=()=>{const g=E.newGame({human:['USA'],scen:'1942',combat:'d6',victory:'cap',seed:5});for(const i of IDS)g.reg[i].u={};g.phase=2;return g};
// un mare lontano da ogni pista alleata, con un mare vicino altrettanto isolato
const isolato=(g,d=2)=>IDS.filter(i=>R[i].sea&&!Object.keys(E.airReach(i,d)).some(j=>E.friendlyTerr(g,'USA',j)));
const soli=g=>{for(const i of IDS)if(!R[i].sea&&i!==NAT.USA.cap)g.reg[i].own='JAP';return g};
const posa=g=>{let k=0;for(const L of E.landings(g)){E.land(g,L,L.opt[0]);assert.ok(k++<50)}assert.equal(E.landings(g).length,0,'tutti sistemati')};
const mare=()=>{const g=soli(nuova()),L=isolato(g),i=L.find(i=>R[i].adj.some(j=>L.includes(j)));assert.ok(i,'serve un mare isolato');return{g,i,j:R[i].adj.find(j=>L.includes(j))}};
test('senza pista né portaerei gli aerei sono distrutti',()=>{const {g,i}=mare();E.add(g,i,'USA','ftr',2);E.add(g,i,'USA','bmb',1);posa(g);assert.deepEqual(g.reg[i].u,{});assert.equal(g.nat.USA.cas.ftr??0,2);assert.ok(g.log.some(l=>/aerei perduti/.test(l.t)))});
test('la portaerei ne salva 2, i bombardieri strategici no',()=>{const {g,i,j}=mare();E.add(g,i,'USA','ftr',2);E.add(g,i,'USA','tac',1);E.add(g,i,'USA','bmb',1);E.add(g,j,'USA','cv',1);posa(g);assert.deepEqual(g.reg[i].u,{});assert.deepEqual(g.reg[j].u.USA,{cv:1,tac:1,ftr:1})});
test('la portaerei alleata vale, quella nemica no',()=>{for(const [n,c] of[['UK',2],['JAP',0]]){const {g,i,j}=mare();E.add(g,i,'USA','ftr',2);E.add(g,j,n,'cv',1);posa(g);assert.equal(g.reg[j].u.USA?.ftr||0,c)}});
test('chi è a bordo resta; se la portaerei affonda deve cercare un altro posto',()=>{const {g,i}=mare();E.add(g,i,'USA','ftr',2);E.add(g,i,'USA','cv',1);posa(g);E.deploy(g);assert.equal(E.landings(g).length,0);E.add(g,i,'USA','ftr',1);assert.deepEqual(E.landings(g).map(l=>l.u),[{ftr:1}],'il terzo non ha posto');posa(g);assert.equal(g.reg[i].u.USA.ftr,2);E.add(g,i,'USA','cv',-1);posa(g);assert.deepEqual(g.reg[i].u,{})});
test('con una pista vicina si propone prima la terra e poi la portaerei',()=>{const g=nuova(),i=IDS.find(i=>R[i].sea&&R[i].adj.some(j=>E.friendlyTerr(g,'USA',j)));E.add(g,i,'USA','ftr',1);E.add(g,i,'USA','cv',1);const [L]=E.landings(g);assert.ok(!R[L.opt[0]].sea);assert.ok(L.opt.includes(i));E.land(g,L,i);assert.equal(g.reg[i].u.USA.ftr,1);assert.equal(E.landings(g).length,0)});
test('due gruppi non si rubano lo stesso posto',()=>{const {g,i,j}=mare();E.add(g,i,'USA','ftr',2);E.add(g,i,'UK','ftr',2);E.add(g,j,'USA','cv',1);posa(g);assert.equal((g.reg[j].u.USA.ftr||0)+(g.reg[j].u.UK?.ftr||0),2)});
test('aerei su terra nemica non conquistata',()=>{const g=nuova(),i=IDS.find(i=>!R[i].sea&&g.reg[i].own==='JAP'&&!Object.keys(E.airReach(i)).some(j=>E.friendlyTerr(g,'USA',j)));assert.ok(i);E.add(g,i,'USA','ftr',1);posa(g);assert.deepEqual(g.reg[i].u,{})});
test('avviso: perduti, incerti, salvi, e la portaerei che se ne va',()=>{const g=nuova(),N=g.nat.USA,dopo=(f,t,u,k)=>N.orders.push({from:f,to:t,u,k});
  const b=IDS.filter(i=>E.friendlyTerr(g,'USA',i)),t=IDS.find(t=>!R[t].sea&&g.reg[t].own!=='NEU'&&!E.friendlyTerr(g,'USA',t)&&!Object.keys(E.airReach(t)).some(j=>b.includes(j)));const f=IDS.find(i=>i!==t&&R[i].sea&&E.airReach(i)[t]);
  E.add(g,f,'USA','ftr',2);g.imb={[f]:{USA:{ftr:2}}};E.add(g,f,'USA','cv',1);dopo(f,t,{ftr:2},'A');assert.deepEqual(E.rientro(g,'USA'),[],'la portaerei li riprende');
  g.reg[f].u.USA={ftr:2};const r=JSON.stringify(g);assert.deepEqual(E.rientro(g,'USA').map(x=>[x.reg,x.persi,x.forse]),[[t,{ftr:2},{}]]);assert.equal(JSON.stringify(g),r,'non cambia la partita');
  E.add(g,f,'USA','inf',1);dopo(f,t,{inf:1},'L');const [x]=E.rientro(g,'USA');assert.deepEqual([x.persi,x.forse,x.via],[{},{ftr:2},[t]]);
  const m=mare(),h=m.g;E.add(h,m.i,'USA','cv',1);E.add(h,m.i,'USA','ftr',2);h.imb={[m.i]:{USA:{ftr:2}}};assert.deepEqual(E.rientro(h,'USA'),[]);const lontano=IDS.find(z=>R[z].sea&&!(z in E.airReach(m.i)));assert.equal(E.rientro(h,'USA',[{from:m.i,to:lontano,u:{cv:1},k:'N'}])[0].persi.ftr,2);
  assert.deepEqual(E.rientro(viewFor(h,['USA']),'USA'),[],'vale anche sul telefono di chi si unisce')});
