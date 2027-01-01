// Le tre regole: le fortezze affamate dall’assedio, i nodi ferroviari, la Repubblica dopo l’Impero.
export default ({R,NAT,ORDER,E,rg,uq,lontano})=>{
 const FORTI=['fppar','fpmet','fpbel'],MURA=4,ANELLO=3,FAME=2,NODI=['fpstr','fpnan','fpcha','fporl','fpdig','fpfra'],CITTA=['fpstr','fpmet','fpsed','fppar'],PERSE=2,LEVA=['fptou','fplio','fplil'],TRUPPE=3,SOLLIEVO=6,RITARDO=2,META={AX:['fppar','fporl','fpmet','fpstr'],AL:['fpfra','fpcol']};
 const lato=(g,i)=>g.reg[i].own==='NEU'?null:NAT[g.reg[i].own].s,vicini=i=>R[i].adj.filter(j=>!R[j].sea),stretta=(g,i)=>vicini(i).filter(j=>lato(g,j)!==lato(g,i)).length,assedio=(g,i)=>FORTI.includes(i)&&stretta(g,i)>=ANELLO;
 const truppe=(g,i,s)=>ORDER.reduce((k,n)=>k+(NAT[n].s===s?E.cnt(E.units(g,i,n),'L'):0),0);
 // per fame si arrendono prima i reparti più numerosi; le ridotte per ultime
 const resa=(g,i,k=FAME)=>{const s=lato(g,i);let v=0;while(v<k){const q=ORDER.filter(n=>NAT[n].s===s).flatMap(n=>Object.entries(E.units(g,i,n)).filter(([t,c])=>c>0&&t!=='bun'&&E.cnt({[t]:c},'L')).map(([t,c])=>[c,n,t])).sort((a,b)=>b[0]-a[0])[0];if(!q)break;E.add(g,i,q[1],q[2],-1);E.casual(g,q[1],q[2]);v++}return v};
 // una catena di territori amici, senza battaglie, fino a una capitale dello schieramento
 const collegato=(g,i)=>{const s=lato(g,i),ok=j=>!R[j].sea&&lato(g,j)===s&&!E.embattled(g,j);if(!s||!ok(i))return false;const v=new Set([i]),q=[i];for(const x of q){if(ORDER.some(n=>NAT[n].s===s&&NAT[n].cap===x))return true;for(const j of R[x].adj)if(!v.has(j)&&ok(j)){v.add(j);q.push(j)}}return false};
 const perse=g=>CITTA.filter(i=>lato(g,i)==='AX').length;
 // la strada di Parigi: prima la cintura, poi la città; il sud aspetta che Parigi cada
 const CINTURA=vicini('fppar'),STRADA=['fpstr','fpvos','fpnan','fpver','fpsed','fpcha','fpsoi','fplan'],SUD=['fpbes','fpdig','fplio','fpnev','fpbou'];
 const aperta=g=>g.cfg.victory!=='sera'&&lato(g,'fppar')==='AL',mira=g=>assedio(g,'fppar')?['fppar']:CINTURA.filter(i=>lato(g,i)==='AL');
 return{
  inizio:()=>({}),
  ordini:(g,n)=>g.round===1&&NAT[n].s==='AL'?RITARDO:0,
  round(g){
   for(const i of FORTI)if(assedio(g,i)){const k=resa(g,i);if(k)E.log(g,`Assedio ${rg(i,'di')}: ${k===1?'1 unità si arrende':k+' unità si arrendono'} per fame.`,i)}
   if(g.round%2===0){const p={AX:0,AL:0};for(const i of NODI)if(collegato(g,i)){E.add(g,i,g.reg[i].own,'inf',1);p[lato(g,i)]++}
    E.log(g,`Riservisti in treno ai nodi ferroviari: ${p.AX} per i tedeschi, ${p.AL} per i francesi.`)}},
  preso(g,i,n){if(g.sp.rep||NAT[n].s!=='AX'||!CITTA.includes(i)||perse(g)<PERSE)return;g.sp.rep=g.round;for(const m of ORDER)if(NAT[m].s==='AL'&&g.nat[m].alive)g.nat[m].stress-=Math.min(SOLLIEVO,g.nat[m].stress);
   const L=LEVA.filter(j=>lato(g,j)==='AL');for(const j of L)E.add(g,j,g.reg[j].own,'inf',TRUPPE);E.log(g,'L’Impero cade: a Parigi nasce la Repubblica, e la guerra continua.',i);for(const j of L)E.log(g,`La Repubblica chiama alle armi: ${uq('inf',TRUPPE)} ${rg(j,'a')}.`,j)},
  bonus(g,b,give){if(b.sea||!FORTI.includes(b.reg)||!b.att)return;give(E.foe(b.att),MURA,'fortezza')},
  chiuso:assedio,assedio,resa,
  // IA
  pregio:(g,i)=>(NODI.includes(i)?4:0)+(FORTI.some(f=>lato(g,f)!==lato(g,i)&&R[f].adj.includes(i))||FORTI.some(f=>R[f].adj.includes(i)&&stretta(g,f)>=ANELLO-1)?3:0)+(g.cfg.victory==='cap'&&META[E.foe(lato(g,i)||'AX')].includes(i)?10:lato(g,i)==='AL'&&(R[i].adj.includes('fppar')||R[i].adj.includes('fporl'))?5:0)+(aperta(g)&&lato(g,i)==='AL'?STRADA.includes(i)?9:CINTURA.includes(i)?6:i==='fppar'&&assedio(g,i)?14:SUD.includes(i)?-5:0:0),
  peso:(g,n,i)=>FORTI.includes(i)&&lato(g,i)!==NAT[n].s?7:0,
  presidio:(n,i)=>META[E.foe(NAT[n].s)].includes(i)?.5:0,
  guarnigione:(g,n,i)=>aperta(g)&&NAT[n].s==='AL'?{fpcha:8,fppar:8,fporl:3}[i]||0:0,
  verso(g,n,i){if(aperta(g)){if(NAT[n].s==='AX')return Math.max(0,7-lontano(mira(g),i))*6;if(i==='fpmet'&&truppe(g,i,'AL')>16)return -400}const s=NAT[n].s,m=META[s].filter(j=>lato(g,j)!==s);return m.length?Math.max(0,6-lontano(m,i))*(g.cfg.victory==='cap'?2:1):0},
  foga:(g,n,i)=>aperta(g)&&NAT[n].s==='AX'&&lato(g,i)==='AL'&&(i==='fppar'?assedio(g,i):STRADA.includes(i)||CINTURA.includes(i)||SUD.includes(i))?(SUD.includes(i)?1.7:.75):FORTI.includes(i)&&assedio(g,i)&&lato(g,i)!==NAT[n].s&&g.round>5?.8:1,
  // schermo
  note(g,i){const o=[];
   if(FORTI.includes(i)){const k=stretta(g,i);o.push(['Fortezza',assedio(g,i)?'assediata. Chi la difende lancia 4 dadi in più, ma non rende nulla, non riceve truppe nuove e perde 2 unità a ogni round.':`chi la difende lancia 4 dadi in più. ${k===1?'1 territorio vicino è nemico':k+' territori vicini sono nemici'}: con 3 comincia l’assedio.`])}
   if(NODI.includes(i))o.push(['Nodo ferroviario',collegato(g,i)?'nei round pari arriva qui 1 fanteria in treno.':'isolato: nessuna strada amica lo unisce a una capitale, e i treni non arrivano.']);
   if(CITTA.includes(i)&&!g.sp.rep)o.push(['L’Impero',`se la Francia perde ${perse(g)?'un’altra città':'due città'} tra Strasburgo, Metz, Sedan e Parigi, nasce la Repubblica con truppe nuove.`]);
   return o},
  stato(g){const a=FORTI.filter(i=>assedio(g,i)),p={AX:0,AL:0};for(const i of NODI)if(collegato(g,i))p[lato(g,i)]++;return[
   ['Fortezze',a.length?`sotto assedio: ${a.map(i=>R[i].n).join(', ')}.`:'nessuna è assediata.'],
   ['Nodi ferroviari',`${p.AX} ai tedeschi, ${p.AL} ai francesi. I treni arrivano nei round pari.`],
   ['L’Impero',g.sp.rep?`è caduto al round ${g.sp.rep}. Combatte la Repubblica.`:`regge ancora. Città perdute: ${perse(g)} su 2.`]]}}};
