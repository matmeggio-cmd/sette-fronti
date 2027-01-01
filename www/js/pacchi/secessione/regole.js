// Le tre regole: il blocco navale, il Mississippi, il Kentucky neutrale.
export default ({R,IDS,NAT,ORDER,U,E,na,rg,Up})=>{
 // porto -> mare da cui si chiude
 const PORTI={cwnor:'cwsch',cwwil:'cwsha',cwcha:'cwsca',cwsav:'cwsca',cwmob:'cwsge',cwnol:'cwsgc',cwgal:'cwsgt'},FIUME=['cwfal','cwfba'],CHIAVI=['cwmem','cwvic','cwnol'],OVEST=['cwark','cwshr','cwgal','cwtex','cwokl','cwmow'],KY=['cwlou','cwpad'],SCELTA=4,RIVA=2,MILIZIA=3;
 const lato=(g,i)=>g.reg[i].own==='NEU'?null:NAT[g.reg[i].own].s,navi=(g,m,s)=>ORDER.reduce((k,n)=>k+(NAT[n].s===s?E.cnt(E.units(g,m,n),'N'):0),0),padrone=(g,m)=>{const a=navi(g,m,'AX'),l=navi(g,m,'AL');return a&&!l?'AX':l&&!a?'AL':null};
 const sudista=(g,i)=>lato(g,i)==='AL'&&!E.embattled(g,i),chiusoAlMare=(g,i)=>padrone(g,PORTI[i])==='AX',aperto=(g,i)=>sudista(g,i)&&!chiusoAlMare(g,i),aperti=g=>Object.keys(PORTI).filter(i=>aperto(g,i));
 const rive=(g,i)=>FIUME.filter(m=>R[m].adj.includes(i)),sponda=(g,i)=>{const p=new Set(rive(g,i).map(m=>padrone(g,m)).filter(Boolean));return p.size===1?[...p][0]:null},tagliato=g=>CHIAVI.every(i=>lato(g,i)==='AX'),isolato=(g,i)=>OVEST.includes(i)&&lato(g,i)==='AL'&&tagliato(g);
 const vicino={AX:'TOV',AL:'TTE'},passa=(g,i,s)=>{const r=g.reg[i],n=[vicino[s],...ORDER].find(n=>NAT[n].s===s&&g.nat[n].alive);if(!n)return null;for(const t in r.u.NEU||{})E.add(g,i,n,t,r.u.NEU[t]);delete r.u.NEU;delete r.nside;r.own=n;return n};
 const neutro=(g,i)=>g.reg[i].own==='NEU'&&!g.reg[i].nside;
 const nord=m=>!m||m===4;
 return{
  // mossa: quando e chi tra i giocatori dell’IA rompe la neutralità del Kentucky; cambia a ogni partita (0 e 4: il Nord, 5: nessuno)
  inizio:g=>({mossa:Math.abs(g.seed||0)%6}),
  round(g){if(g.round!==SCELTA)return;const L=KY.filter(i=>neutro(g,i));if(L.length<2)return;for(const i of L)passa(g,i,'AX');g.sp.ky='AX';E.log(g,'Il Kentucky ha scelto: si unisce all’Unione con le sue truppe.','cwlou')},
  preso(g,i,n,old){if(old==='NEU'&&KY.includes(i)){const j=KY.find(j=>j!==i);if(g.reg[j].own==='NEU'){const m=passa(g,j,E.foe(NAT[n].s));if(m){E.add(g,j,m,'inf',MILIZIA);g.sp.ky=NAT[m].s;E.log(g,`Il Kentucky è stato invaso: ${rg(j)} si schiera con ${na(m)}, e accorrono 3 fanterie.`,j)}}}
   if(CHIAVI.includes(i)){const t=tagliato(g);if(t&&!g.sp.tag){E.log(g,'Il Mississippi è dell’Unione: la Confederazione è divisa in due.',i)}else if(!t&&g.sp.tag)E.log(g,'Il Mississippi non è più chiuso: la Confederazione è di nuovo unita.',i);g.sp.tag=t?1:0}},
  bonus(g,b,give){const s=!b.sea&&sponda(g,b.reg);if(s&&b.B[s].some(x=>U[x.t].k==='L'))give(s,RIVA,'cannoniere sul fiume')},
  chiuso:isolato,
  oltremare(g,n){if(NAT[n].s!=='AL')return null;const k=aperti(g).filter(i=>g.reg[i].own===n).length;return[k,k,0]},
  // IA
  preda(g,n,i){if(!KY.includes(i))return false;if(g.sp.ky)return true;const m=g.sp.mossa??1;return i==='cwpad'&&(NAT[n].s==='AX'?nord(m)&&g.round>1:m&&m<4&&g.round>=m)},
  pregio:(g,i)=>neutro(g,i)?12:CHIAVI.includes(i)?4:PORTI[i]?2:0,
  foga:(g,n,i)=>NAT[n].s==='AX'&&KY.includes(i)&&g.round<SCELTA&&nord(g.sp.mossa??1)?.55:1,
  peso(g,n,i){const s=sponda(g,i);return s?s===NAT[n].s?-3:3:0},
  rotta(g,n,m){const s=NAT[n].s;if(FIUME.includes(m))return s==='AX'?3:2;const p=Object.keys(PORTI).filter(i=>PORTI[i]===m&&sudista(g,i)).length;if(!p)return 0;const mie=navi(g,m,'AX');return s==='AX'?(mie&&!E.cnt(E.units(g,m,n),'N')?1:4+p*2):p},
  // schermo
  note(g,i){const o=[];
   if(PORTI[i]&&lato(g,i)==='AL')o.push(['Il blocco navale',chiusoAlMare(g,i)?'porto chiuso dalle navi dell’Unione. Non arriva nulla dal mare.':'porto aperto, rende 1 moneta e 1 ferro a round. Una nave da guerra dell’Unione al largo lo chiude.']);
   if(!R[i].sea&&rive(g,i).length){const s=sponda(g,i);o.push(['Il Mississippi',s==='AX'?'le navi dell’Unione controllano il fiume. Qui l’Unione lancia 2 dadi in più.':s?'le navi confederate controllano il fiume. Qui la Confederazione lancia 2 dadi in più.':'nessuno controlla il fiume. Chi ci riesce lancia qui 2 dadi in più.'])}
   if(OVEST.includes(i)&&lato(g,i)==='AL')o.push(['Oltre il fiume',tagliato(g)?'tagliato fuori. Non rende nulla e non riceve truppe nuove.':'resta collegato finché la Confederazione tiene Memphis, Vicksburg o New Orleans.']);
   if(KY.includes(i)&&neutro(g,i))o.push(['Kentucky neutrale','chi invade una metà spinge l’altra verso il nemico, con 3 fanterie in più. Se nessuno lo tocca, al round 4 si unisce all’Unione.']);
   return o},
  stato(g){const k=aperti(g).length,c=CHIAVI.filter(i=>lato(g,i)==='AX').length;return[
   ['Il blocco navale',k===1?'1 porto confederato aperto su 7.':k?`${k} porti confederati aperti su 7.`:'nessun porto confederato aperto.'],
   ['Il Mississippi',c===3?'è tutto dell’Unione. La Confederazione è divisa in due.':`l’Unione tiene ${c} delle 3 città del fiume.`],
   ['Kentucky',KY.every(i=>neutro(g,i))?'è neutrale. Al round 4 sceglierà l’Unione.':g.sp.ky==='AX'?'si è schierato con l’Unione.':g.sp.ky==='AL'?'si è schierato con la Confederazione.':'è un campo di battaglia.']]}}};
