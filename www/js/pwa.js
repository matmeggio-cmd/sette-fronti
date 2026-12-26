// Versione installabile dalla schermata Home: funziona senza internet e tiene acceso lo schermo quando serve
import {native} from './net.js';
const ios=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
export const phone=()=>/iPhone|iPod|Android.*Mobile/.test(navigator.userAgent);
export const installed=()=>native()||navigator.standalone===true||matchMedia('(display-mode:standalone)').matches;
const framed=()=>{try{return self!==top}catch{return true}};
// chi ha già installato, chi gioca dentro un'altra pagina o ha chiuso l'avviso non lo vede
export const installHint=seen=>seen||installed()||framed()||!ios()?'':`<div class="casa"><b>Installa sull’iPhone</b><span>In Safari tocca Condividi, poi «Aggiungi alla schermata Home». Si apre a tutto schermo e funziona senza internet.</span><button data-a="casa">Ho capito</button></div>`;
export function offline(){if(native()||framed()||!('serviceWorker'in navigator)||!isSecureContext)return;navigator.serviceWorker.register('sw.js').catch(()=>{});navigator.storage?.persist?.().catch(()=>{})}
export function awake(need){if(native()||!navigator.wakeLock)return;let l=null,busy=0;const f=async()=>{if(busy)return;busy=1;try{if(need()&&document.visibilityState==='visible'){if(!l||l.released)l=await navigator.wakeLock.request('screen')}else if(l&&!l.released)await l.release()}catch{}busy=0};setInterval(f,4000);document.addEventListener('visibilitychange',f)}
