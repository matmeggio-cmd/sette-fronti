// punto di ingresso: il gioco oppure il solo tabellone. Prima la lingua, così nulla appare in quella sbagliata
import {setLang,guess} from './i18n.js';
import {fondo} from './fondo.js';
fondo();const q=new URLSearchParams(location.search);setLang(guess(),false).catch(()=>{}).then(()=>import(q.has('tv')?'./tv.js':'./ui.js'));
import('./pwa.js').then(m=>m.offline());
