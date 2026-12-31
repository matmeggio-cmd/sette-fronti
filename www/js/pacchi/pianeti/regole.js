// Le tre regole del Faro: i portali che girano, il raggio che spazza lo spazio, gli scudi planetari.
export default ({R,IDS,NAT,U,ORDER,E,na,rg,Up})=>{
 const PORTALI=['piarv','piarn','piarr','piarb'],COPPIE=[[['piarv','piarb'],['piarn','piarr']],[['piarv','piarn'],['piarr','piarb']],[['piarv','piarr'],['piarn','piarb']]];
 // le sei zone in senso orario: il raggio ne illumina due opposte e a ogni round avanza di una
 const ZONE=['piorb','pighi','piamb','pirot','piqui','pivuo'],DADI={raggio:3,scudo:4};
 const SCUDI=[['picup','AL',['pisol','piarv','piser','pimus','pirad','pilin'],'Smeralda',0],['pigen','AX',['picas','piarr','pidun','pivet','picvi','piven'],'Ocra',8]];
 const lato=(g,i)=>g.reg[i].own==='NEU'?null:NAT[g.reg[i].own].s;
 const meta=(i,r)=>{for(const [a,b] of COPPIE[r%3]){if(a===i)return b;if(b===i)return a}return null};
 const luce=(g,r=g.round)=>g.sp?.buio===r?[]:[ZONE[(r-1)%3],ZONE[(r-1)%3+3]];
 const scudo=(g,i)=>SCUDI.find(([gen,s,L])=>L.includes(i)&&lato(g,gen)===s);
 const due=(a,b)=>`${R[a].n} e ${R[b].n}`;
 return{
  inizio:()=>({}),
  round(g){const [a,b]=luce(g);if(a)E.log(g,`Il raggio del Faro illumina ${rg(a)} e ${rg(b)}: chi sbarca da lì lancia 3 dadi in meno.`,a);
   E.log(g,`Portali aperti: ${COPPIE[g.round%3].map(([a,b])=>due(a,b)).join('; ')}.`,COPPIE[g.round%3][0][0])},
  // scudo e raggio non si sommano: conta il più forte
  bonus(g,b,give){if(b.sea||!b.att)return;const da=Object.keys(g.landed?.[b.reg]||{});if(!da.length)return;const s=scudo(g,b.reg);
   if(s&&s[1]!==b.att)give(b.att,-DADI.scudo,'scudo planetario');else if(da.some(z=>luce(g).includes(z)))give(b.att,-DADI.raggio,'raggio del Faro')},
  preso(g,i,n,old){const s=SCUDI.find(x=>x[0]===i);if(!s)return;const q=NAT[n].s,p=old&&old!=='NEU'?NAT[old]?.s:null;
   if(p===s[1]&&q!==s[1])E.log(g,`Lo scudo di ${s[3]} si spegne: ora si può sbarcare senza svantaggi.`,i);else if(q===s[1]&&p!==s[1])E.log(g,`Lo scudo di ${s[3]} si riaccende.`,i)},
  largaGalleria:8,
  gallerie:(g,n,i)=>{const j=meta(i,g.round);return j?[j]:[]},
  // IA
  pregio:(g,i)=>i==='pilan'?6:PORTALI.includes(i)?4:SCUDI.some(s=>s[0]===i)?9:0,
  peso:(g,n,i)=>{const s=scudo(g,i);if(!s||s[1]===NAT[n].s)return 0;return R[i].adj.some(j=>!R[j].sea&&lato(g,j)===NAT[n].s)||PORTALI.includes(i)&&lato(g,meta(i,g.round))===NAT[n].s?0:4},
  preda:(g,n,i)=>i==='pilan',
  presidio:(n,i)=>PORTALI.includes(i)?.45:SCUDI.some(s=>s[0]===i&&s[1]===NAT[n].s)?.4:0,
  verso:(g,n,i)=>PORTALI.includes(i)?2:['pialb','piomb','pilan'].includes(i)?2:0,
  rotta:(g,n,z)=>luce(g,g.round+1).includes(z)?-2:0,
  // schermo
  note(g,i){const o=[];
   if(PORTALI.includes(i)){const j=meta(i,g.round),k=meta(i,g.round+1);o.push(['Portale',`in questo round porta ${rg(j,'a')}, nel prossimo ${rg(k,'a')}. Lo attraversano fino a 8 unità di terra per ordine.`])}
   const s=scudo(g,i),x=SCUDI.find(s=>s[2].includes(i)),y=SCUDI.find(s=>s[0]===i);
   if(x)o.push(s?['Scudo planetario',`chi sbarca qui dallo spazio lancia 4 dadi in meno. Si spegne conquistando ${rg(x[0])}. Portali e capsule lo aggirano.`]:['Scudo spento',`${rg(x[0]).replace(/^./,c=>c.toUpperCase())} è in mano nemica: qui si sbarca senza svantaggi.`]);
   if(y)o.push(['Generatore',`tiene acceso lo scudo di ${y[3]}, finché resta ${y[1]==='AX'?'al Patto dell’Eclisse':'alla Lega del Faro'}.`]);
   if(R[i].sea)o.push(luce(g).includes(i)?['Raggio del Faro','è qui adesso. Chi sbarca da questa zona lancia 3 dadi in meno.']:luce(g,g.round+1).includes(i)?['Raggio del Faro','arriva qui nel prossimo round.']:['Raggio del Faro','questa zona è in ombra, anche nel prossimo round.']);
   return o},
  stato(g){const [a,b]=luce(g),d=luce(g,g.round+1);return[
   ['Portali',`${COPPIE[g.round%3].map(([a,b])=>due(a,b)).join('; ')}. Nel prossimo round: ${COPPIE[(g.round+1)%3].map(([a,b])=>due(a,b)).join('; ')}.`],
   ['Raggio del Faro',a?`illumina ${rg(a)} e ${rg(b)}. Poi passa ${rg(d[0],'a')} e ${rg(d[1],'a')}.`:'spento per questo round.'],
   ['Scudi planetari',SCUDI.map(s=>`${s[3]}: ${lato(g,s[0])===s[1]?'acceso':'spento'}`).join('. ')+'.']]},
  // per il disegno della mappa
  cielo:g=>({luce:g?luce(g):[],portali:COPPIE[(g?.round||1)%3],scudi:g?SCUDI.filter(s=>lato(g,s[0])===s[1]).map(s=>s[4]):[0,8]})}};
