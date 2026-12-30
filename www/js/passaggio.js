// Passaggi tra le pagine del menu: la nuova entra da destra, tornando indietro esce da lì. Le pagine già viste stanno in una pila.
const pila=[],DUR=280,CUR='cubic-bezier(.3,.7,.25,1)';let via=null,tasto='';
// il tasto «indietro» porta indietro anche verso una pagina non ancora vista
globalThis.document?.addEventListener('click',e=>{tasto=e.target.closest?.('[data-a]')?.dataset.a||''},true);
export const nome=(h,c='')=>/\bhome\b/.test(c)?'home':(h.match(/<h1[^>]*>(.*?)<\/h1>/)||h.match(/<h2[^>]*>(.*?)<\/h2>/)||[,''])[1].replace(/<[^>]*>/g,'');
// dove si va: 1 avanti, -1 indietro, 0 la stessa pagina che si ridisegna
export const verso=(id,p=pila,giu=tasto==='x')=>{const k=p.lastIndexOf(id);if(k>=0&&k===p.length-1)return 0;if(id==='home'||k>=0){const era=p.length;p.length=Math.max(0,k);p.push(id);return era?-1:0}if(giu&&p.length){p.pop();p.push(id);return-1}p.push(id);return p.length>1?1:0};
export const pulisci=()=>{via?.remove();via=null};
export const azzera=()=>{pulisci();pila.length=0};
// prima di scrivere la pagina nuova: mette da parte la vecchia e restituisce la funzione che fa partire il movimento
export function passa(full,h,c,mosso){const d=verso(nome(h,c));tasto='';if(!d)return null;pulisci();if(!mosso||full.hidden||!full.firstChild||!full.animate||matchMedia('(prefers-reduced-motion:reduce)').matches)return null;
  const o=via=full.cloneNode(false),y=full.scrollTop;o.classList.add('via');o.inert=true;o.setAttribute('aria-hidden','true');o.append(...full.childNodes);o.querySelectorAll('[data-a],[id]').forEach(e=>{e.removeAttribute('data-a');e.removeAttribute('id')});full.after(o);o.scrollTop=y;
  // la pagina «Nuova partita» lascia vedere la mappa dietro: lì la vecchia si dissolve invece di essere coperta
  const vetro=e=>/\bmenu\b/.test(e)&&!/\b(home|pag)\b/.test(e),opt={duration:DUR,easing:CUR,fill:'both'};
  return()=>{let a;if(vetro(c)||vetro(o.className)){full.animate([{transform:`translateX(${d*22}%)`,opacity:.2},{transform:'none',opacity:1}],{...opt,fill:'none'});a=o.animate([{transform:'none',opacity:1},{transform:`translateX(${-d*22}%)`,opacity:0}],opt)}
    else if(d>0){full.animate([{transform:'translateX(100%)',zIndex:3,boxShadow:'-14px 0 30px #0009'},{transform:'none',zIndex:3,boxShadow:'-14px 0 30px #0009'}],{...opt,fill:'none'});a=o.animate([{transform:'none',filter:'brightness(1)'},{transform:'translateX(-24%)',filter:'brightness(.6)'}],opt)}
    else{full.animate([{transform:'translateX(-24%)',filter:'brightness(.6)'},{transform:'none',filter:'brightness(1)'}],{...opt,fill:'none'});a=o.animate([{transform:'none',boxShadow:'-14px 0 30px #0009'},{transform:'translateX(100%)',boxShadow:'-14px 0 30px #0009'}],opt)}
    a.onfinish=a.oncancel=()=>{o.remove();if(via===o)via=null}}}
