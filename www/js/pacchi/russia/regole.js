// Le tre regole: i treni blindati sulle grandi linee, le rivolte contadine, i soldati che cambiano bandiera.
export default ({R,NAT,ORDER,U,E,na,nv,rg,uq,Up})=>{
 const LINEE=[['Transiberiana',['rvmos','rvtam','rvsar','rvsam','rvufa','rvcel','rvoms','rvtom']],['Linea del Nord',['rvpie','rvvol','rvvja','rvper','rvekb','rvoms']],['Linea del Sud',['rvmos','rvorl','rvcha','rvdon','rvros','rvsta']],['Linea dell’Ovest',['rvmos','rvsmo','rvmin','rvbre','rvvar']]],
  CAMPAGNE=['rvtam','rvsam','rvkaz','rvvor','rvkie','rvode','rvufa','rvorb','rvsta','rvleo','rvtom','rvcel'],RUSSI=['LMO','LPI','LDE','LKO'],TRENI=3,DAL=2,VERDI=2,OGNI=3,ARRUOLA=2;
 const lato=(g,i)=>g.reg[i].own==='NEU'?null:NAT[g.reg[i].own].s,conta=(g,i,s,f)=>ORDER.reduce((k,n)=>k+(NAT[n].s===s?f(E.units(g,i,n)):0),0);
 const linee=i=>LINEE.filter(l=>l[1].includes(i)),vicine=i=>[...new Set(linee(i).flatMap(([,l])=>{const k=l.indexOf(i);return[l[k-1],l[k+1]].filter(Boolean)}))];
 const treni=(g,i,s)=>Math.min(TRENI,vicine(i).filter(j=>lato(g,j)===s&&!E.embattled(g,j)&&g.sab!==j).reduce((k,j)=>k+conta(g,j,s,u=>u.htk||0),0));
 const vuota=(g,i)=>Object.values(g.reg[i].u).every(u=>!E.cnt(u)),inquieta=(g,i)=>CAMPAGNE.includes(i)&&lato(g,i)&&vuota(g,i);
 const capo=(g,i,s)=>RUSSI.filter(n=>NAT[n].s===s&&g.nat[n]?.alive).map(n=>[n,E.cnt(E.units(g,i,n),'L')]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1])[0]?.[0];
 return{
  inizio:()=>({}),
  round(g){if(g.round<DAL)return;for(const s of['AX','AL']){const L=CAMPAGNE.filter(i=>lato(g,i)===s&&inquieta(g,i));if(!L.length)continue;const i=L[(Math.abs(g.seed||0)+g.round)%L.length],r=g.reg[i];r.own='NEU';delete r.nside;r.u={NEU:{inf:VERDI}};g.sp.riv=(g.sp.riv||0)+1;E.log(g,`Rivolta contadina ${rg(i,'in')}: il territorio, rimasto senza truppe, non obbedisce più a nessuno.`,i)}},
  bonus(g,b,give){if(b.sea)return;for(const s of['AX','AL']){const k=b.B[s].length?treni(g,b.reg,s):0;if(k)give(s,k,'treni blindati sulla linea')}},
  dopo(g,b){if(b.sea)return;const i=b.reg,l=['AX','AL'].filter(s=>conta(g,i,s,u=>E.cnt(u,'L'))>0);if(l.length!==1)return;const s=l[0],p=b.B[E.foe(s)].filter(x=>x.dead&&x.t==='inf'&&RUSSI.includes(x.n)).length,k=Math.min(ARRUOLA,Math.floor(p/OGNI)),n=capo(g,i,s);if(!k||!n)return;
   E.add(g,i,n,'inf',k);g.sp.ban=(g.sp.ban||0)+k;E.log(g,`Cambiano bandiera ${rg(i,'in')}: ${uq('inf',k)} ${k===1?'passa':'passano'} ${na(n,'a')}.`,i)},
  // IA
  preda:(g,n,i)=>CAMPAGNE.includes(i)&&(g.sp.riv||0)>0&&g.reg[i].u.NEU?.inf===VERDI&&R[i].adj.some(j=>g.reg[j].own===n)||i==='rvmac'&&['LDE','LMO'].includes(n)&&g.round>1||i==='rvcau'&&n==='LDE'&&g.round>3||i==='rvest'&&n==='LPI'&&g.round>4,
  pregio:(g,i)=>linee(i).length?1:0,
  peso(g,n,i){const s=NAT[n].s;return treni(g,i,E.foe(s))-treni(g,i,s)},
  guarnigione:(g,n,i)=>CAMPAGNE.includes(i)?1:0,
  // schermo
  note(g,i){const o=[],l=linee(i);
   if(l.length){const a=treni(g,i,'AX'),b=treni(g,i,'AL'),d=k=>k===1?'1 dado':k+' dadi';o.push([l.map(x=>x[0]).join(', '),(a||b)?`${a?`i treni blindati vicini danno ai Rossi ${d(a)} in più.`:''}${a&&b?' ':''}${b?`${a?'A':'a'}i Bianchi i treni blindati vicini danno ${d(b)} in più.`:''}`:'un treno blindato in una stazione vicina della linea darebbe qui 1 dado in più.'])}
   if(CAMPAGNE.includes(i)&&lato(g,i))o.push(['Campagna inquieta',inquieta(g,i)?'non ci sono truppe: all’inizio del prossimo round i contadini possono insorgere.':'finché c’è almeno 1 unità, i contadini non insorgono.']);
   if(CAMPAGNE.includes(i)&&!lato(g,i))o.push(['Contadini in rivolta','non obbediscono né ai Rossi né ai Bianchi. Chi entra con le armi riceve 1 punto di stress.']);
   if(i==='rvmac'&&!lato(g,i))o.push(['L’esercito di Machno','contadini anarchici armati: non stanno con i Rossi né con i Bianchi.']);
   return o},
  stato(g){const k=s=>ORDER.reduce((x,n)=>x+(NAT[n].s===s?[...new Set(LINEE.flatMap(l=>l[1]))].reduce((y,i)=>y+(E.units(g,i,n).htk||0),0):0),0),q=['AX','AL'].map(s=>CAMPAGNE.filter(i=>lato(g,i)===s&&inquieta(g,i)).length),r=CAMPAGNE.filter(i=>!lato(g,i)).length;return[
   ['Treni blindati',`sulle grandi linee ce ne sono ${k('AX')} dei Rossi e ${k('AL')} dei Bianchi.`],
   ['Rivolte contadine',`${r===1?'1 territorio in rivolta':r+' territori in rivolta'}. Campagne senza truppe: ${q[0]} dei Rossi, ${q[1]} dei Bianchi.`],
   ['Cambiare bandiera',g.sp.ban===1?'finora 1 fanteria ha cambiato parte.':`finora ${g.sp.ban||0} fanterie hanno cambiato parte.`]]}}};
