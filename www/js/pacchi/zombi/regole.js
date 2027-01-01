// Le tre regole del Brusio: chi cade si rialza, il rumore che attira, la cura in tre laboratori.
export default ({R,IDS,NAT,U,ORDER,E,na,rg,Up})=>{
 const LAB=['zbosp','zbser','zbacq'],PIENO=2,CURA=6,CHIASSO=3,DADI=2,RUMORE=new Set(['art','arm','htk','ftr','tac']);
 const lato=(g,i)=>g.reg[i].own==='NEU'?null:NAT[g.reg[i].own].s,prov=(g,i)=>g.sp.prov?.[i]||0,calmo=(g,i)=>!E.embattled(g,i);
 const eco=(g,i)=>g.sp.eco?.[i]===g.round,tenuti=(g,s)=>LAB.filter(i=>lato(g,i)===s).length,piene=g=>LAB.reduce((a,i)=>a+prov(g,i),0),pronta=g=>LAB.every(i=>prov(g,i)>=PIENO);
 const zitti=g=>g.sp.zitti===g.round,forti=l=>l.filter(x=>RUMORE.has(x.t)).length;
 // con i dadi con i numeri le partite sono più corte: l’IA dei vivi corre ai laboratori e li tiene
 const cerca=g=>g.cfg.combat==='d6';
 // territori di terra a 2 passi esatti
 const DUE={},due=i=>DUE[i]||=(()=>{const a=R[i].adj.filter(j=>!R[j].sea);return[...new Set(a.flatMap(j=>R[j].adj))].filter(j=>j!==i&&!R[j].sea&&!a.includes(j))})();
 const terra=d=>Object.entries(d||{}).reduce((s,[t,k])=>s+(U[t].k==='L'&&t!=='bun'?k:0),0);
 // la nazione di uno schieramento con più truppe in un territorio
 const primo=(g,i,s)=>ORDER.filter(n=>NAT[n].s===s&&E.cnt(E.units(g,i,n),'L')).sort((a,b)=>E.cnt(E.units(g,i,b),'L')-E.cnt(E.units(g,i,a),'L'))[0];
 return{
  inizio:()=>({prov:{zbosp:0,zbser:0,zbacq:0},eco:{}}),
  round(g){
   const su=[],giu=[];if(g.round>1)for(const i of LAB){const s=lato(g,i);if(!s||!calmo(g,i))continue;if(s==='AL'&&prov(g,i)<PIENO){g.sp.prov[i]=prov(g,i)+1;su.push(i)}else if(s==='AX'&&prov(g,i)>0){g.sp.prov[i]--;giu.push(i)}}
   for(const i of su)E.log(g,`La cura: una provetta nuova ${rg(i,'in')}. In tutto: ${piene(g)} su 6.`,i);
   for(const i of giu)E.log(g,`La cura: ${rg(i,'in')} va persa una provetta. In tutto: ${piene(g)} su 6.`,i);
   for(const i in g.sp.eco)if(g.sp.eco[i]<g.round)delete g.sp.eco[i];
   for(const i in g.sp.eco)E.log(g,`Il rumore rimbomba ${rg(i,'in')}: gli infetti si girano tutti da quella parte.`,i)},
  bonus(g,b,give){if(b.sea||!b.att)return;
   if(b.att==='AX'){if(eco(g,b.reg)&&!zitti(g))give('AX',DADI,'attirati dal rumore')}
   else if(!forti(b.B.AL)&&b.B.AL.some(x=>U[x.t].k==='L')&&b.B.AX.length)give('AL',DADI,'in punta di piedi')},
  dopo(g,b){if(b.type!=='land')return;const i=b.reg;
   if(b.B.AX.length&&!zitti(g)&&forti(b.B.AL)>=CHIASSO)(g.sp.eco=g.sp.eco||{})[i]=g.round+1;
   const ax=primo(g,i,'AX'),al=primo(g,i,'AL');
   if(ax){const k=Math.min(2,Math.floor(terra(b.dead.AL)/3));if(k){E.add(g,i,ax,'inf',k);E.log(g,`Chi cade si rialza ${rg(i,'in')}: ${k===1?'1 gruppo passa':k+' gruppi passano'} con gli infetti.`,i)}}
   else if(al&&terra(b.dead.AX)>=3&&tenuti(g,'AL')){E.add(g,i,al,'inf',1);E.log(g,`Qualcuno guarisce ${rg(i,'in')}: 1 gruppo torna con i vivi.`,i)}},
  largaGalleria:4,
  gallerie:(g,n,i)=>NAT[n].s==='AX'?due(i).filter(j=>eco(g,j)):[],
  fine:g=>g.round>=CURA&&pronta(g)?{w:'AL',why:'la cura è pronta in tutti e 3 i laboratori'}:null,
  // IA
  pregio:(g,i)=>!LAB.includes(i)?0:cerca(g)?lato(g,i)==='AL'?prov(g,i)?8:10:prov(g,i)<PIENO?18:8:lato(g,i)==='AL'&&prov(g,i)||prov(g,i)<PIENO?14:6,
  peso:(g,n,i)=>0,
  preda:(g,n,i)=>i==='zbser'||i==='zbbiv',
  presidio:(n,i)=>LAB.includes(i)?.5:0,
  foga:(g,n,i)=>cerca(g)&&NAT[n].s==='AL'&&LAB.includes(i)?.7:1,
  verso:(g,n,i)=>cerca(g)&&NAT[n].s==='AL'&&LAB.includes(i)&&lato(g,i)==='AL'?40:R[i].adj.some(j=>LAB.includes(j)&&lato(g,j)!==NAT[n].s)?2:0,
  // schermo
  note(g,i){const o=[];
   if(LAB.includes(i)){const s=lato(g,i);o.push(['Laboratorio',`provette da parte: ${prov(g,i)} su 2. `+(s==='AL'?prov(g,i)>=PIENO?'È al completo: ora va difeso.':'A ogni inizio round ne arriva 1, se qui non si combatte.':s==='AX'?'A ogni inizio round ne va persa 1.':'Aspetta che qualcuno lo riapra.')])}
   if(eco(g,i))o.push(['Rimbomba','in questo round gli infetti arrivano qui anche da 2 territori di distanza, e attaccano con 2 dadi in più.']);
   else if(g.sp.eco?.[i]>g.round)o.push(['Troppo rumore','nel prossimo round questo territorio attirerà gli infetti.']);
   return o},
  stato(g){const e=Object.keys(g.sp.eco||{}).filter(i=>eco(g,i));return[
   ['La cura',`${LAB.map(i=>`${R[i].n} ${prov(g,i)} su 2`).join(', ')}. ${pronta(g)?g.round<CURA?'Sarà pronta nel round 6.':'È pronta!':'Servono tutte, dal round 6.'}`],
   ['Il rumore',e.length?`rimbomba ${e.slice(0,3).map(i=>rg(i,'in')).join(', ')}${e.length>3?' e altrove':''}.`:'per ora l’isola è silenziosa.']]}}};
