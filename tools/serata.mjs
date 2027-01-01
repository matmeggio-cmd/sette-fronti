// Dati per i punti di partenza della serata breve. Uso: for s in 1942 1939 …; do node tools/serata.mjs $s d6 1400 1; done > dati.txt; python3 tools/serata.py dati.txt
import '../test/tutto.mjs';
import * as E from '../www/js/engine.js';import {SERA,mods4} from '../www/js/modes.js';import {playRound} from '../test/sim.mjs';
const [,,scen,combat,N,off]=process.argv;const K=['units','adv','crt','ev','obj','tech','alc','nuc','cmd','pat'];SERA.h={};SERA.b={};
let q=(+off+1)*48271;const rn=()=>(q=q*48271%2147483647)/2147483647;
for(let s=0;s<+N;s++){const mods={};for(const k of K)if(rn()<.5)mods[k]=1;const g=E.newGame({human:[],combat,victory:'sera',scen,mods,seed:rn()*2**31|0});const m=g.cfg.mods;let v=null;while(!v)v=playRound(g);const p=E.punti(g);console.log(scen,combat,p.AX-p.AL,...K.map(k=>m[k]?1:0))}
