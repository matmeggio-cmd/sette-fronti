// Pagina del tabellone (index.html?tv): finestra accanto al gioco oppure schermo esterno dell'iPhone
document.querySelector('#carico')?.remove();
import {MapView} from './mapview.js';import {board} from './board.js';import {windowJoin,hello,Link} from './net.js';import {setSound} from './sound.js';import {awake} from './pwa.js';
awake(()=>true);
const on=board(new MapView(document.querySelector('#map'),()=>{},{live:true}));setSound(false);const nat=globalThis.webkit?.messageHandlers?.tv;
if(nat){const l=new Link(()=>{},'tv');l.listen(on);globalThis.SFtv=s=>l.take(s);nat.postMessage('pronto')}
else{const l=windowJoin();l.listen(on);const hi=()=>hello(l,{pid:'win'+Math.random(),name:'Finestra',tv:1});l.up=hi;hi()}
