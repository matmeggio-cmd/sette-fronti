// La prima battaglia: una lezione di pochi minuti con le schermate vere del gioco.
// Una guida osserva che cosa c'è sullo schermo e dice il prossimo gesto; tutto il resto resta bloccato.
import {SCEN} from './modes.js';import * as E from './engine.js';import {face} from './people.js';
Object.defineProperty(SCEN,'s_tutorial',{enumerable:false,value:{n:'Prima battaglia',d:'Montgomery contro Rommel.',t:'Tutorial',nat:['GER','ITA','UK'],sides:{GER:'AX',ITA:'AX',JAP:'AX',USSR:'AL',UK:'AL',USA:'AL',CHN:'AL'},names:{AX:'Asse',AL:'Alleati'},play:'egi lib alg meo sud smee smeo'.split(' '),own:{},max:9,focus:'egi',
  set:{UK:{egi:{inf:4,art:1,arm:2,ftr:1},meo:{inf:1}},GER:{lib:{inf:1,arm:1},alg:{inf:1}},ITA:{lib:{inf:1}}},cap:{AX:()=>false,AL:g=>g.reg.lib.own==='UK'},capT:'Conquista la Libia.'}});
export function create(){const g=E.newGame({scen:'s_tutorial',human:['UK'],combat:'d6',victory:'cap',seed:7,mods:{cmd:1}});g.cfg.mo=1;g.cfg.tut=1;for(const n of['GER','ITA'])g.nat[n].orders=[];return g}
// la prima battaglia si vince: cerca dadi che diano due turni di fuoco, una perdita e la conquista
export function lucky(g,i){let any=null;for(let s=1;s<3000;s++){const h=E.clone(g);h.seed=s;const b=E.createBattle(h,i);for(const _ of E.runBattle(h,b));if(!b.captured)continue;any=any??s;const l=Object.values(b.dead.AL).reduce((a,c)=>a+c,0);if(b.round===2&&l===1){any=s;break}}if(any!=null)g.seed=any;return any!=null}
const $=q=>document.querySelector(q),vis=q=>{const e=$(q);return e&&e.getClientRects().length?e:null};
// il primo passo valido è quello mostrato. sel: ciò che si può toccare; reg: territorio da toccare
const S=[
  {when:()=>vis('#full .np'),sel:'#full [data-a]',t:'Il giornale racconta la tua guerra a ogni round. Questa prima pagina è tutta per te.'},
  {when:()=>vis('#full [data-a=stop]'),sel:'#full [data-a=go]',t:'Il nemico resiste. In una partita vera potresti fermarti; oggi continuiamo.'},
  {when:()=>vis('#full [data-a=roll]'),sel:'#full [data-a=roll]',t:'Metti il dito sui dadi, trascinali e lanciali. Ogni unità colpisce con un numero pari o inferiore al suo valore.'},
  {when:()=>vis('#full [data-a=next]'),sel:'#full [data-a]',t:'I dadi segnati sono colpi a segno. Guarda chi cade, poi vai avanti.'},
  {when:()=>vis('#full [data-a=ok]'),sel:'#full [data-a=ok]',t:'La Libia è tua! Torna alla mappa.'},
  {when:g=>E.cnt(g.reg.lib.u.UK||{})>5&&vis('#full .bt')&&vis('#full [data-a=go]'),sel:'#full [data-a=go]',t:'Hai più del doppio delle truppe: l’abilità di Montgomery ti dà 2 dadi in più. Tocca «Combatti».'},
  {when:()=>vis('#full .bt')&&vis('#full [data-a=go]'),sel:'#full [data-a=go]',t:'Ecco le forze in campo. Quando sei pronto, tocca «Combatti».'},
  {when:()=>vis('#full .tray'),sel:'#full [data-a]',t:'Ora tira il nemico: chi difende risponde sempre al fuoco.'},
  {when:()=>vis('#sheet [data-a^=inv]'),sel:'#sheet [data-a^=inv]',t:'Qui vedi le probabilità prima di decidere. Sono buone: attacca!'},
  {when:g=>g.nat.UK.orders.length&&vis('#sheet [data-a=ok]'),sel:'#sheet [data-a=ok]',t:'L’ordine è scritto, e il nemico non lo vede. Confermalo.'},
  {when:()=>vis('#sheet [data-a^=u]'),reg:'lib',t:'Le tue truppe sono pronte. Tocca la Libia, il territorio evidenziato a ovest.'},
  {when:()=>vis('#sheet [data-a=ok]'),reg:'egi',t:'Sei Montgomery, in Egitto. Rommel è in Libia, qui accanto. Tocca l’Egitto per scegliere le truppe.'}];
export class Guide{constructor(get,ring,skip,see){this.get=get;this.see=see;this.k=-1;const e=this.e=document.createElement('aside');e.id='coach';e.setAttribute('role','status');e.innerHTML=`${face('UK')}<p></p><button>Salta</button>`;e.querySelector('button').onclick=skip;document.body.append(e);document.body.classList.add('tut');
    this.h=ev=>{const b=ev.target.closest?.('[data-a],#top button,#side button');if(!b||b.closest('#coach,#dlg'))return;this.look();const s=S[this.k];if(s?.sel&&b.closest(s.sel)||!s&&b.matches('#sheet [data-a=home]'))return;ev.stopPropagation();ev.preventDefault();this.nudge()};document.addEventListener('click',this.h,true);
    this.tm=setInterval(()=>this.look(),160);this.tr=setInterval(()=>{const r=S[this.k]?.reg;if(r)ring(r)},1100);this.look()}
  look(){const g=this.get();if(!g)return;const k=S.findIndex(s=>s.when(g));for(const x of document.querySelectorAll('.punta'))if(k<0||!S[k].sel||!x.matches(S[k].sel))x.classList.remove('punta');if(k>=0&&S[k].sel){const L=[...document.querySelectorAll(S[k].sel)];L.at(-1)?.classList.add('punta')}if(k===this.k)return;this.k=k;this.e.hidden=k<0;if(k>=0)this.e.querySelector('p').textContent=S[k].t;document.documentElement.style.setProperty('--co',k<0?'0px':this.e.offsetHeight+8+'px');if(k>=0&&S[k].reg)this.see(S[k].reg)}
  nudge(){this.e.classList.remove('no');void this.e.offsetWidth;this.e.classList.add('no')}
  // tocco sulla mappa: passa solo quello richiesto
  tap(i){/* si guarda adesso: un doppio tocco arriva prima del controllo periodico */this.look();if(S[this.k]?.reg===i)return true;this.nudge();return false}
  end(){clearInterval(this.tm);clearInterval(this.tr);document.removeEventListener('click',this.h,true);this.e.remove();document.body.classList.remove('tut');document.documentElement.style.removeProperty('--co')}}
