// Le tre regole: la linea Mannerheim che si sgretola, le colonne troppo lunghe nella foresta, le strade di ghiaccio.
export default ({R,IDS,NAT,ORDER,U,E,rg,uq,Up,lontano})=>{
 const LINEA=['wfsum','wfmuo','wftai'],MURO=4,CANNONI=3,FORESTA=['wfsal','wftol','wfilo','wflie','wfkuh','wfsuo','wfsla'],TESTA=5,LARGA=8,CODA=2,GELO=4,POSTI=4,SCOPERTI=2;
 const PISTE=[['wfter','wfvii'],['wfsum','wfkot'],['wfrau','wfkak'],['wfsal','wfsor']],NOMI={wfter:'Terijoki',wfvii:'Viipuri',wfsum:'Summa',wfkot:'Kotka',wfrau:'Rautu',wfkak:'Käkisalmi',wfsal:'Salmi',wfsor:'Sortavala'};
 const META={AX:['wfvii','wfkak','wfsor'],AL:['wfpek','wfmur']};
 const lato=(g,i)=>g.reg[i].own==='NEU'?null:NAT[g.reg[i].own].s,muro=(g,i)=>LINEA.includes(i)?g.sp.lin?.[i]??MURO:0;
 const truppe=(g,i,s)=>ORDER.reduce((k,n)=>k+(NAT[n].s===s?E.cnt(E.units(g,i,n),'L'):0),0);
 const testa=g=>g.sp.str===g.round?LARGA:TESTA,coda=(g,i)=>FORESTA.includes(i)?Math.max(0,truppe(g,i,'AX')-testa(g)):0;
 const gelato=g=>g.round>=GELO,oltre=i=>PISTE.filter(p=>p.includes(i)).map(p=>p[0]===i?p[1]:p[0]);
 // chi attacca arriva solo dal ghiaccio: nessun suo ordine da un territorio confinante
 const sulGhiaccio=(g,i,q)=>{if(!gelato(g)||!oltre(i).length)return false;const O=ORDER.filter(n=>NAT[n].s===q).flatMap(n=>g.nat[n].orders||[]).filter(o=>o.to===i&&o.k==='L');return O.some(o=>oltre(i).includes(o.from))&&O.every(o=>oltre(i).includes(o.from))};
 // chi passa sul ghiaccio non perde dadi se un altro ordine arriva da terra: l’IA prima attacca da terra, poi aggiunge il ghiaccio
 const daGhiaccio=(g,i)=>gelato(g)&&oltre(i).some(j=>lato(g,j)==='AX');
 const appoggio=(g,n,i)=>daGhiaccio(g,i)&&(g.nat[n].orders||[]).some(o=>o.to===i&&o.k==='L'&&R[i].adj.includes(o.from));
 const cannoni=b=>b.B.AX.filter(x=>x.t==='art').length;
 return{
  inizio:()=>({lin:Object.fromEntries(LINEA.map(i=>[i,MURO]))}),
  round(g){if(g.round===GELO)E.log(g,'Trenta gradi sotto zero: il golfo e il Ladoga gelano lungo le rive, e si può passare sul ghiaccio.')},
  bonus(g,b,give){if(b.sea||!b.att)return;const i=b.reg;
   if(b.att==='AX'&&muro(g,i))give('AL',muro(g,i),'linea Mannerheim');
   // nella foresta combatte solo la testa della colonna: le altre unità restano sulla strada, senza dadi e senza perdite
   if(FORESTA.includes(i)){const T=b.B.AX.filter(x=>U[x.t].k==='L').sort((x,y)=>U[y.t].v-U[x.t].v),via=new Set(T.slice(testa(g)));if(via.size){b.B.AX=b.B.AX.filter(x=>!via.has(x));give('AL',CODA,'colonna spezzata')}}
   if(sulGhiaccio(g,i,b.att))give(b.att,-SCOPERTI,'allo scoperto sul ghiaccio')},
  dopo(g,b){const i=b.reg;if(b.notes.some(t=>/colonna spezzata/.test(t)))g.sp.nc=(g.sp.nc||0)+1;if(b.notes.some(t=>/sul ghiaccio/.test(t)))g.sp.ng=(g.sp.ng||0)+1;if(b.sea||b.att!=='AX'||!muro(g,i)||cannoni(b)<CANNONI)return;g.sp.lin[i]--;E.log(g,muro(g,i)?`Breccia nella linea Mannerheim ${rg(i,'a')}: ora chi difende lancia ${muro(g,i)===1?'1 dado':muro(g,i)+' dadi'} in più.`:`La linea Mannerheim è distrutta ${rg(i,'a')}.`,i)},
  preso(g,i,n){if(!LINEA.includes(i)||NAT[n].s!=='AX'||!g.sp.lin?.[i])return;g.sp.lin[i]=0;E.log(g,`La linea Mannerheim è distrutta ${rg(i,'a')}.`,i)},
  largaGalleria:POSTI,
  gallerie:(g,n,i)=>gelato(g)?oltre(i):[],
  muro,coda,oltre,
  // IA
  pregio:(g,i)=>(LINEA.includes(i)?4:0)+(FORESTA.includes(i)&&lato(g,i)==='AL'?2:0)+(g.cfg.victory==='cap'&&META[E.foe(lato(g,i)||'AX')].includes(i)?10:0),
  peso(g,n,i){const s=NAT[n].s;if(s==='AX')return muro(g,i)*1.4-(appoggio(g,n,i)?14:daGhiaccio(g,i)?5:0);const k=coda(g,i);return k?-k*2.4-3:0},
  presidio:(n,i)=>NAT[n].s==='AL'&&(LINEA.includes(i)||i==='wfvii')?.5:['wfhel','wfkak','wfsor'].includes(i)?.3:0,
  verso(g,n,i){const s=NAT[n].s,m=META[s].filter(j=>lato(g,j)!==s);return s==='AX'&&m.length?Math.max(0,7-lontano(m,i))*(g.cfg.victory==='cap'?1.5:1):0},
  foga:(g,n,i)=>NAT[n].s==='AX'&&LINEA.includes(i)?.85:1,
  // schermo
  freddo:i=>!R[i].sea,
  note(g,i){const o=[];if(R[i].sea)return o;
   if(LINEA.includes(i)&&lato(g,i)==='AL')o.push(['Linea Mannerheim',muro(g,i)?`chi difende lancia ${muro(g,i)===1?'1 dado':muro(g,i)+' dadi'} in più. Ogni attacco sovietico con almeno 3 artiglierie ne toglie 1 per sempre.`:'questo settore è distrutto: nessun dado in più.']);
   if(FORESTA.includes(i)){const k=coda(g,i);o.push(['Strada nella foresta',k?`colonna troppo lunga. Combattono solo ${testa(g)} unità sovietiche di terra, ${k===1?'1 resta':k+' restano'} in coda, e la Finlandia lancia 2 dadi in più.`:`qui combattono al massimo ${testa(g)} unità sovietiche di terra. Se sono di più, la Finlandia lancia 2 dadi in più.`])}
   const v=oltre(i)[0];if(v)o.push(['Strada di ghiaccio',gelato(g)?`si passa sul ghiaccio fino a ${NOMI[v]}, con 4 unità per ordine. Chi attacca solo dal ghiaccio lancia 2 dadi in meno.`:`dal round 4 si potrà passare sul ghiaccio fino a ${NOMI[v]}.`]);
   return o},
  stato(g){const C=FORESTA.filter(i=>coda(g,i)>0);return[
   ['Linea Mannerheim',LINEA.map(i=>`${R[i].n} ${lato(g,i)==='AX'?0:muro(g,i)}`).join(', ')+'. Sono i dadi in più per chi la difende.'],
   ['Colonne nella foresta',C.length>1?`${C.length} colonne sono troppo lunghe.`:C.length?`troppo lunga ${rg(C[0],'a')}.`:'nessuna colonna sovietica è troppo lunga.'],
   ['Strade di ghiaccio',gelato(g)?'aperte: Terijoki e Viipuri, Summa e Kotka, Rautu e Käkisalmi, Salmi e Sortavala.':`si aprono al round ${GELO}.`]]}}};
