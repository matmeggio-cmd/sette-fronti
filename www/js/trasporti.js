// Truppe in mare: stanno sempre su una nave da trasporto ('tra', categoria 'T'). Le navi si comprano come le altre unità;
// ogni nazione ne ha alcune all'inizio. Una nave porta 2 fanterie, oppure 1 fanteria e 1 mezzo pesante.
import {R,IDS,U,NAT,MAP,TH} from './data.js';import * as E from './engine.js';
const LEGGERE=['inf','mar','par','sce'];
export const leggera=t=>LEGGERE.includes(t);
// quante navi servono per queste truppe
export const navi=u=>{let l=0,h=0;for(const t in u||{})if(U[t].k==='L')leggera(t)?l+=u[t]:h+=u[t];return Math.max(h,Math.ceil((h+l)/2))};
const unisci=(a,b,s=1)=>{const o={...a};for(const t in b)if(U[t].k==='L'&&!(o[t]=(o[t]||0)+s*b[t]))delete o[t];return o};
// chi può averne: nazioni che possono imbarcare fanterie
export const marina=(g,n)=>!NAT[n].mil&&!NAT[n].asciutta&&!(NAT[n].no||'').split(' ').includes('inf')&&!TH().no?.includes('tra')&&IDS.some(i=>R[i].sea&&E.inPlay(g,i));
// navi e truppe di n in ogni mare
export function stiva(g,n){const S={};for(const i of IDS)if(R[i].sea){const u=g.reg[i].u[n];if(u)S[i]={s:u.tra||0,u:unisci({},u)}}return S}
const di=(S,i)=>S[i]||(S[i]={s:0,u:{}}),libere=(S,i)=>Math.max(0,S[i].s-navi(S[i].u));
const chiuso=(g,n,i)=>E.foes(g,i,n,'N')>E.mates(g,i,n,'N');
// le navi vuote entro due mari raggiungono da sole chi si imbarca, se la rotta è libera
function vicine(g,n,S,z){const s=E.side(n),d={},o=[];for(const a of E.seaAdj(g,s,z)){d[a]=1;if(!chiuso(g,n,a))for(const b of E.seaAdj(g,s,a))if(b!==z&&!d[b])d[b]=2}
  for(const j in d)if(S[j]&&libere(S,j)&&!chiuso(g,n,j))o.push([j,d[j]]);return o.sort((a,b)=>a[1]-b[1]||libere(S,b[0])-libere(S,a[0])).map(x=>x[0])}
export const posto=(g,n,S,z)=>(S[z]?.s||0)+vicine(g,n,S,z).reduce((k,j)=>k+libere(S,j),0);
// la parte più grande di u che entra in s navi insieme a chi è già a bordo: prima un mezzo pesante per nave, poi le fanterie
export function entra(u,c,s){const o={},b={...c},m={...u},ts=Object.keys(u).sort((a,b)=>leggera(a)-leggera(b)||U[b].v-U[a].v);for(let si=true;si;){si=false;for(const t of ts){if(!(m[t]>0))continue;b[t]=(b[t]||0)+1;if(navi(b)<=s){m[t]--;o[t]=(o[t]||0)+1;si=true}else b[t]--}}return o}
const testo=(serve,ha)=>`Servono ${serve} trasporti, disponibili ${ha}`.replace('Servono 1 trasporti','Serve 1 trasporto').replace('Servono 0','Serve 1');
// applica un ordine alla copia S. Restituisce l'errore, se non ci sono abbastanza navi
export function applica(g,n,S,o){const a=o.from,b=o.to,fS=R[a].sea,tS=R[b].sea;
  if(o.k==='T'){const A=di(S,a);if(A.s-o.u.tra<navi(A.u))return'Queste navi hanno truppe a bordo: muovi le truppe e verranno anche loro';A.s-=o.u.tra;di(S,b).s+=o.u.tra;return null}
  if(o.k!=='L'||!(fS||tS))return null;
  if(!tS){const A=di(S,a);A.u=unisci(A.u,o.u,-1);return null}
  if(fS){const A=di(S,a),k=navi(o.u),r=unisci(A.u,o.u,-1);if(A.s<k+navi(r))return testo(k+navi(r),A.s);A.u=r;A.s-=k;const B=di(S,b);B.s+=k;B.u=unisci(B.u,o.u);return null}
  const B=di(S,b),k=navi(unisci(B.u,o.u)),h=posto(g,n,S,b);if(h<k)return testo(k-navi(B.u),Math.max(0,h-navi(B.u)));
  for(const j of vicine(g,n,S,b)){const q=Math.min(libere(S,j),k-B.s);if(q<1)continue;S[j].s-=q;B.s+=q}B.u=unisci(B.u,o.u);return null}
// stato previsto dopo gli ordini già dati
export function previsto(g,n,ord=g.nat[n].orders){const S=stiva(g,n);for(const o of ord)applica(g,n,S,o);return S}
export const errore=(g,n,o)=>applica(g,n,previsto(g,n),o);
// destinazioni da proporre a chi gioca: solo quelle per cui ci sono navi abbastanza
export function mete(g,n,from,k,u){const h=E.dests(g,n,from,k,u);if(k==='L'||k==='T')for(const i in h)if((R[i].sea||R[from].sea)&&errore(g,n,{from,to:i,u,k}))delete h[i];return h}
// quante di queste unità si possono davvero imbarcare in z
export function stanno(g,n,z,u,S=previsto(g,n)){return entra(u,S[z]?.u||{},posto(g,n,S,z))}
// al momento di muovere: chiama le navi e carica chi ci sta. Il resto resta a terra
export function carica(g,n,z,u){const S=stiva(g,n),ok=stanno(g,n,z,u,S);if(!E.cnt(ok))return ok;const c=S[z]?.u||{};let k=navi(unisci(c,ok))-(S[z]?.s||0);
  for(const j of vicine(g,n,S,z)){const q=Math.min(libere(S,j),k);if(q<1)continue;E.add(g,j,n,'tra',-q);E.add(g,z,n,'tra',q);k-=q}return ok}
// navi vuote che un ordine può spostare
export const vuote=(g,n,i)=>{const S=previsto(g,n);return S[i]?libere(S,i):0};
// ---------- navi di partenza ----------
const INIZIO={'1942':{USA:6,UK:5,JAP:5,GER:1,ITA:1,USSR:1},'1943':{USA:11,UK:8,JAP:4,GER:1,ITA:1,USSR:1},'1939':{USA:6,UK:5,JAP:5,GER:2,ITA:2,USSR:1},'1946':{USA:9,UK:6,USSR:1},pac:{USA:10,UK:4,JAP:3},'1914':{WUK:4,WFR:2,WGE:1,WIT:1,WOT:1,WRU:1},viet:{VNA:2},corea:{KRA:6,KRB:2},fredda:{CUS:5,CUK:3,CFR:2,CSU:3,CCN:1},normandia:{OUK:3,OUS:3},falkland:{FBR:4,FAR:2},caporetto:{PAU:1,PTE:1},sicilia:{IUS:3,IUK:3}};
// correzioni secondo i dadi in uso, misurate IA contro IA
const RITOCCHI={'1942':{d6:{USA:4,UK:4,JAP:8,GER:2,ITA:2}},'1943':{dcol:{USA:13,UK:10,JAP:1,GER:0,ITA:0}},'1914':{d6:{WUK:2,WFR:1,WOT:2}}};
// mette in mare le navi: prima quelle che servono a chi è già imbarcato, poi le altre davanti ai porti con una fabbrica
export function salpa(g){if(g.nv)return;g.nv=1;const I={...INIZIO[g.cfg.scen],...RITOCCHI[g.cfg.scen]?.[g.cfg.combat]};
  for(const n of g.order){for(const i of IDS)if(R[i].sea&&g.reg[i].u[n]){const k=navi(g.reg[i].u[n]);if(k)E.add(g,i,n,'tra',k)}
    if(!marina(g,n)||!g.nat[n].alive)continue;const F=IDS.filter(i=>g.reg[i].own===n&&E.ind(g,i)&&E.ports(g,i).length).sort((a,b)=>!!R[b].cap-!!R[a].cap||R[b].sv-R[a].sv),z=F.map(i=>E.bestSea(g,n,i)).filter(Boolean);if(!z.length)continue;
    for(let k=I[n]||0,j=0;k--;j++)E.add(g,z[j%z.length],n,'tra',1)}}
