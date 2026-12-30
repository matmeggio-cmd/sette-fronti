// Lingue della battaglia tattica: si ragiona e si salva in italiano, si traduce solo a schermo. La lingua è quella scelta nel gioco.
import {TESTI} from './testi.js';
export const righe=()=>TESTI.trim().split('\n').map(r=>r.split('¦').map(x=>x.trim()));
const D={en:{},es:{}};for(const [a,b,c] of righe()){D.en[a]=b;D.es[a]=c}
const scelta=()=>{let s=null;try{s=localStorage.getItem('settefronti.lingua')}catch{}if(['it','en','es'].includes(s))return s;for(const l of globalThis.navigator?.languages||[]){const k=String(l).slice(0,2).toLowerCase();if(['it','en','es'].includes(k))return k}return'en'};
export let lingua=scelta();export const usa=l=>{lingua=l};
export const manca=new Set();
const trova=k=>{if(lingua==='it')return k;const v=D[lingua][k];if(v===undefined){manca.add(k);return k}return v};
// dove un turno dura settimane si dice «turno» al posto di «giorno», solo a schermo
let TURNI_=0;export const aTurni=x=>{TURNI_=x};
const PAROLE={it:[['da domani','dal prossimo turno'],['per domani','per il prossimo turno'],['oggi','in questo turno'],['giorno','turno']],en:[['from tomorrow','from next turn'],['for tomorrow','for next turn'],['today','this turn'],['day','turn']],es:[['desde mañana','desde el próximo turno'],['para mañana','para el próximo turno'],['hoy','en este turno'],['día','turno']]};
const parole=t=>TURNI_?PAROLE[lingua].reduce((t,[a,b])=>t.replace(new RegExp(`(?<![\\p{L}])${a}(?![\\p{L}])`,'giu'),x=>x[0]===x[0].toUpperCase()?b[0].toUpperCase()+b.slice(1):b),t):t;
const metti=(k,v)=>parole(trova(k)).replace(/\{(\d)\}/g,(_,j)=>v[j]);
// frase con pezzi variabili: L`Vale ${n} punti` cerca «Vale {0} punti»
export const L=(q,...v)=>metti(q.reduce((a,x,j)=>a+'{'+(j-1)+'}'+x),v);
// nome o frase già pronta; i numeri dentro diventano segnaposto se la frase intera non c'è
export const N=s=>{if(lingua==='it'||s in D[lingua])return parole(trova(s));const v=[];return metti(s.replace(/\d+/g,x=>'{'+(v.push(x)-1)+'}'),v)};
