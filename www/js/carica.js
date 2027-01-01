// Ogni guerra si scarica quando serve: all'avvio ci sono solo i dati del menu. Chi ha tabelle da riempire si iscrive con quando(): la sua funzione
// viene chiamata una volta per ogni guerra caricata, anche se era già arrivata prima. Chi apre una guerra aspetta carica() (vedi docs/SVILUPPO.md).
import {PACCHI,PESI} from './pacchi.js';import {ERE} from './ere.js';import {VERSIONE} from './versione.js';
// mappe delle guerre senza pacchetto; il mondo (ww) c'è sempre
const map=(m,c)=>Promise.all([m,c]).then(([m,c])=>({mappa:m.default,carta:c?.default})),
 VIE={vn:()=>map(import('./mappe/vn.js')),kr:()=>map(import('./mappe/kr.js')),gg:()=>map(import('./mappe/gg.js')),gf:()=>map(import('./mappe/gf.js')),
  no:()=>map(import('./mappe/no.js'),import('./mappe/no-terra.js')),st:()=>map(import('./mappe/st.js'),import('./mappe/st-terra.js')),cp:()=>map(import('./mappe/cp.js'),import('./mappe/cp-terra.js')),
  fa:()=>map(import('./mappe/fa.js'),import('./mappe/fa-terra.js')),al:()=>map(import('./mappe/al.js'),import('./mappe/al-terra.js')),si:()=>map(import('./mappe/si.js'),import('./mappe/si-terra.js')),...PESI};
export const TUTTE=Object.keys(VIE);
const fatte=new Map(),corso={},subs=[],ere=[],prima=[];let figure=null,disegni=0;
// f(teatro,{mappa,carta,chi,carte…})
export const quando=f=>{subs.push(f);for(const [k,d] of fatte)f(k,d)};
// f() quando arrivano le figure delle altre epoche (servono solo alle guerre a pacchetto)
export const quandoEre=f=>{ere.push(f);if(disegni)f()};
// f(teatro) può chiedere altri file, per esempio la lingua: si aspettano prima di aprire la guerra
export const insieme=f=>prima.push(f);
export const pronta=k=>!VIE[k]||fatte.has(k);
export const caricate=()=>[...fatte.keys()];
const epoche=()=>figure??=import('./ere/figure.js').then(m=>{for(const e in m.default)Object.assign(ERE[e],m.default[e]);disegni=1;for(const f of ere)f()},e=>{figure=null;throw e});
// pagina di una versione e file di un'altra non vanno mescolati: il confronto passa dalla stessa strada dei file (memoria senza rete oppure sito).
// Dopo un tentativo di ricarica andato a vuoto (la memoria del browser dà ancora la pagina vecchia) si va avanti comunque
const NV='settefronti.ricarica',gia=()=>{try{return sessionStorage.getItem(NV)}catch{return VERSIONE}};let stessa=0;
async function versione(){if(!globalThis.document||stessa>Date.now()-6e4)return;let t='';try{const r=await fetch(new URL('versione.js',import.meta.url),{cache:'no-store'});if(r.ok)t=await r.text()}catch{}const v=t.match(/VERSIONE='(.+?)'/)?.[1];if(v&&v!==VERSIONE&&gia()!==v)throw Object.assign(Error('È uscita una versione nuova'),{vecchia:v});stessa=Date.now()}
// vero se la pagina sta per ripartire con la versione nuova
export const riparte=e=>{if(!e?.vecchia)return false;try{sessionStorage.setItem(NV,e.vecchia)}catch{return false}location.reload();return true};
const riprova=async f=>{try{return await f()}catch(e){if(e.vecchia||!globalThis.document)throw e;await new Promise(r=>setTimeout(r,900));return f()}};
export function carica(k){if(pronta(k))return Promise.resolve();return corso[k]??=riprova(()=>Promise.all([VIE[k](),PACCHI[k]&&epoche(),versione(),...prima.map(f=>f(k))])).then(([d])=>{fatte.set(k,d);if(PACCHI[k])Object.assign(PACCHI[k],d);for(const f of subs)f(k,d)}).finally(()=>{delete corso[k]})}
// per le prove e gli strumenti: tutto insieme, sempre nello stesso ordine
export async function caricaTutto(){for(const k of TUTTE)await carica(k);return PACCHI}
// messaggi che arrivano da un altro dispositivo: se parlano di una guerra non ancora caricata aspettano in fila, nell'ordine in cui sono arrivati.
// guerra(m) dice il teatro del messaggio; segno(1|0|-1): comincia, finisce, non riesce (si riprova da soli)
export const inFila=(f,guerra,segno=()=>{})=>{let q=null;const io=m=>{if(q)return void q.push(m);const k=guerra(m);if(!k||pronta(k))return f(m);q=[m];segno(1);const prova=()=>carica(k).then(()=>{const l=q;q=null;segno(0);for(const x of l)io(x)},e=>{if(riparte(e))return;segno(-1);setTimeout(prova,3000)});prova()};io.ferma=()=>!!q;return io};
