// Lingue. Il gioco ragiona e salva in italiano; qui si traduce solo ciò che appare a schermo.
// Così diario, messaggi e partite in locale restano comuni e ogni dispositivo può usare la propria lingua.
import {R,NAT,U,na,rg,uq,uni,PARTI,MAP,MAPPE,TH,onMap} from './data.js';import {insieme,quando,caricate,TUTTE} from './carica.js';import {PACCHI} from './pacchi.js';import {ERE} from './ere.js';import {VESTI} from './teatri.js';
// luoghi delle mappe già caricate, sempre nello stesso ordine
const luoghi=()=>['ww',...TUTTE].filter(k=>MAPPE[k]).flatMap(k=>Object.keys(MAPPE[k].reg));
const ORDER=Object.keys(NAT).filter(n=>n!=='NEU');
export const LANGS={it:'Italiano',en:'English',es:'Español'};
const KEY='settefronti.lingua';
const load=()=>{try{return localStorage.getItem(KEY)}catch{return null}};
export const guess=()=>{const s=load();if(LANGS[s])return s;for(const l of globalThis.navigator?.languages||[]){const k=String(l).slice(0,2).toLowerCase();if(LANGS[k])return k}return'en'};
let PL=new Set(),Alt=()=>[],lang='it',X=null,mem=new Map(),raw=new WeakMap(),P=[],low={},ent={},un={};
// nomi delle unità nel teatro mondiale, presi al caricamento
const BU=Object.fromEntries(Object.keys(U).map(t=>[t,[uq(t,1).slice(2),uq(t,2).slice(2),U[t].n]]));
export const cur=()=>lang;
// Lessico d'epoca: dove non esistono petrolio e ferrovie il testo già tradotto cambia parola («petrolio» → «denaro»). Vale solo a schermo.
let lex=null,lexk='';const LX=s=>lex?s.replace(lex.re,w=>{const l=w.toLowerCase(),t=lex.m[l];return t?w===l?t:w===w.toUpperCase()&&w.length>1?t.toUpperCase():t[0].toUpperCase()+t.slice(1):w}):s;
let attesa=0;export function setLessico(k,D){if((k||'')===lexk)return;lexk=k||'';lexD=D||null;rilex();if(globalThis.document&&ob&&!attesa){attesa=1;setTimeout(()=>{attesa=0;walk(document.body);ob.takeRecords()})}}
let lexD=null;const rilex=()=>{const m=lexD?.[lang];lex=m?{m,re:new RegExp('(?<![\\p{L}])('+Object.keys(m).sort((a,b)=>b.length-a.length).join('|')+')(?![\\p{L}])','giu')}:null;
  // l'osservatore serve anche in italiano quando c'è un lessico
  if(lex&&globalThis.document)watch()};
const chiave=()=>lang+lexk;
const PREP=['','di','a','da','in','su','con','per'],SI=PARTI;
const Up=s=>s.replace(/^[^\p{L}\d]*\p{L}/u,c=>c.toUpperCase()),Lo=s=>/^\p{Lu}{2}|^\p{Lu}-/u.test(s)?s:s[0].toLowerCase()+s.slice(1),esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
// etichetta accanto a un numero qualsiasi: «Cavalleria», non «squadroni di cavalleria»
const arma=s=>/^escuadr(ón|ones) de jinetes$/i.test(s)?'caballería':/^infanterías$/i.test(s)?'infantería':s.match(/^(.*(?:cavalry|infantry|artillery)) \w+$/i)?.[1]||s.match(/^\S+ de ((?:caballería|infantería|artillería).*)$/i)?.[1]||s;
// due guerre possono dare lo stesso nome italiano a unità diverse («nave corazzata»): valgono le traduzioni della guerra aperta
function abiti(k){for(const t in VESTI[k]){const v=VESTI[k][t],q=X.veste[k]?.[t];if(!q)continue;un[v[1]]=un[v[2]]=q;low[v[0].toLowerCase()]=Up(arma(q[1]));low[v[0].toLowerCase()+'\u200b']=Up(arma(q[0]));if(v[1].toLowerCase()!==v[0].toLowerCase())low[v[1].toLowerCase()]=Up(q[0])}mem.clear()}
const fatti=new Map(); // regole di traduzione già preparate, per non rifarle a ogni guerra che si apre
function build(D){const IDS=luoghi();if(D.lg!==X?.lg)fatti.clear();X=D;mem=new Map();ent={};un={};low={};P=[];
  // popoli al plurale dei pacchi («gli Elfi conquistano»): nelle traduzioni [captures|capture] sceglie la seconda forma quando il soggetto {0} è uno di loro
  PL=new Set(ORDER.filter(n=>Object.values(PACCHI).some(p=>p.naz[n])&&/^(i|gli|le)$/.test(NAT[n].a)&&/^(the (?!United )|los |las )/.test(D.nat[n])).map(n=>na(n).toLowerCase()));
  const put=(it,to,p)=>{if(!(it in ent))ent[it]=[to,p]};
  for(const i of IDS){put(R[i].n,D.reg[i],'bare');if(R[i].vc)put(R[i].vc,D.vc[i]||D.vc[R[i].vc]||D.reg[i],'bare')}for(const n of ORDER)put(NAT[n].n,D.nat[n],'bare');for(const s in SI)put(s,D.side[s],'bare');put('Neutrale',D.neutral,'bare');
  for(const p of PREP){for(const n of[...ORDER,'NEU'])put(na(n,p),n==='NEU'?D.neutrals:D.nat[n],p);for(const i of IDS)put(rg(i,p),D.reg[i],p);for(const s in SI)put(uni(SI[s],p,s),D.side[s],p)}
  for(const k in VESTI)for(const t in VESTI[k]){const v=VESTI[k][t],q=D.veste[k]?.[t];if(!q)continue;un[v[1]]=un[v[2]]=q;low[v[0].toLowerCase()]=Up(arma(q[1]));low[v[1].toLowerCase()]??=Up(q[0])}
  for(const t in BU){un[BU[t][0]]=un[BU[t][1]]=D.unit[t];low[BU[t][2].toLowerCase()]=Up(D.unit[t][1]);low[BU[t][2].toLowerCase()+'\u200b']=Up(D.unit[t][0]);low[BU[t][0].toLowerCase()]??=Up(D.unit[t][0])}
  for(const k in D.s){if(/[{[]/.test(k)){if(fatti.has(k)){P.push(fatti.get(k));continue}const id=[];const re=esc(k).replace(/\\\[(.+?)\\\]/g,(_,x)=>'(?:'+x.replace(/\\\|/g,'|')+')').replace(/\\\{(\d)(#|@|\\\*)?\\\}/g,(_,j,f)=>{id.push([+j,f?.at(-1)]);return f==='#'?'([+−-]?\\d+(?:[.,]\\d+)?)':f==='@'?'((?:(?:da|ne|a|su|de)(?:l|i|gli|lla|lle|llo) |(?:da|ne|a|su|de)ll’|(?:da|in|a|di|su) ).+?)':'(.+?)'});const Rx=x=>new RegExp('^'+x+'$','siu');const q={re:Rx(re),alt:id.some(x=>x[1]==='@')&&re.includes('(.+?)')?re:0,id,to:D.s[k],w:k.replace(/\{.*?\}|\|.*?\]/g,'').length};fatti.set(k,q);P.push(q)}else low[k.toLowerCase()]=D.s[k]}
  const PQ='((?:(?:da|ne|a|su|de)(?:l|i|gli|lla|lle|llo) |(?:da|ne|a|su|de)ll’|(?:da|in|a|di|su) ).+?)',FAM=['da','ne','de','a','su'].map(x=>`((?:${x}(?:l|i|gli|lla|lle|llo) |${x}ll’|${x==='ne'?'in':x==='de'?'di':x} ).+?)`);
  // i nomi possono contenere preposizioni («caccia a reazione», «Altopiano dei Bolovens»): se la prima divisione non torna si provano le altre
  Alt=q=>q.alt?q.res||(q.res=[q.alt.replaceAll('(.+?)','(.+)'),...FAM.flatMap(f=>[q.alt.replaceAll(PQ,f),q.alt.replaceAll(PQ,f).replaceAll('(.+?)','(.+)')]),...(q.alt.split(PQ).length>2?FAM.map(f=>q.alt.replace(PQ,()=>f).replaceAll(PQ,()=>FAM[0])):[])].map(x=>new RegExp('^'+x+'$','su'))):[];
  P.sort((a,b)=>b.w-a.w);abiti(MAP.th)}
const give=(e,p)=>X.form(e,p);
const letters=/\p{L}/u;let depth=0;
// restituisce [testo, pezzi non tradotti]
function tr(s,f){if(!letters.test(s))return[s,0];const k=f+'|'+s;let r=mem.get(k);if(!r){if(depth>14)return[s,1];depth++;r=find(s,f);depth--;if(mem.size>6000)mem.clear();if(!depth||!r[1])mem.set(k,r)}return r}
function find(s,f){
  if(s in X.s)return[X.s[s],0];const e=ent[s]||ent[Lo(s)];if(e){const p=f||e[1],o=give(e[0],p);return[/^\p{Lu}/u.test(s)&&!ent[s]?Up(o):o,0]}
  const l=low[s.toLowerCase()];if(l!==undefined)return[/^\p{Ll}/u.test(s)?Lo(l):Up(l),0];
  const parts=s.split(/, | e /);if(parts.every(x=>{const m=x.match(/^[+−-]?(\d+)[ \u00a0](.+)$/);return m&&un[m[2]]})){const o=parts.map(x=>{const m=x.match(/^([+−-]?)(\d+)([ \u00a0])(.+)$/);return m[1]+m[2]+m[3]+un[m[4]][+m[2]===1?0:1]});return[o.length>1?o.slice(0,-1).join(', ')+X.and+o.at(-1):o[0],0]}
  let best=null;for(const q of P){if(!q.re.test(s))continue;for(const re of[q.re,...Alt(q)]){const m=s.match(re);if(!m)continue;const v={};let miss=0;q.id.forEach(([j,h],k)=>{v[j]=[m[k+1],h]});const o=q.to.replace(/\{(\d)(?::(\w+))?\}/g,(_,j,g)=>{const [x,h]=v[j];if(h==='#')return x;if(h==='*')return X.s[x]||x;const t=tr(x,g||'');miss+=t[1];return t[0]}).replace(/\[([^|\]]*)\|([^\]]*)\]/g,(_,a,b)=>PL.has(String(v[0]?.[0]).toLowerCase())?b:a);const y=[/^\p{Lu}/u.test(s)?Up(o):o,miss];if(!miss)return y;if(!best||miss<best[1])best=y}}
  for(let i=s.lastIndexOf(' ');i>0;i=s.lastIndexOf(' ',i-1)){const q=ent[s.slice(i+1)];if(!q||q[1]==='bare')continue;const l=tr(s.slice(0,i),'');if(!l[1])return[l[0]+' '+give(q[0],q[1]),0]}
  const p1=s.match(/^([^.:]{3,40}\.) (?=[\p{Lu}«\d])(.+)$/su);if(p1){const a=tr(p1[1],''),b=tr(p1[2],'');if(!a[1]&&!b[1])return[a[0]+' '+b[0],0]}
  const m=s.match(/^([^:]{3,32}): (.+)$/su);if(m&&(ent[m[1]]||X.s[m[1]])){const a=tr(m[1],''),b=tr(m[2],'');if(!b[1])return[a[0]+': '+b[0],0];best=best||[a[0]+': '+b[0],b[1]]}
  const c=s.match(/^([^\p{L}\d+−]*)(.*?)([^\p{L}\d]*)$/su);if(c&&(c[1]||c[3])&&c[2])for(const [a,x,b] of[['',s.slice(0,-1),s.at(-1)],[c[1],c[2]+c[3],''],['',c[1]+c[2],c[3]],[c[1],c[2],c[3]]]){if(x===s||a+x+b!==s||b&&/[\p{L}\d]/u.test(b))continue;const t=tr(x,f);if(!t[1])return[a+t[0]+b,0];if(!best||t[1]<best[1])best=[a+t[0]+b,t[1]]}
  // un nome può contenere « e » («Rada di Utah e Omaha»): si prova una divisione alla volta
  if(s.split(' e ').length>2)for(let i=s.indexOf(' e ');i>0;i=s.indexOf(' e ',i+1)){const a=tr(s.slice(0,i),''),b=a[1]?a:tr(s.slice(i+3),'');if(!a[1]&&!b[1])return[a[0]+X.and+b[0],0]}
  for(const d of[/(?<=[.!?…]) (?=[\p{Lu}«\d])/u,/( · )/,/(; )/,/(, )/,/( e )/]){const a=s.split(d);if(a.length<2)continue;const o=a.map(x=>/^( · |; |, )$/.test(x)?[x,0]:x===' e '?[X.and,0]:tr(x,'')),n=o.reduce((q,x)=>q+x[1],0),j=o.map(x=>x[0]).join(d.source[0]==='('&&d.source[1]!=='?'?'':' ');if(!n)return[j,0];if(!best||n<best[1])best=[j,n]}
  if(!best)globalThis.SFmiss?.(s);return best||[s,1]}
export function T(s){if(typeof s!=='string'||!letters.test(s))return s;return LX(T0(s))}
function T0(s){if(lang==='it')return s;const m=s.match(/^(\s*)(.*?)(\s*)$/su),nb=/(\d)\u00a0/.test(m[2]),r=[...tr(m[2].replace(/\u00a0/g,' '),'')];if(nb)r[0]=r[0].replace(/(\d) (?=\p{L})/gu,'$1\u00a0');if(r[1])globalThis.SFmiss?.(m[2],1);return m[1]+r[0]+m[3]}
// ---------- pagina ----------
const ATT=['aria-label','placeholder','title'],keep=e=>!e||e.closest?.('[translate=no],script,style');
function node(t){const v=t.nodeValue,o=raw.get(t);if(o&&o[1]===v&&o[2]===chiave())return;const it=o&&o[1]===v?o[0]:v;if(!letters.test(it)||keep(t.parentElement))return;const w=T(it);raw.set(t,[it,w,chiave()]);if(w!==v)t.nodeValue=w}
function attr(e,a){const v=e.getAttribute(a);if(!v)return;const m=raw.get(e)||{},o=m[a];if(o&&o[1]===v&&o[2]===chiave())return;const it=o&&o[1]===v?o[0]:v;if(keep(e))return;const w=T(it);m[a]=[it,w,chiave()];raw.set(e,m);if(w!==v)e.setAttribute(a,w)}
function walk(e){if(e.nodeType===3)return node(e);if(e.nodeType!==1||keep(e))return;const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let t;t=w.nextNode();)node(t);for(const a of ATT){if(e.hasAttribute(a))attr(e,a);for(const x of e.querySelectorAll(`[${a}]`))attr(x,a)}}
let ob=null;
function watch(){if(ob)return;ob=new MutationObserver(L=>{if(lang==='it'&&!lex)return;for(const m of L){if(m.type==='childList')for(const n of m.addedNodes)n.isConnected&&walk(n);else if(m.type==='characterData')node(m.target);else attr(m.target,m.attributeName)}ob.takeRecords()});ob.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATT})}
const subs=[];export const onLang=f=>subs.push(f);
// i testi di ogni guerra a pacchetto stanno in un file loro, che arriva insieme alla guerra
const testi={};let comuni=null,chiesta=0;
const testo=async(l,k)=>{if(PACCHI[k])testi[l+k]??=(await import(`./lang/${l}-${k}.js`)).default};
const unisci=(D,l)=>{const o={...D,lg:l};for(const k of TUTTE){const q=caricate().includes(k)&&testi[l+k];if(q)for(const x of['s','reg','vc','veste'])o[x]={...o[x],...q[x]}}return o};
insieme(k=>lang==='it'?null:testo(lang,k));
quando(k=>{if(lang==='it'||!PACCHI[k])return;const l=lang,f=()=>{if(lang===l&&comuni)build(unisci(comuni,l))};if(testi[l+k])f();else testo(l,k).then(()=>{f();if(globalThis.document)walk(document.body)},()=>{})});
export async function setLang(l,save=true){if(!LANGS[l])return;const io=++chiesta;if(l!=='it'){const D=(await import(`./lang/${l}.js`)).default;for(let m;(m=caricate().filter(k=>PACCHI[k]&&!testi[l+k])).length;)await Promise.all(m.map(k=>testo(l,k)));if(io!==chiesta)return;comuni=D;build(unisci(D,l))}lang=l;rilex();if(save)try{localStorage.setItem(KEY,l)}catch{}if(globalThis.document){document.documentElement.lang=l;watch();walk(document.body);ob.takeRecords()}for(const f of subs)f(l)}
if(globalThis.addEventListener)addEventListener('storage',e=>{if(e.key===KEY&&LANGS[e.newValue]&&e.newValue!==lang)setLang(e.newValue,false)});
onMap(()=>{if(X)abiti(MAP.th);const e=TH().era,q=PACCHI[MAP.th];setLessico(q?.lessico?MAP.th:e,q?.lessico||ERE[e]?.lessico)});
