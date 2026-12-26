// Regole un passo alla volta: a ogni partita finita se ne apre un gruppo. Vale solo per chi comincia da zero.
export const PASSI=[['cmd'],['units','adv'],['ev','obj'],['pat','crt'],['tech','alc'],['nuc']];
export const FINE=PASSI.length;
// p: partite finite. Regole già aperte, appena aperte, e da quale partita si apre ognuna
export const aperte=p=>PASSI.slice(0,Math.max(0,p)).flat();
export const nuove=p=>PASSI[p-1]||[];
export const quando=k=>PASSI.findIndex(x=>x.includes(k))+2;
