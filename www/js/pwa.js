// Versione installabile dalla schermata Home: funziona senza internet e tiene acceso lo schermo quando serve
import {native} from './net.js';
const ios=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
export const phone=()=>/iPhone|iPod|Android.*Mobile/.test(navigator.userAgent);
export const installed=()=>native()||navigator.standalone===true||matchMedia('(display-mode:standalone)').matches;
const framed=()=>{try{return self!==top}catch{return true}};
// chi ha già installato, chi gioca dentro un'altra pagina o ha chiuso l'avviso non lo vede
export const installHint=seen=>seen||installed()||framed()||!ios()?'':`<div class="casa"><b>Installa sull’iPhone</b><span>In Safari tocca Condividi, poi «Aggiungi alla schermata Home». Si apre a tutto schermo e funziona senza internet.</span><button data-a="casa">Ho capito</button></div>`;
// ---------- versione nuova: si propone solo nel menu, mai a partita in corso ----------
let reg=null,dopo=false,visto=0;
const pronta=()=>dispatchEvent(new Event('settefronti-nuova'));
function segui(r){reg=r;visto=Date.now();const c=()=>{if(r.waiting&&navigator.serviceWorker.controller)pronta()},s=()=>r.installing?.addEventListener('statechange',c);c();s();r.addEventListener('updatefound',s);
  // sull'iPhone il gioco può restare sospeso per giorni: al ritorno si ricontrolla, al massimo ogni mezz'ora
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&Date.now()-visto>18e5){visto=Date.now();r.update().catch(()=>{})}})}
export const updateHint=()=>dopo||!reg?.waiting||!navigator.serviceWorker.controller?'':`<div class="casa nuova" role="status"><b>È pronta una versione nuova</b><span>Partite salvate e impostazioni restano come sono.</span><div class="duo7"><button class="ok" data-a="agg">Aggiorna ora</button><button data-a="aggdopo">Più tardi</button></div></div>`;
export const piuTardi=()=>{dopo=true};
// «altre»: il gioco è aperto anche altrove; «no»: non è subentrata. Se riesce, la pagina riparte da sola
export const aggiorna=()=>new Promise(res=>{const w=reg?.waiting,n=navigator.serviceWorker;if(!w)return res('no');const c=new MessageChannel();c.port1.onmessage=e=>e.data==='altre'&&res('altre');n.addEventListener('controllerchange',()=>location.reload(),{once:true});w.postMessage('subentra',[c.port2]);setTimeout(()=>res('no'),8000)});
export function offline(){if(native()||framed()||!('serviceWorker'in navigator)||!isSecureContext)return;navigator.serviceWorker.register('sw.js').then(segui).catch(()=>{});navigator.storage?.persist?.().catch(()=>{})}
export function awake(need){if(native()||!navigator.wakeLock)return;let l=null,busy=0;const f=async()=>{if(busy)return;busy=1;try{if(need()&&document.visibilityState==='visible'){if(!l||l.released)l=await navigator.wakeLock.request('screen')}else if(l&&!l.released)await l.release()}catch{}busy=0};setInterval(f,4000);document.addEventListener('visibilitychange',f)}
