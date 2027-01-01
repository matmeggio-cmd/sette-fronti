// Partite complete IA contro IA con controllo degli invarianti. Uso: node test/sim.mjs [partite] [dcol|d6] [cap|vc|lim]
import './tutto.mjs';
import * as E from '../www/js/engine.js';import * as A from '../www/js/ai.js';import {ORDER,IDS,R,U,RES,NAT} from '../www/js/data.js';
export function check(g){for(const i of IDS)for(const n in g.reg[i].u)for(const t in g.reg[i].u[n]){const c=g.reg[i].u[n][t];if(!(c>0&&Number.isInteger(c)))throw Error(`conteggio ${i} ${n} ${t} ${c}`);if(U[t].k==='N'&&!R[i].sea)throw Error('nave a terra '+i);if(t==='cf')throw Error('cf residuo')}
  for(const n of ORDER)for(const r of[...RES,'stress','medals','zone'])if(!(g.nat[n][r]>=0))throw Error(`${n} ${r}=${g.nat[n][r]}`)}
const tot=g=>{let s=0;for(const i of IDS)for(const n in g.reg[i].u)s+=E.cnt(g.reg[i].u[n]);return s};
export function playRound(g,st={}){E.phaseEconomy(g);A.pactPolicy(g);for(const n of ORDER)if(g.nat[n].alive)A.plan(g,n);E.turnOrder(g);const t0=tot(g)+(g.sp?.sal||0);
  for(const n of g.order)for(const o of g.nat[n].orders){const r=E.execOrder(g,n,o);st[r.ok?'ok':'ko']=(st[r.ok?'ok':'ko']||0)+1}
  if(tot(g)+(g.sp?.sal||0)!==t0)throw Error('unità perse in movimento');check(g);E.launchCarriers(g);
  for(let k=0;k<200;k++){const h=E.hotspots(g);if(!h.length)break;const b=E.createBattle(g,h[0].reg);st[b.type]=(st[b.type]||0)+1;for(const e of E.runBattle(g,b)){if(e.type==='ask'&&A.retreat(g,b))b.stop=true;if(e.type==='roll'&&!e.d6&&e.roll.length>10)throw Error('lancio >10')}if(b.captured)st.cap=(st.cap||0)+1;check(g)}
  for(const L of E.landings(g))E.land(g,L,L.opt[0]);if(E.landings(g).length)throw Error('aerei non atterrati');E.deploy(g);check(g);
  E.moraleCas(g);for(const n of g.order)A.medals(g,n);for(const n of g.order)if(g.nat[n].alive)E.evalStress(g,n);for(const n of g.order)E.relieve(g,n);E.penalties(g);check(g);
  for(const n of g.order)A.produce(g,n);check(g);return E.endRound(g)}
if(import.meta.url==='file://'+process.argv[1]){const N=+process.argv[2]||20,combat=process.argv[3]||'dcol',victory=process.argv[4]||'cap',scen=process.argv[5]||'1942',mods=Object.fromEntries((process.argv[6]||'').split(',').filter(Boolean).map(m=>[m,1]));const st={},w={},rd=[];const t=Date.now();
  for(let s=0;s<N;s++){const g=E.newGame({human:[],combat,victory,scen,mods,seed:s*7919+1});let k=0,v=null;while(!v&&k++<30)v=playRound(g,st);if(g.nuk){st.bombe=(st.bombe||0)+g.log.filter(l=>/^Bomba atomica su/.test(l.t)).length;for(const l of g.log)if(/^Bomba atomica su/.test(l.t)){const m='→'+l.t.match(/\((.*?)\)/)[1]+' r'+l.r;if(process.env.A)st[m]=(st[m]||0)+1}}w[v||'nessuno']=(w[v||'nessuno']||0)+1;rd.push(g.round-1);
    if(s===0||process.env.V)console.log(s,v,g.round-1,g.over?.why||'',ORDER.map(n=>n+':z'+g.nat[n].zone+'/'+IDS.filter(i=>g.reg[i].own===n).length).join(' '),JSON.stringify(E.vcCount(g)))}
  console.log(scen,combat,victory,Object.keys(mods).join('+'),JSON.stringify(w),'round medi',(rd.reduce((a,b)=>a+b)/N).toFixed(1),JSON.stringify(st),((Date.now()-t)/N|0)+'ms/partita')}
