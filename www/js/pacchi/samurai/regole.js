// Tre regole del 1600: onore e tradimenti, mura dei grandi castelli, strada del Tokaido.
export default ({R,IDS,NAT,U,ORDER,E,rg})=>{
 const CASTELLI=['sjset','sjyam','sjmin','sjued','sjaiz','sjmus','sjowa','sjhig','sjtan','sjise'],MURA=[4,2,0],FEDELI=4,PROVE=[3,5,7,9];
 const CLAN={sjchi:'Kobayakawa',sjizu:'Kikkawa',sjawa:'Wakisaka',sjkag:'Maeda',sjhit:'Satake',sjise:'Kuki'},INCERTI=Object.keys(CLAN);
 const STRADA=['sjmus','sjsag','sjsur','sjmik','sjowa','sjise','sjomi','sjyam'],CAPI={AX:['JTY','JMO','JSH'],AL:['JTO','JDA']};
 const lato=(g,i)=>g.reg[i].own==='NEU'?null:NAT[g.reg[i].own].s,onore=(g,q)=>g.sp.on?.[q]||0,sale=(g,q)=>{(g.sp.on=g.sp.on||{AX:0,AL:0})[q]=onore(g,q)+1};
 const meno=g=>onore(g,'AX')<onore(g,'AL')?'AX':onore(g,'AL')<onore(g,'AX')?'AL':null;
 const terra=(g,i,q)=>ORDER.reduce((s,n)=>s+(NAT[n].s===q?E.cnt(E.units(g,i,n),'L'):0),0);
 const mura=(g,i)=>CASTELLI.includes(i)?MURA[Math.min(2,g.sp.mura?.[i]?.[0]||0)]:0;
 // clan incerti pronti a tradire lo schieramento q: pochi soldati, nessuna battaglia in corso
 const deboli=(g,q)=>INCERTI.filter(i=>lato(g,i)===q&&terra(g,i,q)<FEDELI&&!E.embattled(g,i)).sort((a,b)=>terra(g,a,q)-terra(g,b,q)||R[b].sv-R[a].sv||a.localeCompare(b));
 const prova=g=>PROVE.find(r=>r>=g.round);
 const tradisce=(g,i,q)=>{const p=E.foe(q),n=CAPI[p].find(n=>g.nat[n]?.alive);if(!n)return;const old=g.reg[i].own;let k=0;
  for(const m of ORDER)if(NAT[m].s===q)for(const [t,c] of Object.entries({...E.units(g,i,m)}))if(U[t].k==='L'){E.add(g,i,m,t,-c);E.add(g,i,n,t==='mar'?'inf':t,c);k+=c}
  delete g.nat[old].build?.[i];g.reg[i].own=n;(g.sp.tr=g.sp.tr||{})[i]=g.round;(g.sp.da=g.sp.da||{})[i]=g.round;
  E.log(g,`Tradimento ${rg(i,'in')}! Il clan ${CLAN[i]} passa ${p==='AL'?'all’Esercito dell’Est':'all’Esercito dell’Ovest'}${k?` con ${k===1?'1 unità':k+' unità'}`:''}.`,i)};
 const assalto=(g,b)=>!b.sea&&b.att&&b.type==='land'&&CASTELLI.includes(b.reg)&&b.B[b.att].some(x=>U[x.t].k==='L')&&b.B[E.foe(b.att)].some(x=>U[x.t].k==='L');
 return{
  inizio:()=>({on:{AX:0,AL:0},mura:{},tr:{}}),
  round(g){for(const i in g.sp.mura||{})if(g.sp.mura[i][1]<g.round-1)delete g.sp.mura[i];
   if(!PROVE.includes(g.round))return;const q=meno(g),i=q&&deboli(g,q)[0];if(i)tradisce(g,i,q);else if(q)E.log(g,'Prova di fedeltà: nessun clan incerto cambia campo.')},
  bonus(g,b,give){if(!assalto(g,b))return;const k=mura(g,b.reg);if(k)give(E.foe(b.att),k,'mura del castello')},
  dopo(g,b){if(!assalto(g,b))return;const i=b.reg,q=E.foe(b.att),v=g.sp.mura||(g.sp.mura={});v[i]=[(v[i]?.[0]||0)+1,g.round];
   if(!terra(g,i,b.att)&&terra(g,i,q)){sale(g,q);E.log(g,`Assalto respinto ${rg(i,'in')}: 1 punto d’onore ${q==='AL'?'all’Esercito dell’Est':'all’Esercito dell’Ovest'}.`,i)}},
  preso(g,i,n,old){if(!CASTELLI.includes(i)||old==='NEU'||NAT[old].s===NAT[n].s)return;const q=NAT[n].s;sale(g,q);E.log(g,`Grande castello preso ${rg(i,'in')}: 1 punto d’onore ${q==='AL'?'all’Esercito dell’Est':'all’Esercito dell’Ovest'}.`,i)},
  largaGalleria:4,
  gallerie(g,n,i){const k=STRADA.indexOf(i);return k<0?[]:[-1,1].filter(d=>{const m=STRADA[k+d];return STRADA[k+2*d]&&E.friendlyTerr(g,n,m)&&!E.foes(g,m,n,'L')}).map(d=>STRADA[k+2*d])},
  // IA: i castelli valgono onore, le mura contano come soldati, i clan incerti non restano sguarniti
  pregio:(g,i)=>(CASTELLI.includes(i)?4:0)+(INCERTI.includes(i)?1:0),
  peso:(g,n,i)=>mura(g,i)*1.300,
  presidio:(n,i)=>INCERTI.includes(i)?.7:0,
  verso(g,n,i){const q=NAT[n].s;return INCERTI.includes(i)&&lato(g,i)===q&&meno(g)!==E.foe(q)&&terra(g,i,q)<FEDELI?5:0},
  // schermo
  note(g,i){const o=[];
   if(CASTELLI.includes(i)){const k=mura(g,i);o.push(['Grande castello',k===4?'chi difende lancia 4 dadi in più al primo assalto e 2 al secondo. Vale 1 punto d’onore.':k===2?'le mura hanno una breccia: chi difende lancia 2 dadi in più.':'le mura sono cadute: nessun dado in più per chi difende.'])}
   if(CLAN[i]&&lato(g,i)){const q=lato(g,i),t=terra(g,i,q),r=meno(g)===q&&t<FEDELI&&prova(g);o.push([`Clan incerto: ${CLAN[i]}`,g.sp.tr?.[i]?'ha già cambiato campo una volta. Con meno di 4 unità di terra può farlo ancora.':t>=FEDELI?'resta fedele: qui ci sono almeno 4 unità di terra.':r?`può tradire al round ${r}. Con 4 unità di terra resta fedele.`:'con meno di 4 unità di terra può passare a chi ha più onore.'])}
   if(STRADA.includes(i))o.push(['Strada del Tokaido','fino a 4 unità di terra per ordine avanzano di 2 tappe, se quella in mezzo è amica.']);return o},
  stato(g){const a=onore(g,'AX'),b=onore(g,'AL'),q=meno(g),r=prova(g),i=q&&deboli(g,q)[0];return[
   ['Onore',`Ovest ${a}, Est ${b}.`],
   ['Prova di fedeltà',!r?'non ce ne saranno altre.':!q?`round ${r}. A pari onore nessuno tradisce.`:i?`round ${r}. Il clan ${CLAN[i]} è pronto a passare al nemico.`:`round ${r}. Per ora nessun clan incerto è pronto a tradire.`]]}}};
