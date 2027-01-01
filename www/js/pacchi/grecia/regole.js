// Le tre regole: le Lunghe Mura, la strada del grano dal Mar Nero, l’oro del Gran Re a chi è più debole sul mare.
export default ({R,IDS,NAT,U,ORDER,E,na,rg,Up,lontano})=>{
 const ATENE='gcate',GOLFO='gcsrn',GRANO=['gcbiz','gcses'],ROTTA=['gcpro','gctra','gcege','gcsrn'],PANE=3,FAME=2,PERSIA=['gcdas','gcsar','gccar'],DAL=3,PAGA=3,METE={AX:['gcate','gcbiz','gcanf','gccrc','gcles'],AL:['gccor','gcteb','gcsir','gcmeg','gcspa']};
 // dove approda la trireme pagata dai Persiani: mare e porti che bastano
 const CANTIERI={AX:[['YCO','gcgco',['gccor','gcmeg']],['YCO','gcsic',['gcsir']],['YSP','gclac',['gcspa','gcmes']],['YTE','gcege',['gcteb','gcfoc']]],AL:[['YAT','gcsrn',['gcate','gcatt']],['YDE','gcica',['gcsam','gcmil','gcrod']],['YDE','gcege',['gcles','gcchi','gcefe']],['YAT','gcion',['gccrc']]]};
 const MARI=IDS.filter(i=>R[i].sea),lato=(g,i)=>g.reg[i].own==='NEU'?null:NAT[g.reg[i].own].s;
 const navi=(g,i,s)=>ORDER.reduce((k,n)=>k+(NAT[n].s===s?E.cnt(E.units(g,i,n),'N'):0),0),flotta=(g,s)=>MARI.reduce((k,i)=>k+navi(g,i,s),0);
 // mare insidiato: ci sono navi nemiche, e non sono meno delle ateniesi
 const insidiata=(g,i)=>navi(g,i,'AX')>0&&navi(g,i,'AX')>=navi(g,i,'AL'),mura=g=>lato(g,ATENE)==='AL'&&!g.sp.ass;
 // anello rotto della strada del grano: una sigla, oppure null se il pane arriva
 const rotto=g=>GRANO.find(i=>lato(g,i)!=='AL'||E.embattled(g,i))||ROTTA.find(i=>insidiata(g,i))||null;
 const debole=g=>{const a=flotta(g,'AX'),l=flotta(g,'AL'),s=a<l?'AX':l<a?'AL':null;return s&&!g.sp.off?.[s]?s:null};
 const pane=g=>{if(!g.nat.YAT.alive||lato(g,ATENE)!=='AL')return;const r=rotto(g);if(r){g.nat.YAT.stress+=FAME;E.log(g,`La strada del grano è chiusa ${rg(r,'in')}: Atene ha fame, +${FAME} stress.`,r)}else{g.nat.YAT.mat+=PANE;E.log(g,`Il grano del Mar Nero arriva al Pireo: ${PANE} provviste.`,ATENE)}};
 const oro=g=>{if(g.round<DAL)return;const s=debole(g);if(!s)return;const c=CANTIERI[s].find(([n,m,p])=>g.nat[n].alive&&p.some(i=>g.reg[i].own===n&&!E.embattled(g,i))&&!E.foes(g,m,n,'N')),n=c?c[0]:ORDER.find(n=>NAT[n].s===s&&g.nat[n].alive);if(!n)return;g.nat[n].oil+=PAGA;if(c)E.add(g,c[1],n,'dd',1);
  E.log(g,`L’oro del Gran Re: ${na(n)} riceve ${PAGA} denaro${c?' e 1 trireme':''}.`,c?.[1])};
 return{
  inizio:()=>({ass:0,off:{}}),
  round(g){const p=g.sp.ass;g.sp.ass=lato(g,ATENE)==='AL'&&insidiata(g,GOLFO)?1:0;if(g.sp.ass!==p)E.log(g,g.sp.ass?'La flotta nemica è davanti al Pireo: le Lunghe Mura sono sotto assedio.':'Il Golfo Saronico è libero: le Lunghe Mura proteggono di nuovo Atene.',ATENE);pane(g);oro(g)},
  fuoriTiro:(g,n,i)=>i===ATENE&&NAT[n].s==='AX'&&mura(g)&&!E.embattled(g,i),
  preso(g,i,n,old){if(!PERSIA.includes(i)||old!=='NEU')return;const s=NAT[n].s;g.sp.off??={};if(g.sp.off[s])return;g.sp.off[s]=1;E.log(g,`${Up(na(n))} ha preso una terra del Gran Re: niente più oro persiano per il suo schieramento.`,i)},
  // IA
  preda:(g,n,i)=>i==='gcmel'&&NAT[n].s==='AL',
  pregio:(g,i)=>(GRANO.includes(i)?5:0)+(i===ATENE&&g.sp.ass?14:0)+(g.cfg.victory==='cap'&&(METE.AX.includes(i)||METE.AL.includes(i))?8:0),
  presidio:(n,i)=>NAT[n].s==='AL'?(i===ATENE?.35:GRANO.includes(i)?.45:0):['gccor','gcteb','gcspa'].includes(i)?.35:0,
  verso:(g,n,i)=>Math.max(0,5-lontano(METE[NAT[n].s],i))*(g.cfg.victory==='cap'?1.5:.7),
  foga:(g,n,i)=>i===ATENE&&g.sp.ass?.85:g.cfg.victory==='cap'&&METE[NAT[n].s].includes(i)?(g.round>5?.75:.88):1,
  rotta:(g,n,j)=>NAT[n].s==='AL'?(ROTTA.includes(j)?(insidiata(g,j)?5:j===GOLFO?2:1):0):j===GOLFO?(navi(g,j,'AL')<5?9:4):ROTTA.includes(j)?(navi(g,j,'AL')<3?7:2):0,
  // schermo
  note(g,i){const o=[];
   if(i===ATENE&&lato(g,i)==='AL')o.push(['Lunghe Mura',mura(g)?'la flotta tiene il Golfo Saronico: la città non si può attaccare.':'sotto assedio: per questo round la città si può attaccare.']);
   if(i===GOLFO&&lato(g,ATENE)==='AL')o.push(['Il mare di Atene','se a inizio round qui la flotta del Peloponneso è almeno pari, le Lunghe Mura non proteggono più la città.']);
   if((GRANO.includes(i)||ROTTA.includes(i))&&lato(g,ATENE)==='AL')o.push(['Strada del grano',rotto(g)===i?`qui è interrotta: a inizio round Atene riceve ${FAME} punti di stress.`:`da qui passa il pane di Atene: ${PANE} provviste a round.`]);
   if(PERSIA.includes(i)&&g.reg[i].own==='NEU')o.push(['Terra del Gran Re','chi la conquista perde per sempre l’oro persiano.']);return o},
  stato(g){const r=rotto(g),s=debole(g),nome=s==='AX'?'alla Lega del Peloponneso':'alla Lega di Delo';return[
   ['Lunghe Mura',lato(g,ATENE)!=='AL'?'Atene è caduta.':mura(g)?'Atene non si può attaccare.':'Atene è sotto assedio.'],
   ['Strada del grano',lato(g,ATENE)!=='AL'?'non serve più.':r?`interrotta ${rg(r,'in')}.`:'aperta fino al Pireo.'],
   ['Oro del Gran Re',s?`${g.round<DAL-1?`dal round ${DAL} va`:'il prossimo va'} ${nome}, che ha meno navi da guerra.`:'per ora non va a nessuno.']]}}};
