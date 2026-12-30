// Le scelte di «Nuova partita», salvate a ogni tocco: mappa, difficoltà, dadi e regole valgono per tutte le mappe; nazioni e obiettivo si ricordano mappa per mappa.
// Possono arrivare da un file: si tengono solo i valori che il gioco conosce.
import {SCEN,ALC,MODS,TATTICHE} from './modes.js';import {LEVELS} from './ai.js';
export const CHIAVE='settefronti.scelte';
const og=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{},ha=(o,k)=>typeof k==='string'&&Object.hasOwn(o,k);
// l'obiettivo dev'essere possibile in quella mappa
export const vale=(s,v)=>({vc:!!SCEN[s].vc,cap:true,eco:!!ALC.eco[s],lim:s==='1942',sera:true})[v]===true;
export function pulite(x){if(!x||typeof x!=='object'||Array.isArray(x))return null;const o={m:{}};
  if(ha(SCEN,x.scen))o.scen=x.scen;if(ha(SCEN,x.ul)||ha(TATTICHE,x.ul))o.ul=x.ul;if(ha(LEVELS,x.lv))o.lv=x.lv;if(['d6','dcol'].includes(x.combat))o.combat=x.combat;o.hot=x.hot===true;if([0,2,4,7].includes(x.tm))o.tm=x.tm;
  if(x.mods){o.mods={};for(const k in og(x.mods))if(ha(MODS,k))o.mods[k]=x.mods[k]?1:0}
  for(const s in og(x.m))if(ha(SCEN,s)){const q=og(x.m[s]),n=Array.isArray(q.n)?[...new Set(q.n)].filter(a=>SCEN[s].nat.includes(a)):[],r={};if(n.length)r.n=n;if(vale(s,q.v))r.v=q.v;if(r.n||r.v)o.m[s]=r}
  return o}
// aggiunge le scelte di adesso a quelle già salvate
export const segna=(x,cfg,nat)=>pulite({...pulite(x),scen:cfg.scen,ul:cfg.scen,lv:cfg.lv,combat:cfg.combat,hot:!!cfg.hot,tm:cfg.tm||0,mods:cfg.mods,m:{...pulite(x)?.m,[cfg.scen]:{n:[...nat],v:cfg.victory}}});
// le riporta nelle impostazioni della prossima partita
export function riporta(cfg,x){x=pulite(x);if(!x)return cfg;const o={...cfg};for(const k of['scen','lv','combat','hot','tm','mods'])if(x[k]!==undefined)o[k]=x[k];const q=x.m[o.scen];if(q?.n)o.human=q.n;if(q?.v)o.victory=q.v;return o}
