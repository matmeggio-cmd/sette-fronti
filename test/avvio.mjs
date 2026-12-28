// Le prove partono dalla preparazione della partita, come per chi conosce già il gioco: introduzione vista, regole aperte,
// «Gioca» premuto da solo se non c'è una partita da continuare. casa.mjs e tutorial.mjs provano invece il percorso vero.
export const pronto=async x=>{await x.addInitScript(()=>{try{if(!localStorage.getItem('settefronti.tut'))localStorage.setItem('settefronti.tut','1');localStorage.setItem('settefronti.piu','1');sessionStorage.setItem('settefronti.visto','1')}catch{}
  let n=0;const f=()=>{if(n>2||window.__casa)return;const q=s=>document.querySelector(s),va=(b,k)=>{n=k;setTimeout(()=>b.click(),0)};if(!n){const b=q('[data-a=gioca]');if(b&&!q('[data-a=cont]'))va(b,1)}else if(q('.sclt'))n=3;else if(n===1&&q('.ep.on'))va(q('.ep.on'),2);else if(n===2&&q('.mp7.on'))va(q('.mp7.on'),3)};new MutationObserver(f).observe(document,{subtree:true,childList:true})});return x};
// dalla preparazione alla schermata per entrare nella partita di un altro
export const unisci=async p=>{await indietro(p);await p.waitForSelector('[data-a=insieme]');await p.evaluate(()=>document.querySelector('[data-a=insieme]').click());await p.waitForSelector('[data-a=join]');await p.evaluate(()=>document.querySelector('[data-a=join]').click())};
// da «Gioca» alla preparazione: epoca e mappa, quella già segnata se non se ne chiede una
export const mappa=async(p,k)=>{await p.waitForSelector('.ep');await p.evaluate(async k=>{const e=k&&(await import('/js/modes.js')).epoca(k);document.querySelector(e?`[data-a="ep:${e}"]`:'.ep.on').click()},k);await p.waitForSelector('.mp7,.sclt');await p.evaluate(k=>document.querySelector(k?`[data-a="z:${k}"]`:'.mp7.on')?.click(),k);await p.waitForSelector('.sclt')};
// dalla preparazione a un'altra mappa, passando dalle epoche
export const cambia=async(p,k)=>{await p.evaluate(()=>document.querySelector('[data-a=mappa]').click());await p.waitForSelector('.mp7,.ep');if(await p.$('.mp7'))await p.evaluate(()=>document.querySelector('.bk').click());await mappa(p,k)};
// dalla preparazione al menu principale
export const indietro=async p=>{await p.waitForSelector('.bk');await p.evaluate(()=>{window.__casa=1});while(!await p.$('[data-a=insieme]')){await p.evaluate(()=>document.querySelector('.bk')?.click());await p.waitForTimeout(60)}};
