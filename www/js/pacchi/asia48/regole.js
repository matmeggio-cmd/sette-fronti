// Le tre regole: guarnigioni isolate e ponte aereo, basi nelle campagne, moneta che si scioglie e governo a Taiwan.
export default ({R,IDS,NAT,ORDER,E,rg,lontano})=>{
 const NODI=['asnan','asbei','aschq','ascan'],LIMITE=2,VOLO=2,MAXB=3,LEVA=[2,2,2],TETTO=3,PARTENZA={asyim:2,asvib:0,asdab:2,asngh:2,aspah:2,asyom:2,asreh:1,asjil:1},SUD=['ashan','aslao','asann','asbir','asmal'],META={AX:['asbei','asnan','ashan'],AL:['asshi','asyan','asvib']};
 const lato=(g,i)=>NAT[g.reg[i].own]?.s||null,terra=IDS.filter(i=>!R[i].sea),CINA=terra.filter(i=>!R[i].isl&&(R[i].w==='MNA'||R[i].w==='MPL'));
 // territori cinesi dell’Occidente senza una strada amica fino a Pechino, Nanchino, Chongqing o Canton
 const memo=new Map(),chiave=g=>terra.map(i=>lato(g,i)==='AL'?1:0).join(''),taglio=k=>{let v=memo.get(k);if(!v){if(memo.size>4000)memo.clear();const p=new Set(terra.filter((i,j)=>k[j]==='1')),c=new Set(NODI.filter(i=>p.has(i))),q=[...c];while(q.length)for(const j of R[q.pop()].adj)if(p.has(j)&&!c.has(j)){c.add(j);q.push(j)}memo.set(k,v=new Set(CINA.filter(i=>p.has(i)&&!c.has(i))))}return v};
 const isolate=g=>[...taglio(chiave(g))].filter(i=>g.reg[i].own==='MNA');
 const passi=(a,b)=>{let f=[a],s=new Set(f);for(let d=0;d<=VOLO;d++){if(f.includes(b))return d;f=f.flatMap(i=>R[i].adj).filter(j=>!s.has(j)&&s.add(j))}return 9};
 // ogni aereo nazionalista rifornisce una città entro 2 regioni; prima le più preziose
 const ponte=g=>{const a=[],X=new Set(isolate(g));for(const i of terra)if(!X.has(i))for(const t of['bmb','tac','ftr'])for(let k=0;k<(E.units(g,i,'MNA')[t]||0);k++)if(!E.embattled(g,i))a.push(i);const o=new Set();
  for(const i of [...X].sort((x,y)=>R[y].sv*2+(R[y].vc?1:0)-R[x].sv*2-(R[x].vc?1:0))){const k=a.map((j,z)=>[passi(j,i),z]).filter(x=>x[0]<=VOLO).sort((x,y)=>y[0]-x[0])[0];if(k){a.splice(k[1],1);o.add(i)}}return o};
 // la guarnigione cambia parte: metà delle truppe passa al nemico, l’altra metà torna a casa
 const resa=(g,i)=>{const u={...E.units(g,i,'MNA')};let k=0;for(const t in u)if(u[t]>0){E.add(g,i,'MNA',t,-u[t]);const m=/^(inf|art|arm|mec)$/.test(t)?u[t]>>1:0;if(m){E.add(g,i,'MPL',t,m);k+=m}}E.capture(g,i,'MPL');delete g.sp.iso[i];E.log(g,`La guarnigione ${rg(i,'di')} cambia parte senza combattere: ${k===1?'1 unità passa':k+' unità passano'} alla Cina comunista.`,i)};
 const soli=(g,i)=>!ORDER.some(n=>n!=='MNA'&&NAT[n].s==='AL'&&E.cnt(E.units(g,i,n),'L'));
 const campagna=i=>!R[i].sea&&!R[i].vc,base=(g,i)=>lato(g,i)==='AX'?g.sp.bas?.[i]||0:0;
 const taiwan=g=>!!g.sp.tai&&lato(g,'astwn')==='AL'&&g.nat.MNA?.alive,tetto=g=>{if(taiwan(g)&&g.nat.MNA.zone>TETTO)g.nat.MNA.zone=TETTO};
 return{
  inizio:()=>({iso:{},bas:{...PARTENZA}}),
  round(g){const S=g.sp,M=g.nat.MNA;tetto(g);
   if(M?.alive){if(S.oro!==g.round){let k=0;for(const r of['oil','iron','mat']){const x=M[r]>>1;M[r]-=x;k+=x}if(k)E.log(g,`La moneta nazionalista si scioglie: ${k===1?'1 risorsa è svanita':k+' risorse sono svanite'}.`)}
    if(taiwan(g)){['oil','iron','mat'].forEach((r,j)=>M[r]+=LEVA[j]);E.log(g,'Dalla base di Taiwan arrivano 2 risorse di ogni tipo al governo nazionalista.','astwn')}}
   if(g.nat.MPL.alive){const A=ponte(g),n={};for(const i of isolate(g)){if(A.has(i)){n[i]=0;E.log(g,`Ponte aereo: gli aerei nazionalisti riforniscono ${rg(i)}.`,i);continue}n[i]=(S.iso[i]||0)+1}S.iso=n;
    for(const i in n)if(n[i]>=LIMITE&&soli(g,i)&&!E.embattled(g,i)&&g.reg[i].own==='MNA')resa(g,i)}
   for(const i of terra)if(campagna(i)&&lato(g,i)==='AX'&&!E.embattled(g,i)&&g.round>1){S.bas[i]=Math.min(MAXB,(S.bas[i]||0)+1)}
   if(g.round%2===0){const L=terra.filter(i=>base(g,i)>=MAXB&&!E.embattled(g,i)).sort((a,b)=>b in PARTENZA?1:-1);for(const i of L)E.add(g,i,g.reg[i].own,'inf',1);if(L.length)E.log(g,`Basi nelle campagne: ${L.length===1?'1 fanteria nuova':L.length+' fanterie nuove'} per il Blocco rivoluzionario.`,L[0])}},
  preso(g,i,n,old){delete g.sp.bas[i];delete g.sp.iso[i];if(i==='asnan'&&NAT[n].s==='AX'&&!g.sp.tai){g.sp.tai=g.round;E.log(g,lato(g,'astwn')==='AL'?'Nanchino è caduta: il governo nazionalista si trasferisce a Taiwan.':'Nanchino è caduta, e Taiwan non è più in mano al governo nazionalista.','astwn')}},
  // ogni attacco respinto logora comunque la base
  dopo(g,b){const i=b.reg;if(!b.sea&&b.att==='AL'&&!b.captured&&g.sp.bas[i]>0)g.sp.bas[i]--},
  bonus(g,b,give){if(!b.sea&&b.att==='AL'&&base(g,b.reg))give('AX',base(g,b.reg),'base nelle campagne')},
  fine(g){tetto(g);return null},
  isolate,ponte,base,resa,taiwan,
  // IA
  preda:(g,n,i)=>n==='MVM'&&i==='asbir'&&g.round>2,
  pregio(g,i){let v=0;if(CINA.includes(i)){const k=chiave(g),j=terra.indexOf(i),h=k.slice(0,j)+(k[j]==='1'?'0':'1')+k.slice(j+1);v+=Math.min(14,Math.abs(taglio(h).size-taglio(k).size)*4)}if(base(g,i)>1)v+=3;if(SUD.includes(i)&&lato(g,i)==='AL')v+=i==='ashan'?12:6;if(g.cfg.victory==='cap'&&lato(g,i)&&META[E.foe(lato(g,i))].includes(i))v+=12;return v},
  // una guarnigione che cederà al round dopo non va assalita: aspettare costa meno
  cauto:(g,n,i)=>NAT[n].s==='AX'&&g.sp.iso?.[i]===1&&g.reg[i].own==='MNA'&&soli(g,i)&&isolate(g).includes(i)&&!ponte(g).has(i),
  peso:(g,n,i)=>NAT[n].s==='AL'?base(g,i)*1.2:0,
  presidio:(n,i)=>NAT[n].cap===i?.5:META[E.foe(NAT[n].s)].includes(i)?.4:0,
  verso(g,n,i){if(n==='MNA'&&(i==='aslao'||i==='ashan'))return -60;if(n==='MVM'&&R[i].adj.includes('ashan')&&lato(g,'ashan')==='AL')return 12;const s=NAT[n].s,m=META[s].filter(j=>lato(g,j)!==s);return m.length?Math.max(0,6-lontano(m,i))*(g.cfg.victory==='cap'?2:.7):0},
  foga:(g,n,i)=>n==='MVM'?SUD.includes(i)?.65:.85:n==='MFR'?.85:n==='MUK'?.75:1,
  // schermo
  note(g,i){const o=[];
   if(g.reg[i].own==='MNA'&&isolate(g).includes(i)){const p=ponte(g).has(i);o.push(['Guarnigione isolata',p?'nessuna strada amica porta a Pechino, Nanchino, Chongqing o Canton, ma un aereo nazionalista la rifornisce: per ora resiste.':!soli(g,i)?'nessuna strada amica porta a Pechino, Nanchino, Chongqing o Canton. Le truppe alleate presenti le impediscono di cambiare parte.':`nessuna strada amica porta a Pechino, Nanchino, Chongqing o Canton. ${g.sp.iso[i]?'All’inizio del prossimo round':'Tra 2 round'} passa al nemico, se non arriva una strada o un aereo.`])}
   const b=base(g,i);if(b||campagna(i)&&lato(g,i)==='AX')o.push(['Base nelle campagne',`livello ${b} su ${MAXB}. ${b?`Chi la difende lancia ${b===1?'1 dado':b+' dadi'} in più. `:''}${b<MAXB?'Cresce di 1 a ogni round senza battaglie.':'Nei round pari nasce qui 1 fanteria.'}`]);
   if(i==='asnan'&&!g.sp.tai)o.push(['Sede del governo','qui si stampa moneta che perde valore: a inizio round, dopo gli incassi, la Cina nazionalista perde metà di tutte le sue risorse.']);
   if(i==='astwn')o.push(['L’isola',taiwan(g)?'il governo nazionalista è qui: riceve 2 risorse di ogni tipo a round, e il fronte interno non supera la zona Arancione.':g.sp.tai?'il governo nazionalista non ha più un’isola dove ripararsi.':'se cade Nanchino, il governo nazionalista si trasferisce qui.']);
   return o},
  stato(g){const a=isolate(g),p=ponte(g),B=terra.filter(i=>base(g,i)>0),N=a.map(i=>R[i].n).join(', ');return[
   ['Guarnigioni isolate',a.length?`${N}. Rifornite dal cielo: ${p.size}.`:'nessuna.'],
   ['Basi nelle campagne',`${B.length}, di cui ${B.filter(i=>base(g,i)>=MAXB).length} al livello 3.`],
   ['Governo nazionalista',taiwan(g)?`a Taiwan dal round ${g.sp.tai}.`:g.sp.tai?'senza più una sede.':'a Nanchino. La moneta perde valore a ogni round.']]}}};
