// Regia dell'audio: musica che segue la partita e la guerra scelta, luoghi che si sentono, effetti da banchi di suoni, mixaggio.
// Musica, effetti e ambienti li costruisce tools/audio; qui si caricano quando servono, si dosano e si mettono nello spazio.
import {LEN,FX,FXE,AMB} from './cues.js';import {PACCHI} from './pacchi.js';import {ERE} from './ere.js';import {stile,cavallo,animale,volo as inVolo} from './epoca.js';
const LIM=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),Rn=Math.random;
let ac=null,on=true,V={m:.6,a:.6,s:.8},B=null,want=null,tens=0,ready={},cur=null,job=null,guest=false,th='ww',sosp=false,sordo=0;
const CONTA={};let epo=null; // epoca della guerra in corso: vuota per quelle moderne
export const state=()=>({on,guest,ctx:ac?.state||'',want,playing:cur?.k||null,brani:cur?.n||[],tens,ready:Object.keys(ready),amb:A.now,luoghi:Object.keys(A.L).filter(k=>A.L[k].v>0),banchi:Object.keys(BK),conta:{...CONTA},voci:voci.size,sosp,sordo:sordo>(ac?.currentTime||0),riduzione:B?.lim.reduction||0,film:filmato()});
export const setSound=v=>{on=v;if(B)B.out.gain.setTargetAtTime(on?1:0,ac.currentTime,.08);if(ac&&!on)setTimeout(()=>{if(!on)ac.suspend()},500);if(on&&ac&&!document.hidden)ac.resume();if(on&&want)go()};
export const setVol=v=>{V={...V,...v};if(!B)return;const t=ac.currentTime;B.m.gain.setTargetAtTime(guest?0:V.m**1.6*1.15,t,.1);B.a.gain.setTargetAtTime(guest?0:V.a**1.6*1.5,t,.1);B.s.gain.setTargetAtTime(V.s**1.6*1.4,t,.05);if(V.m&&want)go()};
// chi è ospite, o ha un tabellone che suona per tutti, tiene solo gli effetti
export const setGuest=v=>{if(v!==guest){guest=v;setVol({})}};
export const teatro=k=>{if(k==='no'||k==='st'||k==='al'||k==='si')k='ww';if(k==='cp')k='gg';if(k==='fa')k='gf';{const s=stile(k);epo=s;if(PACCHI[k]||s)k=PACCHI[k]?.musica||ERE[s?.era]?.musica||s?.musica||'ww'}if(k&&k!==th){th=k;if(want==='gioco'||want==='battaglia')go()}};
// ---------- catena: musica e luoghi passano da un filtro comune, tutto finisce in un limitatore ----------
const stanza=c=>{const n=c.sampleRate*1.1|0,b=c.createBuffer(2,n,c.sampleRate);for(let h=0;h<2;h++){const d=b.getChannelData(h);let y=0,e=0;for(let i=0;i<n;i++){const t=i/c.sampleRate,k=.55*Math.exp(-t*3.2)+.05;y+=k*((Rn()*2-1)-y);d[i]=y*Math.exp(-t*5.2)*Math.min(1,t/.012);e+=d[i]*d[i]}e=1/Math.sqrt(e);for(let i=0;i<n;i++)d[i]*=e}return b};
const monta=()=>{const c=ac,g=(v,to)=>{const x=c.createGain();x.gain.value=v;x.connect(to);return x};const lim=c.createDynamicsCompressor();lim.threshold.value=-9;lim.knee.value=6;lim.ratio.value=14;lim.attack.value=.002;lim.release.value=.16;const tetto=g(.82,c.destination);lim.connect(tetto);const out=g(1,lim),f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=19000;f.Q.value=.3;f.connect(out);const duck=g(1,f);B={out,lim,f,duck,m:g(0,duck),a:g(0,f),s:g(1,out)};
  // un filo di sala in stereo dà larghezza ai suoni in mono
  const v=c.createConvolver();v.normalize=false;v.buffer=stanza(c);v.connect(B.s);B.v=g(.32,v);setVol({})};
const ctx=()=>{if(!on)return null;try{if(!ac){try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch{}ac=new(window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'});monta();banco('fx')}if(ac.state!=='running'&&!document.hidden)ac.resume();return ac}catch{return null}};
// il browser concede l'audio solo dopo un tocco; a schermo spento o app in secondo piano tutto tace
if(globalThis.document){for(const e of['pointerup','keydown'])document.addEventListener(e,()=>{if(ctx()&&want&&!cur)go()},{passive:true});document.addEventListener('visibilitychange',()=>{if(!ac)return;if(document.hidden)ac.suspend();else if(on)ac.resume()})}
// i file si leggono a 32 kHz, come sono scritti, per occupare meno memoria
const leggi=async(k,hz=32000)=>{const r=await fetch(`audio/${k}.mp3`);if(!r.ok)throw Error('audio '+k);const a=await r.arrayBuffer(),O=window.OfflineAudioContext||window.webkitOfflineAudioContext;let c=ac;try{c=new O(2,1,hz)}catch{}return new Promise((ok,no)=>{const p=c.decodeAudioData(a,ok,no);p?.catch?.(no)})};
// abbassa la musica quando qualcos'altro deve farsi sentire, poi la rialza piano
const abbassa=(v,s,giu=.06,su=.7)=>{if(!B)return;const t=ac.currentTime,g=B.duck.gain;if(abbassa.f>t+s&&abbassa.v<=v)return;abbassa.f=t+s;abbassa.v=v;g.cancelScheduledValues(t);g.setTargetAtTime(v,t,giu);g.setTargetAtTime(1,t+s,su)};
const filtro=(f,T=.35)=>{if(!B)return;const t=ac.currentTime,p=B.f.frequency;p.cancelScheduledValues(t);p.setTargetAtTime(f,t,T)};
// mentre si sceglie in segreto come combattere il mondo si allontana, come dietro una porta
export const sospeso=v=>{if(v===sosp)return;sosp=v;if(!B||ac.currentTime<sordo)return;filtro(v?850:19000,v?.5:.25)};
// ---------- musica ----------
const suff=()=>th==='ww'?'':'_'+th,NEED={menu:()=>['menu'],gioco:()=>['calma'+suff(),'tensione'+suff()],battaglia:()=>['battaglia'+suff()],vittoria:()=>['vittoria'],sconfitta:()=>['sconfitta']};
const TG=()=>LIM(tens**1.25);
export function music(k,t=0){want=k;tens=LIM(t);if(film){if(k==='menu')return;chiudiFilm()}if(!ac||!on)return;if(k==='gioco'||k==='battaglia'){banco('guerra');banco('squilli');for(const n of epo?.suoni||[])banco('suoni_'+n)}if(cur?.k!==k||cur.n[0]!==NEED[k]()[0]&&!cur.ripiego)go();else if(cur.t){const n=ac.currentTime;cur.t.gain.setTargetAtTime(TG(),n,2.2);cur.b.gain.setTargetAtTime(1-.35*TG(),n,2.2)}}
// senza rete la musica di una guerra mai aperta non c'è: si ripiega su quella comune
const brano=async n=>{if(ready[n])return n;try{ready[n]={b:await leggi(n),len:LEN[n]};return n}catch(e){const z=n.split('_')[0];if(z===n)throw e;await brano(z);return z}};
// un brano alla volta: prima quello che serve subito, poi quello probabile
async function go(){if(film||job||guest||!V.m||!on||!ac)return;job=1;try{for(let q=0;q<8;q++){const k=want,x=th;if(!k)break;const L=await Promise.all(NEED[k]().map(brano));if(k===want&&x===th){start(k,L);
      if(k==='gioco'){const z=await brano('battaglia'+suff());for(const n in ready)if(!L.includes(n)&&n!==z&&!cur?.n.includes(n))delete ready[n]}else if(k==='menu')for(const n in ready)if(n!=='menu'&&n!=='apertura')delete ready[n];
      if(want===k&&x===th)break}}}catch(e){console.warn('musica non disponibile',e)}job=null}
function start(k,L){if(film)return;if(cur?.k===k&&cur.n[0]===L[0])return;const t=ac.currentTime,old=cur,f=k==='battaglia'?.6:k==='gioco'&&old?.k==='battaglia'?2.6:1.8;if(old){old.g.gain.cancelScheduledValues(t);old.g.gain.setTargetAtTime(0,t,f/2.5);for(const s of old.s)s.stop(t+f*2.5)}
  const g=ac.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+f);g.connect(B.m);cur={k,g,s:[],n:L,t:null,b:null,ripiego:L[0]!==NEED[k]()[0]};L.forEach((n,j)=>{const s=ac.createBufferSource(),q=ac.createGain();s.buffer=ready[n].b;if(ready[n].len){s.loop=true;s.loopStart=.15;s.loopEnd=.15+ready[n].len}if(L.length>1){if(j){cur.t=q;q.gain.value=TG()}else{cur.b=q;q.gain.value=1-.35*TG()}}s.connect(q).connect(g);s.start(t+.05,ready[n].len?.15:0);cur.s.push(s)})}
// ---------- film d'apertura: un brano suo, poi il menu ----------
// prenota: la musica del menu aspetta e il brano si prepara; parti: suona dall'inizio, e verso la fine lascia entrare il menu
let film=null;
export const prenotaFilm=()=>{if(film)chiudiFilm();film={};brano('apertura').catch(()=>{});scorta('guerra')};
export async function partiFilm(){const f=film;if(!f)return;if(!on||!ac||guest)return chiudiFilm();const t0=ac.currentTime;f.via=1;try{await brano('apertura')}catch{return film===f&&chiudiFilm()}if(film!==f)return;
  if(cur){const o=cur,t=ac.currentTime;cur=null;o.g.gain.cancelScheduledValues(t);o.g.gain.setTargetAtTime(0,t,.12);for(const s of o.s)s.stop(t+.8)}
  // se il brano arriva tardi si riprende al punto giusto: le note cadono sulle immagini
  const s=ac.createBufferSource(),g=ac.createGain(),t=ac.currentTime,z=t-t0;s.buffer=ready.apertura.b;s.connect(g).connect(B.m);g.gain.value=1.25;s.start(t,z>.06?z:0);f.s=s;f.g=g;f.t=setTimeout(()=>film===f&&chiudiFilm(1.6),Math.max(0,15.6-z)*1e3)}
export function chiudiFilm(s=.35){const f=film;film=null;if(!f)return;clearTimeout(f.t);if(f.s){const t=ac.currentTime;f.g.gain.setTargetAtTime(0,t,s/2);f.s.stop(t+s*3)}delete ready.apertura;if(want)go()}
export const filmato=()=>film?film.s?'suona':'pronto':'';
// ---------- banchi di suoni ----------
const BK={},caso={},voci=new Set();
async function banco(n){if(BK[n]||banco[n])return;banco[n]=1;try{const b=await leggi(n),d=b.getChannelData(0);let i=0;const M=b.sampleRate*.11|0;while(i<M&&Math.abs(d[i])<.12)i++;
    // un impulso segna l'inizio: così si sa quanto ritardo ha aggiunto il decodificatore
    BK[n]={b,z:i<M?i/b.sampleRate-.01:0}}catch{setTimeout(()=>{banco[n]=0},8000)}}
// carica in anticipo un banco: serve al film d'apertura, che non può aspettare
export const scorta=n=>banco(n);
const TUTTI={...FX,...FXE},DOVE={};for(const n in TUTTI)for(const k in TUTTI[n])DOVE[k]=n;
const MAX=26;
// p: posizione da sinistra a destra, v: volume, r: altezza, q: ritardo in secondi, to: uscita, e: quanta sala
export function suona(k,{p=0,v=1,r=1,q=0,to=null,e=0,lp=0,max=9,libero=0}={}){const c=ctx(),n=DOVE[k],b=BK[n];if(!c||!n||(to||B.s)===B.s&&!V.s||c.state!=='running')return null;if(!b){banco(n);return null}
  const L=TUTTI[n][k];let j=Rn()*L.length|0;if(L.length>1&&j===caso[k])j=(j+1)%L.length;caso[k]=j;const uguali=[...voci].filter(x=>x.k===k);if(uguali.length>=max)ferma(uguali[0],.05);if(voci.size>=MAX)ferma([...voci].find(x=>!x.f)||[...voci][0],.04);
  const s=c.createBufferSource(),g=c.createGain(),t=c.currentTime+Math.max(0,q)+.002,[a,d]=L[j],vr=libero?1:1+(Rn()-.5)*.07;s.buffer=b.b;s.playbackRate.value=r*vr;g.gain.value=v*(libero?1:.9+Rn()*.2);let o=s;if(lp){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=lp;o=o.connect(f)}o=o.connect(g);const w=c.createStereoPanner?.();if(w&&p){w.pan.value=LIM(p,-1,1);o=o.connect(w)}o.connect(to||B.s);if(e){const h=c.createGain();h.gain.value=e;o.connect(h);h.connect(B.v)}
  s.start(t,Math.max(0,a+b.z-.001),d+.03);const x={k,s,g,f:n==='squilli'};voci.add(x);CONTA[k]=(CONTA[k]||0)+1;s.onended=()=>{voci.delete(x);g.disconnect()};return x}
const ferma=(x,T=.08)=>{if(!x)return;voci.delete(x);const t=ac.currentTime;x.g.gain.cancelScheduledValues(t);x.g.gain.setTargetAtTime(0,t,T);try{x.s.stop(t+T*5)}catch{}};
// ---------- squilli: l'orchestra commenta i momenti grandi e la musica le fa spazio ----------
const SQ={conquista:3,perduta:3,capitale:4.6,tradimento:3.6,round:2,allarme:2.6,trofeo:2.8,svela:1.4};let ultimo=null;
export function squillo(k,q=0){const x=suona(k,{q,v:.95,libero:1,max:1});if(!x)return;if(ultimo&&ultimo!==x&&voci.has(ultimo))ferma(ultimo,.12);ultimo=x;abbassa(k==='round'||k==='svela'?.45:.18,q+SQ[k]*.8,.08,.8)}
// ---------- luoghi ----------
const A={now:null,L:{}};
const luogo=async k=>{const x=A.L[k]={v:0,t:0,g:null};try{const b=await leggi('amb_'+k,22050);if(A.L[k]!==x)return;const s=ac.createBufferSource(),g=ac.createGain();g.gain.value=0;s.buffer=b;s.loop=true;s.loopStart=.15;s.loopEnd=.15+AMB;s.connect(g).connect(B.a);s.start(0,.15+Rn()*AMB);x.s=s;x.g=g;x.v=-1}catch{x.no=performance.now()}};
// nelle altre epoche il fronte lontano ha altre voci: [suono, volume, taglio degli acuti, altezza]; 0: silenzio
const TAMB={lontano:['tamburo',.55,700,.9],raf_lont:['grido',.7,1300],aereo_lont:['corno',.4,900,.9]},LONTANI={antica:TAMB,medio:TAMB,imperi:{raf_lont:['salva',.45,900,.9],aereo_lont:0},fantasy:{...TAMB,aereo_lont:['drago',.4,650,.85]},
  futuro:{lontano:['urtop',.4,420,.8],raf_lont:['raggio',.35,900,.8],aereo_lont:['astronave',.5,900,.9],gabbiano:0,lupo:0},zombi:{raf_lont:['infetto',.8,1700],aereo_lont:['infetto',.6,1100,.8]}};
// niente radio né camion prima del Novecento, niente onde tra i pianeti
const altrove=(x,S)=>{const w={...x.w},va=(a,b,q)=>{if(w[a]){w[b]=Math.min(1,(w[b]||0)+w[a]*q);delete w[a]}};if(S.armi!=='zombi'){va('comando','vento',.6);va('citta','vento',.7)}if(S.mare==='stelle'){va('mare','vento',.8);va('giungla','vento',.6);va('bosco','vento',.6)}return{...x,w}};
// x.w: quanto si sente ogni luogo (0..1); fronte con posizione; battaglia; che tempo fa; aerei
export function ambient(x){const S=stile();if(S)x=altrove(x,S);A.now=x;if(!ac||!on||!V.a||guest||ac.state!=='running')return;const t=ac.currentTime,n=performance.now();
  // al massimo quattro luoghi insieme, i più forti: oltre è solo rumore, e memoria sprecata
  x.w=Object.fromEntries(Object.entries(x.w).sort((a,b)=>b[1]-a[1]).slice(0,4));
  for(const k in x.w){const z=A.L[k];if(x.w[k]>.02&&(!z||z.no&&n-z.no>15000))luogo(k)}
  for(const k in A.L){const z=A.L[k],v=x.w[k]>.02?x.w[k]:0;if(v)z.t=n;if(!z.g)continue;if(z.v!==v){z.v=v;z.g.gain.setTargetAtTime(v,t,1.3)}else if(!v&&n-z.t>25000){z.s.stop();z.g.disconnect();delete A.L[k]}}
  const u=(k,o)=>{const e=S&&LONTANI[S.armi][k];if(e===0)return;return e?suona(e[0],{to:B.a,...o,v:o.v*e[1],lp:e[2],r:e[3]||1}):suona(k,{to:B.a,...o})},pp=()=>LIM((x.pan||0)+Rn()*.7-.35,-1,1),w=x.w;
  // il fronte inquadrato: cannoni oltre l'orizzonte, ogni tanto una raffica; più truppe a contatto, più colpi
  if(Rn()<Math.min(.34,(x.front||0)*.011))u('lontano',{p:pp(),v:.35+.45*Rn(),r:.85+Rn()*.3});if(x.front>6&&Rn()<.035)u('raf_lont',{p:pp(),v:.35+.3*Rn()});
  if(x.battle){if(Rn()<.2)u('lontano',{p:Rn()*1.8-.9,v:.8,r:.8+Rn()*.4});if(Rn()<.12&&!x.mare)u('raf_lont',{p:Rn()*1.8-.9,v:.7})}
  if(w.pioggia>.1&&Rn()<.03)u('tuono',{p:Rn()*1.4-.7,v:.7+.3*Rn()});if(w.mare>.55&&!(w.pioggia>.1)&&Rn()<.016)u('gabbiano',{p:Rn()*1.8-.9,v:.6+.4*Rn()});if(w.gelo>.5&&!x.battle&&Rn()<.004)u('lupo',{p:Rn()*1.6-.8,v:.5});
  if(x.front>3&&Rn()<.006)u(x.eli?'eli_lont':'aereo_lont',{p:Rn()*1.2-.6,v:.6})}
// ---------- armi: quello che si vede sparare si sente, dalla parte giusta ----------
// t: unità, s: sagoma disegnata, th: guerra; restituisce [suono, volume, altezza]
const MOD=()=>th==='vn'||th==='gf'||th==='kr';
const arma=(t,s,j)=>({inf:()=>j%3===2&&th!=='gg'?[MOD()?'mitra_m':'mitra',.55]:[th==='vn'||th==='gf'?'mitra_m':'fucile',.8],par:()=>['mitra',.55],mar:()=>[MOD()?'mitra_m':'mitra',.6],sce:()=>['mitra',.6],mec:()=>[MOD()?'mitra_m':'mitra',.75,.9],bun:()=>['mitra',.8,.82],gen:()=>['fucile',.7],art:()=>['obice',.8],arm:()=>['cannone',.75],htk:()=>['cannone',.85,.86],tdk:()=>['cannone',.8,1.08],
  ftr:()=>/jet/.test(s)?['mitra_m',.7,1.15]:['mitra',.6,th==='gg'?.85:1.12],cf:()=>['mitra',.6,1.12],tac:()=>/cobra|jet/.test(s)?['razzo',.6]:['mitra',.7],bmb:()=>['fischio',.7],b29:()=>['fischio',.7,.8],ss:()=>['siluro',.9],dd:()=>['cannone',.75,.95],esc:()=>['cannone',.65,1.05],cr:()=>['obice',.8,.95],bb:()=>['navale',.8],shb:()=>['navale',.95,.86],cv:()=>[MOD()?'mitra_m':'mitra',.6]})[t]?.()||['fucile',.7];
const PESANTE=/^(obice|cannone|navale|fischio|siluro|razzo)$/;
// L: colpi {t,s,p,q,ok,b,a}: unità, sagoma, da dove, quando, a segno, bersaglio (t: terra, c: corazza, n: nave, a: aereo), dove cade
export function colpi(L){if(L.some(x=>x.w))return colpiEra(L);const k=(guest?.4:1)*(L.length>8?.72:.9);if(!ctx())return;L.forEach((x,j)=>{const [n,v,r=1]=arma(x.t,x.s,j),H=PESANTE.test(n);suona(n,{p:x.p,v:v*k,r,q:x.q,max:6,e:.35});
    const q=x.q+.4+(n==='fischio'?.14:0);if(x.b==='n')suona(x.ok&&H?'scoppio':H?'acqua':'metallo',{p:x.a,v:(H?.7:.35)*k,q,max:4,e:.3});else if(x.b==='a'){if(x.ok)suona('metallo',{p:x.a,v:.5*k,r:1.2,q,max:3})}else if(H)suona('scoppio',{p:x.a,v:(x.ok?.85:.45)*k,q,r:x.ok?1:1.12,max:4,e:.3});else if(x.b==='c')suona('metallo',{p:x.a,v:.45*k,q,max:3});else if(!x.ok&&j%2)suona('rimbalzo',{p:x.a,v:.6*k,q,max:3})});if(L.some(x=>PESANTE.test(arma(x.t,x.s,0)[0])))abbassa(.6,.9,.05,.5)}
// le armi delle altre epoche: [suono, volume, altezza] di chi colpisce, e di dove il colpo arriva
const VOCE={lancia:['spada',.6],spada:['spada',.8,1.04],mazza:['scudo',.95,.66],freccia:['frecce',.8],dardo:['catapulta',.55,1.3],pietra:['catapulta',.85],moschetto:['moschetto',.85],archibugio:['moschetto',.9,.84],mitraglia:['mitra',.6,.72],cannone:['cannonea',.8],bombarda:['cannonea',.9,.8],magia:['magia',.8],fuoco:['fuoco',.9],raggio:['raggio',.75],plasma:['plasma',.75],acido:['sputo',.9]},
  GIU={lancia:['scudo',.55],freccia:['tonfo',.7],dardo:['tonfo',.8,.8],pietra:['masso',.8],cannone:['masso',.55,1.12],bombarda:['masso',.8,.9],mazza:['masso',.55,1.2],magia:['magiau',.75],plasma:['urtop',.7]},TONANTI=/^(pietra|cannone|bombarda|fuoco|plasma|magia)$/;
const verso=f=>/^(infetto|corridore|mostro|stormo)$/.test(f)?['ringhio',.75]:f==='drago'||f==='viverna'?['drago',.6]:['bestia',.65];
function colpiEra(L){const k=(guest?.4:1)*(L.length>8?.72:.9);if(!ctx())return;const S=stile(),N={};for(const x of L)N[x.w]=(N[x.w]||0)+1;const mis=(N.lancia||0)+(N.spada||0);
  // tanti fucili insieme fanno una scarica sola, tante lame una mischia
  if(N.moschetto>4)suona('salva',{v:.8*k,p:L.find(x=>x.w==='moschetto').p,max:1,e:.35});if(mis>3)suona('mischia',{v:.75*k,q:.25,max:2,e:.3});
  L.forEach((x,j)=>{if(!x.w){const [n,v,r=1]=arma(x.t,x.s,j);suona(n,{p:x.p,v:v*k,r,q:x.q,max:4,e:.35});return}if((x.w==='moschetto'&&N.moschetto>4||mis>6&&/lancia|spada/.test(x.w))&&j%3)return;
    const [n,v,r=1]=x.w==='zanne'?verso(x.f):VOCE[x.w];suona(n,{p:x.p,v:v*k,r,q:x.q+(/lancia|spada|mazza/.test(x.w)?inVolo(x.w)*.9:0),max:5,e:.3});const g=GIU[x.w],q=x.q+inVolo(x.w);if(!g)return;
    if(x.b==='n'&&S.mare!=='stelle'&&!x.ok&&/masso|tonfo/.test(g[0]))suona('acqua',{p:x.a,v:(g[0]==='masso'?.6:.25)*k,q,max:3,e:.3});else if(x.ok||j%2)suona(g[0],{p:x.a,v:g[1]*k*(x.ok?1:.6),r:g[2]||1,q,max:4,e:.3})});if(L.some(x=>TONANTI.test(x.w)))abbassa(.6,.9,.05,.5)}
function cadeEra(L){const k=guest?.4:1,S=stile(),alto=S.armi==='futuro',m=S.armi==='zombi';L.slice(0,5).forEach(x=>{const b=animale(x.f);if(x.b==='a'){suona(b?'bestia':'fischio',{p:x.p,v:.7*k,r:b?.8:.62,q:x.q+.1,max:2,e:.3});suona(alto?'urtop':'masso',{p:x.p,v:.6*k,q:x.q+1.3,max:3,e:.3})}else if(b)suona('bestia',{p:x.p,v:.7*k,q:x.q,r:.72,max:2,e:.3});
  else{suona(alto?'urtop':m?'scoppio':'masso',{p:x.p,v:.75*k,q:x.q,r:x.b==='n'?.85:1,max:3,e:.35});if(x.b==='n'&&!alto)suona('acqua',{p:x.p,v:.7*k,q:x.q+.6,r:.8,max:3})}})}
const inMare=S=>({remi:'remi',vela:'vele',stelle:'astronave'})[S.mare]||'nave',inAria=S=>S.armi==='futuro'?'astronave':'ali',segnale=S=>({imperi:['tromba',.55],futuro:['msg',.7,1.3],zombi:['infetto',.7]})[S.armi]||(S.scena==='giappone'?['tamburo',.7]:['corno',.65]);
function arrivoEra(mare,aria,F,k){const S=stile(),[n,v,r=1]=segnale(S);suona(n,{p:-.3,v:v*k,r,max:1,e:.35});if(mare)suona(inMare(S),{p:.2,v:.6*k,q:.3,max:1,e:.2});else if(F.length)suona(F.some(cavallo)?S.armi==='futuro'?'servo':'carica':S.armi==='futuro'?'servo':'marcia',{p:-.2,v:.6*k,q:.35,max:1,e:.2});if(aria)suona(F.some(f=>f==='drago'||f==='viverna')?'drago':inAria(S),{p:.3,v:.6*k,q:.6,max:1,e:.3})}
const ZV={l:['mischia',.75],r:['frecce',.8],p:['catapulta',.8],m:['salva',.7],k:['cannonea',.75],g:['magia',.8],d:['fuoco',.8],x:['raggio',.8],y:['plasma',.75]},ZG=[['y','urtop',.8],['k','masso',.85],['p','masso',.8],['g','magiau',.8],['d','scoppio',.6],['r','tonfo',.9],['l','scudo',.9]];
function zuffaEra(f,p){const S=stile(),k=(guest?.4:1)*.75,d=(f.d||1500)/1e3,A=f.A||'',v=t=>ZV[t]||(t==='z'?verso(S.armi==='zombi'?'infetto':''):t==='b'?S.armi==='fantasy'?['drago',.7]:[inAria(S),.6]:t==='v'?[inAria(S),.6]:({f:['mitra',.55],c:['cannone',.7],a:['obice',.65],n:['navale',.7],s:['siluro',.7]})[t]);
  for(const [L,q,o] of[[A,0,0],[f.D||'',.1,.35]])[...L].slice(-3).forEach((t,j)=>{const [n,g,r=1]=v(t);suona(n,{p:LIM(p+(o?.35:-.35),-1,1),v:g*k*(o?.7:1),q:(q+j*.05)*d,max:3,e:.3,r})});
  const t=.3*d,g=ZG.find(x=>A.includes(x[0]))||(/[cans]/.test(A)?[0,'boom',.85]:/f/.test(A)?[0,'scoppio',.7]:[0,'scudo',.8]);suona(g[1],{p,v:g[2]*k,q:t,max:2,e:.35});if(f.mare&&S.mare!=='stelle')suona('acqua',{p,v:.6*k,q:t+.12,max:2});if((f.pd||f.pa)&&!f.mare&&S.armi!=='futuro')suona(S.armi==='zombi'?'infetto':'grido',{p,v:.7*k,q:t+.3,max:2,e:.3});abbassa(.5,d,.05,.6)}
// perdite: mezzi che esplodono, aerei che cadono, navi che affondano
export function cade(L){if(stile())return cadeEra(L);const k=guest?.4:1;L.slice(0,5).forEach(x=>{if(x.b==='a'){suona('fischio',{p:x.p,v:.6*k,r:.62,q:x.q+.1,max:2});suona('scoppio',{p:x.p,v:.6*k,q:x.q+1.3,max:4,e:.3})}else{suona(x.b==='n'?'boom':'scoppio',{p:x.p,v:.8*k,q:x.q,r:x.b==='n'?.9:1,max:3,e:.35});if(x.b==='n')suona('acqua',{p:x.p,v:.7*k,q:x.q+.7,r:.8,max:3})}})}
const volo=s=>/eli|cobra/.test(s)?'elicottero':/jet|b52/.test(s)?'reattore':/bip|zep/.test(s)?'biplano':'aereo';
// l'inizio di uno scontro: chi arriva si annuncia
export function arrivo({mare,aria,s='',terra,fig=[]}){const k=guest?.4:1;if(stile())return arrivoEra(mare,aria,fig,k);if(mare)suona(mare==='ss'?'sonar':'nave',{p:-.3,v:.55*k,max:1,e:.2});else if(terra)suona({arm:'carri',mec:'camion',inf:'marcia'}[terra],{p:-.2,v:.5*k,max:1});if(aria)suona(volo(s),{p:.3,v:.6*k,q:.5,max:1,r:/bmb|b29|zep/.test(s)?.8:1})}
// lo scontro visto sulla mappa: ogni arma con la sua voce, poi il colpo quando cade. f: come lo disegna effetti.js, p: da che parte
export function zuffa(f,p=0){if(!ctx())return;if(stile())return zuffaEra(f,p);const k=(guest?.4:1)*.75,d=(f.d||1500)/1e3,M=MOD(),v=[['f',M?'mitra_m':'mitra',.55],['c','cannone',.75],['a','obice',.7],['n','navale',.75],['s','siluro',.8],['v',M?'reattore':th==='gg'?'biplano':'aereo',.55],['b',th==='gf'||th==='vn'?'reattore':'aereo',.6]];
  for(const [L,q,o] of[[f.A||'',0,0],[f.D||'',.1,.35]])v.filter(x=>L.includes(x[0])).slice(-2).forEach(([t,n,g],j)=>suona(n,{p:LIM(p+(o?.35:-.35),-1,1),v:g*k*(o?.7:1),q:(q+j*.05)*d,max:3,e:.3,r:t==='b'?.8:1}));
  const t=.3*d;if((f.A||'').includes('b'))suona('fischio',{p,v:.5*k,q:Math.max(0,t-.5),max:1});suona(/[cabns]/.test(f.A||'')?'boom':'scoppio',{p,v:.85*k,q:t,max:2,e:.35});if(f.mare)suona('acqua',{p,v:.6*k,q:t+.12,max:2});if(f.pd||f.pa)suona('scoppio',{p,v:.45*k,q:t+.4,r:.9,max:3,e:.3});abbassa(.5,d,.05,.6)}
// ---------- effetti con un nome ----------
const N=(k,o)=>()=>suona(k,o);
const SFX={tap:N('tap',{v:.75,max:2}),tic:N('tic',{v:.9}),order:N('order',{v:.9,max:2}),foglio:N('foglio',{v:.9,max:2}),strappo:N('strappo'),card:N('card',{max:1}),knock:o=>suona('knock',{v:(o.v??.55)*(.5+Rn()*.5),r:.92+Rn()*.2,max:7,p:o.p||0}),dice:N('dice',{max:1}),scuoti:N('scuoti',{v:.8,max:2}),build:N('build',{v:.8,max:2,e:.2}),monete:N('monete',{v:.9,max:2}),msg:N('msg',{max:1}),telefono:N('telefono',{max:1}),telex:N('telex',{max:1}),sirena:N('sirena',{max:1,e:.2}),
  news:()=>{suona('news',{max:1});abbassa(.55,1.6)},
  acqua:o=>suona('acqua',{p:o.p||0,v:o.v??.8,max:2,e:.3}),
  boom:o=>{suona('boom',{p:o.p||0,v:o.v??.8,max:2,e:.35});abbassa(.55,1.1,.03,.6)},
  // l'atomica: lampo, silenzio, poi l'onda; dopo resta il fischio nelle orecchie e il mondo torna piano
  nuke:()=>{if(ac.currentTime<sordo)return;const x=suona('nuke',{v:1,libero:1,max:1});if(!x)return;const t=ac.currentTime;abbassa(.02,6.5,.05,2.4);sordo=t+9;const f=B.f.frequency;f.cancelScheduledValues(t);f.setTargetAtTime(260,t,.05);f.setTargetAtTime(sosp?850:19000,t+5,2.2);suona('orecchie',{q:3.2,v:.8,libero:1,max:1})},
  win:()=>squillo('trofeo'),lose:()=>squillo('perduta'),
  move:(o,h)=>{const a=[...voci].filter(x=>x.mov);if(a.length>1)ferma(a[0],.18);const u=o.u||'inf',[k,v]=h==='T'?['treno',.7]:h==='A'?[volo(o.s||u),.7]:h==='N'?[u==='ss'?'sonar':'nave',.6]:/arm|htk|tdk/.test(u)?['carri',.7]:/mec|art|gen/.test(u)?[th==='gg'?'cavalli':'camion',.65]:['marcia',.8],x=suona(k,{p:o.p||0,v:v*(o.v??1),max:2});if(x)x.mov=1}};
// gli stessi momenti nelle altre epoche: messaggeri invece di telescriventi, corni invece di sirene
const ANT=S=>/^(antica|medio|imperi|fantasy)$/.test(S.armi),SFE={news:S=>{const [n,v,r=1]=segnale(S);suona(n,{v:v*1.1,r,max:1,e:.35});if(ANT(S))suona('foglio',{v:.8,q:.5});abbassa(.55,1.6)},telex:S=>ANT(S)&&suona('foglio',{v:.9,max:1}),msg:S=>ANT(S)&&suona('foglio',{v:.8,max:1}),telefono:S=>ANT(S)&&suona('foglio',{v:.8,max:1}),sirena:S=>ANT(S)&&suona(S.armi==='imperi'?'tromba':'corno',{v:.8,r:.85,max:1,e:.4}),
  boom:(S,o)=>{if(S.armi==='zombi')return;suona(S.armi==='futuro'?'urtop':S.armi==='imperi'?'cannonea':'masso',{p:o.p||0,v:o.v??.8,max:2,e:.35});abbassa(.55,1.1,.03,.6);return 1},
  move:(S,o,h)=>{const u=o.u||'inf',f=o.s||u;if(S.armi==='zombi'&&(h!=='T'||S.strada==='treno'))return;if(h==='T'&&S.strada==='treno')return;const a=[...voci].filter(x=>x.mov);if(a.length>1)ferma(a[0],.18);const [n,v]=h==='T'?S.strada==='navetta'?['astronave',.5]:['cavalli',.65]:h==='A'?[inAria(S),.7]:h==='N'?[inMare(S),.65]:S.armi==='futuro'?/arm|htk|tdk|mec|art|gen/.test(u)?['servo',.65]:['marcia',.75]:cavallo(f)||/arm|tdk|mec|art/.test(u)&&!animale(f)?['cavalli',.65]:['marcia',.8],x=suona(n,{p:o.p||0,v:v*(o.v??1),max:2});if(x)x.mov=1;return 1}};
export function sfx(k,h,o={}){const S=stile(),e=S&&SFE[k];if(e&&ctx()&&e(S,typeof h==='object'?h:o,h)!==undefined&&(k==='boom'||k==='move'||k==='news'||ANT(S)))return;const f=SFX[k];if(f&&ctx())f(typeof h==='object'?h:o,h)}
