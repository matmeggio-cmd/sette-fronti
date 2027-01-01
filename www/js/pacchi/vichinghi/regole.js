// Tre regole del IX secolo: navi lunghe sui fiumi, danegeld, burh di Alfredo.
export default ({R,IDS,NAT,ORDER,E,na,rg})=>{
 // fiume: nome, mare della foce, territori dalla foce alla sorgente
 const FIUMI={tam:['il Tamigi','vkmfr',['vklon','vkwil']],tre:['il Trent','vkmsn',['vklin','vkmer']],sev:['il Severn','vkmce',['vkhwi','vkmer']],sen:['la Senna','vkmma',['vkneu','vkpar','vkcha']],loi:['la Loira','vkmbi',['vkang','vktur']],ren:['il Reno','vkmfr',['vkfri','vklot']],sha:['lo Shannon','vkmat',['vkmun','vkcon']]},K=Object.keys(FIUMI);
 const CIURMA=4,PREZZO=3,SOGLIA=6,BURH=['vkwin','vkwil','vksom','vkdev','vkken','vkhwi','vkmer','vklon'],ALFREDO=4,RETE=3,ARMATA=['vkyor','vklin','vkmer','vklon'],META=['vkyor','vklon','vklin','vkeas','vkhed'];
 const lato=(g,i)=>g.reg[i].own==='NEU'?null:NAT[g.reg[i].own].s,somma=(g,i,q,f)=>ORDER.reduce((s,n)=>s+(NAT[n].s===q?f(E.units(g,i,n)):0),0);
 const lunghe=u=>(u.dd||0)+(u.cr||0),terra=(g,i,q)=>somma(g,i,q,u=>E.cnt(u,'L')),flotta=(g,m)=>somma(g,m,'AX',lunghe),guardia=(g,m)=>somma(g,m,'AL',u=>E.cnt(u,'N'));
 // la foce è dei Vichinghi: almeno una nave lunga e nessuna nave nemica
 const foce=(g,f)=>flotta(g,FIUMI[f][1])>0&&!guardia(g,FIUMI[f][1]),tregua=(g,f)=>(g.sp.tre?.[f]||0)>=g.round,palizzata=(g,i)=>lato(g,i)==='AL'&&somma(g,i,'AL',u=>u.bun||0)>0;
 // fin dove si risale: una palizzata nemica ferma le navi, e oltre non si passa
 const corso=(g,f)=>{const o=[];for(const i of FIUMI[f][2]){o.push(i);if(palizzata(g,i))break}return o};
 const aperto=(g,f)=>foce(g,f)&&!tregua(g,f),fiumiDi=i=>K.filter(f=>FIUMI[f][2].includes(i));
 const chiude=(g,i)=>fiumiDi(i).filter(f=>FIUMI[f][2].indexOf(i)<FIUMI[f][2].length-1);
 const paga=(g,f)=>FIUMI[f][2].map(i=>g.reg[i].own).find(n=>n!=='NEU'&&NAT[n].s==='AL');
 // burh vicini che mandano aiuto a chi difende i
 const rete=(g,i)=>g.round>=ALFREDO&&BURH.includes(i)&&lato(g,i)==='AL'?Math.min(RETE,R[i].adj.filter(j=>BURH.includes(j)&&lato(g,j)==='AL'&&!E.embattled(g,j)&&terra(g,j,'AL')>0).length):0;
 const minaccia=(g,i)=>fiumiDi(i).some(f=>aperto(g,f)&&corso(g,f).includes(i));
 return{
  inizio:()=>({tre:{}}),
  round(g){if(g.round===ALFREDO)E.log(g,'Alfredo fortifica i borghi: da questo round i burh vicini si aiutano a vicenda.')},
  bonus(g,b,give){if(b.sea||b.att!=='AX')return;const k=rete(g,b.reg);if(k)give('AL',k,'burh vicini')},
  fine(g){for(const f of K){const n=paga(g,f);if(!n||!foce(g,f)||!g.nat[n].alive||g.nat[n].oil<SOGLIA)continue;const m=FIUMI[f][1],v=ORDER.filter(x=>NAT[x].s==='AX').sort((a,b)=>lunghe(E.units(g,m,b))-lunghe(E.units(g,m,a)))[0];
    g.nat[n].oil-=PREZZO;g.nat[v].oil+=PREZZO;(g.sp.tre=g.sp.tre||{})[f]=g.round+1;g.sp.dan=(g.sp.dan||0)+1;E.log(g,`Danegeld: ${na(n)} ${NAT[n].a==='i'||NAT[n].a==='gli'?'pagano':'paga'} ${PREZZO} monete ${na(v,'a')}. Nel prossimo round nessuna nave risale ${FIUMI[f][0]}.`,FIUMI[f][2][0])}return null},
  largaGalleria:CIURMA,
  gallerie(g,n,i){if(NAT[n].s!=='AX')return[];const o=new Set();for(const f of K)if(aperto(g,f)&&(R[i].adj.includes(FIUMI[f][1])||corso(g,f).includes(i)&&!palizzata(g,i)))for(const j of corso(g,f))if(j!==i)o.add(j);return[...o]},
  // IA
  preda:(g,n,i)=>!!{vkuls:'BNO',vkcon:'BNO',vkmun:'BNO',vkstr:'BNO BDA BAN',vkpit:'BNO',vkgal:'BWE BAN',vkbre:'BFR',vkgot:'BDA',vksve:'BDA BNO'}[i]?.includes(n),
  pregio:(g,i)=>(g.cfg.victory==='cap'&&META.includes(i)?lato(g,i)==='AL'?14:5:0)+(chiude(g,i).length?1:0)+(ARMATA.includes(i)&&lato(g,i)==='AL'?4:0),
  foga:(g,n,i)=>NAT[n].s==='AX'&&g.cfg.victory==='cap'&&META.includes(i)?(g.round>5?.65:.8):1,
  peso:(g,n,i)=>NAT[n].s==='AX'?rete(g,i)*1.3:0,
  presidio:(n,i)=>NAT[n].s==='AL'&&fiumiDi(i).length?.45:0,
  verso:(g,n,i)=>NAT[n].s==='AL'&&minaccia(g,i)?4:0,
  rotta(g,n,m){const F=K.filter(f=>FIUMI[f][1]===m&&FIUMI[f][2].some(i=>lato(g,i)==='AL'));return NAT[n].s==='AX'?F.length*1.5+(F.length&&!flotta(g,m)?2:0):F.length&&flotta(g,m)?3:0},
  // schermo
  note(g,i){const o=[];
   if(R[i].sea){const F=K.filter(f=>FIUMI[f][1]===i);if(F.length)o.push(['Navi lunghe',`foce del fiume: ${F.map(f=>FIUMI[f][0]).join(', ')}. ${foce(g,F[0])?'I Vichinghi controllano la foce.':'La foce è chiusa ai Vichinghi.'}`]);return o}
   for(const f of fiumiDi(i)){const N=FIUMI[f][0];o.push(['Navi lunghe',tregua(g,f)?`tregua pagata con l’argento: in questo round nessuna nave risale ${N}.`:!foce(g,f)?`nessuna nave vichinga minaccia ${N}.`:corso(g,f).includes(i)?`i Vichinghi possono arrivare qui lungo ${N}, con 4 unità per ordine.`:`una palizzata più a valle ferma le navi lungo ${N}.`])}
   if(lato(g,i)==='AL'&&chiude(g,i).length)o.push(['Palizzata sul fiume',palizzata(g,i)?'le navi vichinghe non possono andare oltre.':'costruiscine una qui per fermare le navi dirette più a monte.']);
   if(BURH.includes(i)&&lato(g,i)==='AL'){const k=rete(g,i);o.push(['Burh',g.round<ALFREDO?'dal round 4 chi difende lancia 1 dado in più per ogni burh vicino con truppe, fino a 3.':k?`chi difende lancia ${k===1?'1 dado':k+' dadi'} in più grazie ai burh vicini.`:'nessun burh vicino può mandare aiuto.'])}return o},
  stato(g){const A=K.filter(f=>aperto(g,f)),T=K.filter(f=>tregua(g,f)),B=BURH.filter(i=>lato(g,i)==='AL').length;return[
   ['Fiumi aperti',A.length?`${A.map(f=>FIUMI[f][0]).join(', ')}.`:'nessuno: ogni foce è chiusa ai Vichinghi.'],
   ['Danegeld',T.length?`tregua in questo round lungo ${T.map(f=>FIUMI[f][0]).join(', ')}.`:'nessuna tregua. Paga chi chiude il round con almeno 6 monete e una foce in mano ai Vichinghi.'],
   ['Burh di Alfredo',g.round<ALFREDO?'dal round 4.':`${B} su ${BURH.length} in mano ai Regni.`]]}}};
