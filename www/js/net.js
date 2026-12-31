// Collegamenti in locale, senza server. Un dispositivo ospita la partita; gli altri ricevono solo la vista che spetta loro.
import {pack,unpack} from './codici.js';export {pack,unpack};
import {viewFor} from './view.js';
const PRO=2;
// Niente markup dalle altre macchine: i testi ricevuti finiscono nell'interfaccia
const txt=s=>s.replace(/[<>"&]/g,c=>({'<':'‹','>':'›','"':'”','&':'+'}[c]));
export const enc=m=>JSON.stringify(m);
export const dec=s=>{if(typeof s!=='string'||s.length>2e6)return null;try{const cl=v=>typeof v==='string'?txt(v):Array.isArray(v)?v.map(cl):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).filter(([k])=>k!=='__proto__').map(([k,x])=>[txt(k),cl(x)])):v;const m=cl(JSON.parse(s));return m&&typeof m==='object'?m:null}catch{return null}};
const uid=()=>[...crypto.getRandomValues(new Uint8Array(9))].map(b=>b.toString(36).padStart(2,'0')).join('');
export class Link{constructor(raw,kind){this.raw=raw;this.kind=kind;this.open=true;this.q=[];this.last=Date.now()}
  send(m){if(this.open)try{this.raw(enc(m))}catch{this.drop()}}
  take(s){const m=dec(s);if(!m)return;this.last=Date.now();if(m.t==='pi'){this.send({t:'po'});if(this.sa&&Array.isArray(m.q)&&!m.q.every(this.sa))this.send({t:'rif'});return}if(m.t==='po')return;this.on?this.on(m):this.q.push(m)}
  listen(f){this.on=f;for(const m of this.q.splice(0))f(m)}
  drop(){if(!this.open)return;this.open=false;this.end?.();this.gone?.()}}
// ---------- chi ospita ----------
export class Hub{constructor(){this.peers=[];this.seat={};this.pend=new Map();this.sub=new Set();this.k=0;this.last=null;this.change=()=>{};this.want=()=>{};this.g=()=>null}
  attach(l){l.gone=()=>{const p=this.peers.find(p=>p.l===l);if(p){p.l=null;if(p.tv||!Object.values(this.seat).includes(p.pid))this.peers.splice(this.peers.indexOf(p),1)}this.change()};l.listen(m=>this.recv(l,m));return l}
  recv(l,m){const p=this.peers.find(p=>p.l===l);
    if(m.t==='hello'){if(m.v!==PRO){l.send({t:'no',why:'Versioni diverse del gioco: aggiornatelo su tutti i dispositivi.'});return}if(p)return;const pid=String(m.pid||'').slice(0,40);let q=pid&&this.peers.find(x=>x.pid===pid&&!x.tv===!m.tv);
      if(q){const o=q.l;q.l=l;if(o){o.gone=null;o.drop()}}else{q={pid,name:'',tv:!!m.tv,l,id:++this.k};this.peers.push(q)}q.name=String(m.name||'').trim().slice(0,16)||(q.tv?'Tabellone':'Giocatore '+q.id);
      const g=this.g();for(const n of this.nats(q))if(this.sub.delete(n)&&g)g.nat[n].ai=false;
      this.welcome(q);this.change();return}
    if(!p)return;
    // al telefono manca una domanda, oppure la sua risposta non è mai arrivata: gli si rimanda tutto
    if(m.t==='rif'){this.welcome(p);return}if(m.t==='ans'){const a=this.pend.get(m.id);if(a&&a.pid===p.pid){this.pend.delete(m.id);a.res(m.r===undefined?null:m.r)}}else if(m.t==='want')this.want(p,m.n);else if(m.t==='say')this.said?.(p,m.m);else if(m.t==='nome')this.named?.(p,m.o);else if(m.t==='rea')this.rea?.(p,m);else if(m.t==='pro')this.bet?.(p,m)}
  welcome(p){const g=this.g(),l=p.l;if(!l)return;l.send({t:'you',id:p.id,ns:this.nats(p)});if(g){l.send({t:'st',g:viewFor(g,this.nats(p)),ns:this.nats(p)});if(this.busy)l.send(this.ora());let q=0;for(const a of this.pend.values())if(a.pid===p.pid){q=1;this.pass(l,a)}if(this.lbt&&!q)l.send(this.lbt);if(this.fin)l.send(this.fin);if(!p.tv)this.hist?.(p)}else if(this.last)l.send(this.last)}
  nats(p){return p.tv?[]:Object.keys(this.seat).filter(n=>this.seat[n]===p.pid)}
  of(n){return this.peers.find(p=>!p.tv&&p.pid===this.seat[n])}
  on(n){return!!this.of(n)?.l}
  // domanda a chi comanda n; la risposta arriva anche dopo una riconnessione, null se la nazione passa all'IA
  // sec: tempo per decidere, mostrato a chi risponde; ms: attesa massima di chi ospita
  ask(n,kind,d={},ms=0,sec=0){return new Promise(ok=>{let k;const res=r=>{clearTimeout(k);ok(r)};const id=uid(),pid=this.seat[n],m={t:'ask',id,n,kind,...JSON.parse(JSON.stringify(d)),g:viewFor(this.g(),Object.keys(this.seat).filter(k=>this.seat[k]===pid))};if(d.seed)m.g.seed=d.seed;const a={id,n,pid,m,res,...(sec?{fin:Date.now()+sec*1000}:{})};this.pend.set(id,a);if(ms)k=setTimeout(()=>{if(this.pend.delete(id)){this.of(n)?.l?.send({t:'cancel',id,q:1});ok(null)}},ms);const l=this.of(n)?.l;if(l)this.pass(l,a)})}
  pass(l,a){l.send(a.fin?{...a.m,ms:Math.max(3000,a.fin-Date.now())}:a.m)}
  toAI(n){const g=this.g();g.nat[n].ai=true;this.sub.add(n);for(const a of[...this.pend.values()])if(a.n===n){this.pend.delete(a.id);this.of(n)?.l?.send({t:'cancel',id:a.id});a.res(null)}this.change()}
  // passa una nazione lontana a un altro giocatore collegato, domanda in sospeso compresa
  give(n,pid){const g=this.g(),o=this.of(n);this.seat[n]=pid;if(this.sub.delete(n))g.nat[n].ai=false;const p=this.of(n);for(const a of this.pend.values())if(a.n===n){o?.l?.send({t:'cancel',id:a.id});a.pid=pid;const sd=a.m.g.seed;a.m.g=viewFor(g,this.nats(p));a.m.g.seed=sd}if(o?.l)this.welcome(o);if(p?.l)this.welcome(p);this.change()}
  close(){for(const p of[...this.peers])if(!p.tv)this.kick(p.id);this.seat={};this.pend.clear();this.sub.clear();this.pulisci()}
  // dimentica la partita ma tiene i collegamenti: serve per la rivincita
  pulisci(){this.last=this.busy=this.lbt=this.fin=null;this.fino=0}
  azzera(){for(const p of[...this.peers])if(!p.l)this.peers.splice(this.peers.indexOf(p),1);this.seat={};this.pend.clear();this.sub.clear();this.pulisci()}
  // chi non risponde da un po' ha probabilmente lo schermo spento
  batti(){let k=0;for(const p of[...this.peers]){if(!p.l||p.l.kind==='tv')continue;p.l.send({t:'pi',q:[...this.pend.values()].filter(a=>a.pid===p.pid).map(a=>a.id)});const w=!!p.l&&Date.now()-p.l.last>16000;if(w!==!!p.muto){p.muto=w;k=1}}if(k)this.change()}
  cast(m){if(m.t==='bt')this.lbt=m.end?null:m;if(m.t==='over')this.fin=m;for(const p of[...this.peers])p.l?.send(m)}
  sync(){const g=this.g();if(g)for(const p of[...this.peers])p.l?.send({t:'st',g:viewFor(g,this.nats(p)),ns:this.nats(p)})}
  wait(n){this.busy={t:'wait',n};this.cast(this.ora())}
  ora(){const ms=(this.fino||0)-Date.now();return ms>0&&this.busy.n.length?{...this.busy,ms}:this.busy}
  lobby(m){this.last={t:'lobby',...m};for(const p of[...this.peers])p.l?.send({...this.last,me:p.id})}
  kick(id){const p=this.peers.find(p=>p.id===id);if(!p)return;for(const n in this.seat)if(this.seat[n]===p.pid)delete this.seat[n];p.l?.send({t:'no',why:'Chi ospita ha chiuso il collegamento.'});const l=p.l;this.peers.splice(this.peers.indexOf(p),1);if(l){l.gone=null;setTimeout(()=>l.drop(),200)}this.change()}
}
export const hello=(l,{pid,name,tv})=>l.send({t:'hello',v:PRO,pid,name,tv:tv?1:0});
export {uid};
// ---------- stesso dispositivo: finestre dello stesso browser ----------
const CH='settefronti';
export function windowHost(hub){if(typeof BroadcastChannel==='undefined')return()=>{};const c=new BroadcastChannel(CH),L=new Map();c.onmessage=e=>{const{from,to,s,bye,ping}=e.data||{};if(ping){c.postMessage({up:1});return}if(to!=='host'||!from)return;let l=L.get(from);if(bye){L.delete(from);l?.drop();return}if(!l||!l.open){l=new Link(s=>c.postMessage({to:from,s}),'win');L.set(from,l);hub.attach(l)}l.take(s)};c.postMessage({up:1});return()=>c.close()}
export function windowJoin(){const c=new BroadcastChannel(CH),id=uid(),l=new Link(s=>c.postMessage({to:'host',from:id,s}),'win');c.onmessage=e=>{if(e.data?.to===id)l.take(e.data.s);else if(e.data?.up)l.up?.()};addEventListener('pagehide',()=>c.postMessage({to:'host',from:id,bye:1}));l.ping=()=>c.postMessage({ping:1});return l}
// ---------- browser diversi sulla stessa rete: WebRTC con scambio di codici, nessun server STUN o TURN ----------
const KO='Collegamento non riuscito. Riprovate con questo codice nuovo.';
// dentro la cornice di un altro sito il collegamento diretto e la fotocamera sono bloccati anche quando il browser li conosce
const rtcOk=()=>typeof RTCPeerConnection!=='undefined'&&window.parent===window;export {rtcOk};
const gather=pc=>new Promise(r=>{if(pc.iceGatheringState==='complete')return r();const t=setTimeout(r,2500);pc.addEventListener('icegatheringstatechange',()=>{if(pc.iceGatheringState==='complete'){clearTimeout(t);r()}})});
// i messaggi lunghi viaggiano a pezzi: alcuni browser limitano la dimensione
const SZ=15000;function wire(pc,ch){const l=new Link(s=>{const n=Math.ceil(s.length/SZ);for(let k=0;k<n;k++)ch.send((k===n-1?'1':'0')+s.slice(k*SZ,(k+1)*SZ))},'rtc');let buf='';ch.onmessage=e=>{if(typeof e.data!=='string')return;buf+=e.data.slice(1);if(e.data[0]==='1'){const s=buf;buf='';l.take(s)}else if(buf.length>2e6)buf=''};ch.onclose=()=>l.drop();pc.onconnectionstatechange=()=>{if(['failed','closed'].includes(pc.connectionState))l.drop()};l.end=()=>pc.close();return l}
export async function rtcInvite(){const pc=new RTCPeerConnection({iceServers:[]}),ch=pc.createDataChannel('sf');let no;const ready=new Promise((res,rej)=>{no=rej;ch.onopen=()=>res(wire(pc,ch));pc.addEventListener('connectionstatechange',()=>pc.connectionState==='failed'&&rej(Error(KO)))});ready.catch(()=>{});
  await pc.setLocalDescription(await pc.createOffer());await gather(pc);return{code:pack(pc.localDescription.sdp,'o'),ready,accept:async a=>{await pc.setRemoteDescription({type:'answer',sdp:unpack(a,'a')});setTimeout(()=>no(Error(KO)),25000)},close:()=>pc.close()}}
// Chi entra inizia subito a cercare chi ospita, che però risponde solo dopo aver ricevuto il secondo codice: può volerci qualche minuto.
// Firefox dopo pochi secondi si arrende per sempre. Finché aspetta gli si ripropone l'indirizzo di chi ospita, più uno di riempimento
// (192.0.2.x, riservato agli esempi: non porta da nessuna parte) che tiene aperta la ricerca. Prova: test/misto.mjs
const insisti=(pc,sdp)=>{const C=sdp.match(/candidate:.*/g).map(x=>x.trim());let k=0;const M=c=>pc.addIceCandidate({candidate:c,sdpMid:'0',sdpMLineIndex:0}).catch(()=>{});
  const giro=()=>{if(!['new','checking'].includes(pc.iceConnectionState))return clearInterval(t);k++;for(const c of C)M(c.replace(/:\d+ 1 udp \d+/,`:${100+k} 1 udp ${2113937151-1000*k}`));M(`candidate:${9000+k} 1 udp ${1000000-k} 192.0.2.${1+k%250} ${9+(k/250|0)} typ host`)};const t=setInterval(giro,2500);giro()};
const FF=()=>/Firefox\//.test(navigator.userAgent);
export async function rtcAnswer(code){const sdp=unpack(code,'o'),pc=new RTCPeerConnection({iceServers:[]});const ready=new Promise(res=>{pc.ondatachannel=e=>{const ch=e.channel,l=wire(pc,ch);if(ch.readyState==='open')res(l);else ch.onopen=()=>res(l)}});
  await pc.setRemoteDescription({type:'offer',sdp});await pc.setLocalDescription(await pc.createAnswer());if(FF())insisti(pc,sdp);await gather(pc);return{code:pack(pc.localDescription.sdp,'a'),ready,close:()=>pc.close()}}
// ---------- iPhone e iPad: dispositivi vicini e TV (plugin nativo Vicini.swift) ----------
const cap=()=>{const c=globalThis.Capacitor;return c?.isNativePlatform?.()&&c.nativePromise?c:null};
export const native=()=>!!cap();
const nat=(f,o={})=>cap().nativePromise('Vicini',f,o),ear=(e,f)=>cap().addListener('Vicini',e,f);
let L=null;const links=()=>{if(L)return L;L=new Map();ear('msg',({id,m})=>L.get(id)?.take(m));ear('close',({id})=>{const l=L.get(id);L.delete(id);l?.drop()});return L};
const mk=id=>{const o=links().get(id);if(o){o.end=null;o.drop()}const l=new Link(s=>nat('send',{id,m:s}).catch(()=>l.drop()),'near');l.end=()=>nat('leave',{id}).catch(()=>{});links().set(id,l);return l};
export function nearHost(hub,name){links();const h=ear('open',({id})=>hub.attach(mk(id)));const ok=nat('host',{name});return{ok,stop(){h.remove();nat('stop',{}).catch(()=>{})}}}
export function nearFind(name,found){const M=new Map(),l=links(),up=()=>found([...M].map(([id,name])=>({id,name})));const H=[ear('found',({id,name})=>{M.set(id,txt(String(name)).slice(0,24));up()}),ear('lost',({id})=>{M.delete(id);up()})];const ok=nat('browse',{name});
  return{ok,stop(){H.forEach(h=>h.remove())},join:id=>new Promise((res,rej)=>{const t=setTimeout(()=>{o.remove();rej(Error('Nessuna risposta. Riprova con i dispositivi vicini.'))},20000);const o=ear('open',e=>{if(e.id===id){clearTimeout(t);o.remove();res(mk(id))}});nat('join',{id}).catch(rej)})}}
// schermo esterno: compare da solo quando si duplica lo schermo su una TV
export function nativeTV(hub){if(!cap())return;let l=null;ear('tv',({on})=>{if(on){l?.drop();l=new Link(s=>nat('tv',{m:s}),'tv');hub.attach(l);l.take(enc({t:'hello',v:PRO,pid:'tv',name:'TV',tv:1}))}else{l?.drop();l=null}});nat('tvState').catch(()=>{})}
