// Dalla schermata Home, iOS a volte accorcia la pagina dell'altezza della barra dell'ora: in fondo resta una striscia vuota.
// --g è l'altezza della striscia: gli sfondi arrivano fino in fondo, i pulsanti restano dov'erano. Il colore della pagina segue
// quello che c'è sopra, così la striscia non si nota nemmeno se il sistema non lascia disegnare lì.
export const manca=({casa,sw,sh,w,h})=>{const d=sh-h;return casa&&w===sw&&d>0&&d<=70?d:0};
let g=0;export const alto=()=>innerHeight+g;
const pieno=c=>{const m=/^rgba?\(([^)]+)\)/.exec(c),v=m&&m[1].split(',');return!!v&&(v.length<4||+v[3]>.9)};
export function colore(){for(const e of document.elementsFromPoint(innerWidth/2,innerHeight-1)){if(e===document.body||e===document.documentElement)break;const c=getComputedStyle(e).backgroundColor;if(pieno(c)&&e.getBoundingClientRect().width>innerWidth*.99)return c}return''}
export function fondo(){const R=document.documentElement;let raf=0;
  const tinta=()=>{if(raf||!g)return;raf=requestAnimationFrame(()=>{raf=0;R.style.backgroundColor=colore()})};
  const f=()=>{const n=manca({casa:navigator.standalone===true,sw:screen.width,sh:screen.height,w:innerWidth,h:innerHeight});if(n!==g){g=n;R.style.setProperty('--g',g+'px');if(!g)R.style.backgroundColor=''}tinta()};
  f();if(navigator.standalone!==true)return;
  for(const e of['resize','orientationchange','pageshow'])addEventListener(e,f);for(const t of[300,1500])setTimeout(f,t);document.addEventListener('visibilitychange',f);
  new MutationObserver(tinta).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden','class']})}
