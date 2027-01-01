// Quanto dura una partita: round, battaglie, lanci e ordini per scenario, misurati su partite complete IA contro IA.
// I minuti sono una STIMA: ritmo delle persone (PASSO) per quantità misurate. Uso: node test/durata.mjs [partite] [vittoria] [scenari]
import './tutto.mjs';
import * as E from '../www/js/engine.js';import {SCEN} from '../www/js/modes.js';import {playRound} from './sim.mjs';
// secondi ipotizzati al tavolo: [svelti, normali]
export const PASSO={piano:[120,240],prod:[40,90],batt:[9,16],lancio:[2.5,4],fase:[45,75]};
const N=+process.argv[2]||16,vit=process.argv[3]||'vc',S=(process.argv[4]||Object.keys(SCEN).join()).split(',');
const med=(a,q)=>a.sort((x,y)=>x-y)[Math.min(a.length-1,a.length*q|0)];
for(const scen of S){const w={AX:0,AL:0,no:0},rd=[],bt=[],la=[],min=[[],[]];for(const c of['d6'])for(let s=0;s<N;s++){const g=E.newGame({human:[],combat:c,victory:SCEN[scen].vc||vit==='sera'?vit:'cap',scen,mods:{cmd:1,pat:1,crt:1,ev:1},seed:s*7919+1});let k=0,v=null,st={};while(!v&&k++<30)v=playRound(g,st);w[v||'no']++;const r=g.round-1,b=(st.L||0)+(st.N||0)+(st.S||0)+Object.entries(st).filter(([k])=>!['ok','ko','cap','L','N','S'].includes(k)).reduce((a,[,x])=>a+x,0);rd.push(r);bt.push(b/r);
    for(const j of[0,1])min[j].push(r*(PASSO.piano[j]+PASSO.prod[j]+PASSO.fase[j]+b/r*(PASSO.batt[j]+4*PASSO.lancio[j]))/60)}
  console.log(scen.padEnd(7),JSON.stringify(w).padEnd(26),'round',med(rd,.1),med(rd,.5),med(rd,.9),'| battaglie/round',(bt.reduce((a,b)=>a+b)/bt.length).toFixed(1),'| minuti mediana',med(min[0],.5)|0,'-',med(min[1],.5)|0,' lunga',med(min[0],.9)|0,'-',med(min[1],.9)|0)}
