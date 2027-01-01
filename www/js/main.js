// punto di ingresso: il gioco oppure il solo tabellone. Prima la lingua, così nulla appare in quella sbagliata
import {setLang,guess} from './i18n.js';
import {fondo} from './fondo.js';
fondo();const q=new URLSearchParams(location.search);setLang(guess(),false).catch(()=>{}).then(()=>import(q.has('tv')?'./tv.js':'./ui.js'));
// i file per giocare senza rete si scaricano dopo che il menu è comparso, per non rallentare l'avvio
import('./pwa.js').then(m=>{const t0=Date.now(),t=setInterval(()=>{if(!document.querySelector('.hm .mn,.cop,body.tv')&&Date.now()-t0<20000)return;clearInterval(t);setTimeout(()=>m.offline(),1500)},300)});
