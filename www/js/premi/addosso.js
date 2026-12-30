// Che cosa si vede addosso alle proprie truppe e ai propri dadi. Vale solo su questo schermo: non viaggia mai, e la TV resta classica.
import {agio} from '../agio.js';import {style} from '../art.js';
const tv=()=>!!globalThis.document?.body?.classList.contains('tv');
export const addosso={dadi:'classico',mimetica:'nessuna',dorso:'no',timbro:'no',mia:()=>false};
export const serie=()=>tv()?'classico':addosso.dadi;
// con i colori facili o i simboli NATO la mimetica si toglie da sola: conta riconoscere le unità
export const mimetica=n=>addosso.mimetica!=='nessuna'&&!agio.cb&&!style.nato&&!tv()&&addosso.mia(n)?addosso.mimetica:'';
export const cielo=()=>addosso.dorso==='cielo'&&!tv();
