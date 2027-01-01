// Tre regole della guerra delle due rose: il re prigioniero, Warwick creatore di re, i nobili alla finestra.
export default ({R,IDS,NAT,U,ORDER,E,rg,Up})=>{
 const LONDRA='rslon',CALAIS='rscal',CAPO={AL:'EYO',AX:'ELA'},CASA={AL:'Casa di York',AX:'Casa di Lancaster'},SBARCO={AL:'rsken',AX:'rsdev'},STENDARDO=2,RENDITA=[2,0,2],CORONA=4,LIVREA=2,SCONTRO=4,INIZIO='rsoxf',DAL=3,CASTELLI=['rsshr','rsnhp'];
 const NOBILI={rsche:'Stanley',rsbed:'Grey',rsnor:'Mowbray'};
 const lato=(g,i)=>g.reg[i].own==='NEU'?null:NAT[g.reg[i].own].s,terra=(g,i,q)=>ORDER.reduce((s,n)=>s+(NAT[n].s===q?E.cnt(E.units(g,i,n),'L'):0),0);
 const re=g=>g.sp.re||INIZIO,tiene=g=>lato(g,re(g)),patto=g=>(g.sp.pat||0)>=g.round,warwick=g=>patto(g)?'AX':E.foe(tiene(g)||'AX'),rosso=(g,q)=>LIVREA+(lato(g,CALAIS)===q?1:0);
 const vicini=i=>R[i].adj.filter(j=>!R[j].sea),aspetta=(g,i)=>NOBILI[i]&&g.reg[i].own==='NEU'&&!g.reg[i].nside;
 // dove andrà il re al prossimo round, se niente cambia
 const fronte=(g,i,q)=>vicini(i).some(j=>lato(g,j)===E.foe(q));
 const meta=g=>{const i=re(g),q=lato(g,i);if(!q||E.embattled(g,i))return i;let m=i,k=fronte(g,i,q)?terra(g,i,q):0;for(const j of vicini(i).filter(j=>lato(g,j)===q&&!E.embattled(g,j)&&fronte(g,j,q)).sort())if(terra(g,j,q)>k){m=j;k=terra(g,j,q)}return m};
 // chi può incoronare: York con Londra, Lancaster con Londra o con i due castelli della famiglia York
 const SEDI={AL:[[LONDRA]],AX:[[LONDRA],CASTELLI]},chiave=i=>i===LONDRA||CASTELLI.includes(i),sede=(g,q)=>SEDI[q].find(L=>L.every(i=>lato(g,i)===q));
 const incorona=g=>{const q=tiene(g),L=q&&sede(g,q);return L&&![...L,re(g)].some(i=>E.embattled(g,i))?q:null};
 const corsa=g=>tiene(g)&&sede(g,tiene(g)),posta=(g,i)=>i===re(g)||(corsa(g)||[]).includes(i),cerca=(g,q,i)=>tiene(g)===q&&lato(g,i)!==q&&SEDI[q].some(L=>L.includes(i));
 const sceglie=(g,i,q,da)=>{const n=da&&g.nat[da]?.alive?da:ORDER.find(n=>NAT[n].s===q&&g.nat[n].alive);if(!n)return;const u=g.reg[i].u.NEU||{};let k=0;for(const t in u){E.add(g,i,n,t,u[t]);k+=u[t]}delete g.reg[i].u.NEU;g.reg[i].own=n;(g.sp.nob=g.sp.nob||{})[i]=g.round;
  E.log(g,`${NOBILI[i]} ha visto chi vince: ${rg(i)} passa alla ${CASA[q]} con ${k===1?'1 unità':k+' unità'}.`,i)};
 return{
  inizio:()=>({re:INIZIO,cor:null,war:'AL',nob:{}}),
  round(g){if(g.round<2)return;const m=meta(g);if(m!==re(g)){g.sp.re=m;E.log(g,`Re Enrico raggiunge l’esercito ${rg(m,'in')}.`,m)}
   const q=warwick(g),i=SBARCO[q];if(q!==g.sp.war){g.sp.war=q;E.log(g,`Warwick cambia parte: ora sta con la ${CASA[q]}.`)}
   if(lato(g,i)===q&&!E.embattled(g,i)){const k=rosso(g,q);E.add(g,i,g.reg[i].own,'inf',k);(g.sp.arr=g.sp.arr||{})[g.round]=k;E.log(g,`Warwick sbarca ${rg(i,'in')}: ${k} reparti di fanti per la ${CASA[q]}.`,i)}
   else E.log(g,`Warwick non può sbarcare ${rg(i,'in')}: il porto non è sicuro.`,i)},
  oltremare:(g,n)=>{const q=tiene(g);return q&&CAPO[q]===n?RENDITA:null},
  bonus(g,b,give){if(b.sea||b.reg!==re(g))return;const q=tiene(g);if(q&&b.B[q].length)give(q,STENDARDO,'il re è con noi')},
  // chi resta padrone del campo contro almeno 4 unità convince i nobili vicini
  dopo(g,b){if(b.type!=='land')return;const L=q=>b.B[q].filter(x=>U[x.t].k==='L'),v=q=>L(q).filter(x=>!x.dead&&!x.esc).length,a=v('AL'),l=v('AX');if(!a===!l)return;const w=a?'AL':'AX';if(L(E.foe(w)).length<SCONTRO)return;
   const n=L(w).find(x=>!x.dead)?.n;for(const i of vicini(b.reg))if(aspetta(g,i))sceglie(g,i,w,n)},
  preso(g,i,n,old){if(i!==re(g)||old==='NEU'||NAT[old].s===NAT[n].s)return;g.sp.cor=null;(g.sp.cat=g.sp.cat||[]).push([g.round,NAT[n].s]);E.log(g,`Re Enrico è prigioniero! Ora è nelle mani della ${CASA[NAT[n].s]}.`,i)},
  fine(g){if(g.round<DAL)return null;const q=incorona(g),c=g.sp.cor;if(!q){g.sp.cor=null;return null}g.sp.cor=[q,c?.[0]===q?c[1]+1:1];if(g.sp.cor[1]>=CORONA)return{w:q,why:'incoronazione a Westminster'};E.log(g,`La ${CASA[q]} prepara l’incoronazione: ancora ${CORONA-g.sp.cor[1]} round così e vince la guerra.`,re(g));return null},
  // IA: chi ha il re cerca Londra, chi non lo ha lo insegue; se il nemico sta per incoronarlo si rischia di più
  pregio:(g,i)=>(i===re(g)?14:0)+(corsa(g)&&posta(g,i)?12:0)+(tiene(g)&&cerca(g,tiene(g),i)?10:0)+(i===LONDRA?6:i===SBARCO.AL||i===SBARCO.AX?3:i===CALAIS?2:0),
  peso:(g,n,i)=>i===re(g)&&tiene(g)!==NAT[n].s?2.500:0,
  presidio:(n,i)=>i===LONDRA?.7:i===SBARCO[NAT[n].s]?.4:0,
  verso(g,n,i){const q=NAT[n].s;return tiene(g)!==q&&vicini(re(g)).includes(i)?8:vicini(i).some(j=>cerca(g,q,j)||tiene(g)!==q&&lato(g,j)!==q&&corsa(g)&&posta(g,j))?6:lato(g,LONDRA)!==q&&vicini(LONDRA).includes(i)?3:0},
  foga:(g,n,i)=>corsa(g)&&tiene(g)!==NAT[n].s&&posta(g,i)?.65:i===re(g)&&tiene(g)!==NAT[n].s||cerca(g,NAT[n].s,i)?.8:1,
  // schermo
  note(g,i){const o=[],q=tiene(g);
   if(i===re(g)&&q){const m=meta(g);o.push(['Re Enrico',`è qui, con la ${CASA[q]}. Chi lo tiene lancia 2 dadi in più in questo territorio. ${m===i?'Al prossimo round resta qui, se nulla cambia.':`Al prossimo round va ${rg(m,'in')}, se nulla cambia.`}`])}
   else if(meta(g)===i)o.push(['Re Enrico',`arriva qui al prossimo round, se questo resta l’esercito più forte.`]);
   if(i===LONDRA)o.push(['Westminster',`dal round ${DAL}, chi tiene insieme il re e Londra alla fine di ${CORONA} round di fila vince la guerra.`]);
   if(CASTELLI.includes(i))o.push(['Castello degli York',`dal round ${DAL}, se la Casa di Lancaster tiene il re, lo Shropshire e il Northamptonshire alla fine di ${CORONA} round di fila, vince la guerra.`]);
   for(const s of['AL','AX'])if(i===SBARCO[s])o.push(['Porto di Warwick',warwick(g)===s?`a ogni round sbarcano qui ${rosso(g,s)} reparti di fanti, finché il territorio è della ${CASA[s]}.`:`Warwick sbarca qui quando sta con la ${CASA[s]}.`]);
   if(i===CALAIS)o.push(['La guarnigione di Warwick','lo schieramento di Warwick riceve 1 reparto di fanti in più a round, se tiene Calais.']);
   if(aspetta(g,i))o.push([`${NOBILI[i]}, nobile alla finestra`,`si unisce al primo che vince una battaglia contro almeno ${SCONTRO} unità di terra in un territorio confinante. Se lo attacchi, passa al nemico.`]);
   return o},
  stato(g){const q=tiene(g),c=g.sp.cor,w=warwick(g),i=SBARCO[w],n=Object.keys(NOBILI).filter(i=>aspetta(g,i));return[
   ['Re Enrico',q?`è ${rg(re(g),'in')}, con la ${CASA[q]}. ${c?`Ancora ${CORONA-c[1]} round così e la guerra è vinta.`:sede(g,q)?`Tutto è pronto per l’incoronazione: il conto comincia dal round ${DAL}.`:q==='AL'?'Per l’incoronazione manca Londra.':'Per l’incoronazione serve Londra, oppure servono insieme Shropshire e Northamptonshire.'}`:'nessuno sa dove sia.'],
   ['Warwick',`sta con la ${CASA[w]}. ${lato(g,i)===w?`Al prossimo round sbarca ${rg(i,'in')} con ${rosso(g,w)} reparti di fanti.`:`Non può sbarcare ${rg(i,'in')}, che è in mano nemica.`}`],
   ['Nobili alla finestra',n.length?`${n.map(i=>NOBILI[i]).join(', ')}: ${n.length===1?'aspetta':'aspettano'} di vedere chi vince.`:'hanno scelto tutti.']]}}};
