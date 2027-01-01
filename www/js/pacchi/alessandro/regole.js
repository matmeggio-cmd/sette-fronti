// Le tre regole: Alessandro in battaglia, le capitali che si arrendono con le terre vicine, i porti della flotta persiana.
export default ({R,IDS,NAT,U,ORDER,E,na,rg,Up,lontano})=>{
 const nv=(n,s,p)=>NAT[n].a==='i'?p:s;
 const RE='XMA',SCORTA=2,CARICA=3,STRESS=2,CAPITALI=['aepel','aesar','aemen','aebab','aesus','aeper','aebat'],TESORO=6,TIENE=2,PORTI=['aeali','aecip','aetir'],PERSE=2,TERRE=IDS.filter(i=>!R[i].sea);
 const MED=['aeion','aeege','aecrt','aepon','aecpr','aeegi'],META=['aemen','aebab','aesus','aeper'],VIA=['aegor','aecil','aetap','aebab','aesus','aeper'],EST=['aegau','aeecb','aepar','aebat','aeprp','aeari','aeida'],BERS=['aeate','aemit','aepel'];
 const lato=(g,i)=>!g.reg[i].own||g.reg[i].own==='NEU'?null:NAT[g.reg[i].own].s,vicini=i=>R[i].adj.filter(j=>!R[j].sea);
 const truppe=(g,i,s)=>ORDER.reduce((k,n)=>k+(NAT[n].s===s?E.cnt(E.units(g,i,n),'L'):0),0),cav=(g,i)=>E.units(g,i,RE).arm||0,vivo=g=>!!g.nat[RE]?.alive;
 const ferito=g=>(g.sp.fer||0)>=g.round,re=g=>{if(!vivo(g)||ferito(g)||g.sp.usa===g.round)return null;const m=TERRE.reduce((a,i)=>cav(g,i)>cav(g,a)?i:a,TERRE[0]);return cav(g,m)>=SCORTA?m:null};
 const porti=g=>PORTI.filter(i=>lato(g,i)==='AL').length,cede=(g,i,s)=>{const o=lato(g,i);return!!o&&o!==s&&!R[i].cap&&!E.embattled(g,i)&&truppe(g,i,o)<TIENE};
 // capitali prese da poco, ancora in mano a chi le ha prese
 const prese=g=>Object.entries(g.sp.resa||{}).filter(([i,s])=>lato(g,i)===s&&!E.embattled(g,i));
 const resa=g=>{const p=prese(g);g.sp.resa={};for(const [i,s] of p)for(const j of vicini(i)){if(!cede(g,j,s))continue;const n=g.reg[i].own;for(const m of ORDER)if(NAT[m].s!==s)for(const [t,k] of Object.entries(E.units(g,j,m)))E.add(g,j,m,t,-k);g.reg[j].own=n;E.add(g,j,n,'inf',1);E.log(g,`Resa dopo la caduta ${rg(i,'di')}: ${na(n)} ${nv(n,'entra','entrano')} ${rg(j,'in')} senza battaglia.`,j)}};
 const flotta=g=>{if(g.round<2||porti(g))return;let k=PERSE,via=0;while(k--){const q=MED.flatMap(i=>ORDER.filter(n=>NAT[n].s==='AL').flatMap(n=>Object.entries(E.units(g,i,n)).filter(([t])=>U[t].k==='N').map(([t,c])=>[i,n,t,c]))).sort((a,b)=>b[3]-a[3]||U[a[2]].v-U[b[2]].v)[0];if(!q)break;E.add(g,q[0],q[1],q[2],-1);via++}
  if(via)E.log(g,`La flotta persiana non ha più porti: ${via===1?'1 nave torna':via+' navi tornano'} a casa.`,'aecpr')};
 // la marcia della Lega: prima Babilonia, poi Susa e Persepoli, poi le satrapie dell’est
 const mira=g=>{const v=L=>L.filter(i=>lato(g,i)==='AL'),a=v(['aebab']),b=v(['aesus','aeper','aeecb']);return a.length?a:b.length?b:v(['aebat','aeida']).length?v(['aebat','aeida']):META},vasta=g=>g.cfg.victory==='vc',tappa=(g,i)=>lato(g,i)==='AL'&&(VIA.includes(i)||lato(g,'aebab')==='AX'&&EST.includes(i));
 return{
  inizio:()=>({resa:{},tes:{}}),
  round(g){resa(g);flotta(g)},
  bonus(g,b,give){if(b.sea){if(MED.includes(b.reg)&&porti(g)<PORTI.length)give('AL',porti(g)-PORTI.length,'porti perduti');return}
   if(re(g)===b.reg&&b.B.AX.some(x=>x.n===RE&&x.t==='arm'))give('AX',CARICA,'Alessandro in persona')},
  dopo(g,b){if(b.sea||!b.notes.some(t=>/Alessandro in persona/.test(t)))return;g.sp.usa=g.round;const c=q=>b.B[q].filter(x=>U[x.t].k==='L'&&!x.dead&&!x.esc).length;if(c('AX')||!c('AL'))return;
   g.sp.fer=g.round+1;g.nat[RE].stress+=STRESS;E.log(g,`Alessandro è ferito ${rg(b.reg,'in')}: per un round non combatte, +${STRESS} stress ${na(RE,'per')}.`,b.reg)},
  preso(g,i,n,old){if(!CAPITALI.includes(i)||!old||old==='NEU'||NAT[old].s===NAT[n].s)return;(g.sp.resa??={})[i]=NAT[n].s;g.sp.tes??={};if(!g.sp.tes[i]){g.sp.tes[i]=1;g.nat[n].oil+=TESORO;E.log(g,`${Up(na(n))} ${nv(n,'apre','aprono')} il tesoro ${rg(i,'di')}: ${TESORO} denaro.`,i)}},
  // IA
  preda:(g,n,i)=>i==='aetax'&&n!=='XPE',
  pregio:(g,i)=>(CAPITALI.includes(i)?6:0)+(PORTI.includes(i)?4:0)+(g.cfg.victory==='cap'&&(META.includes(i)||BERS.includes(i))?10:META.some(j=>R[i].adj.includes(j))?4:0)+(vasta(g)&&tappa(g,i)?10:0),
  peso:(g,n,i)=>n===RE&&!ferito(g)&&[...vicini(i)].some(j=>cav(g,j)>=SCORTA)?-4:0,
  presidio:(n,i)=>PORTI.includes(i)&&NAT[n].s==='AL'?.4:['aeate','aepel'].includes(i)?.5:META.includes(i)&&NAT[n].s==='AL'?.4:0,
  verso:(g,n,i)=>!vasta(g)?NAT[n].s==='AX'?Math.max(0,7-lontano(META,i))*(g.cfg.victory==='cap'?2:1):0:NAT[n].s==='AX'?Math.max(0,9-lontano(mira(g),i))*6:i==='aearm'?-25:i==='aetap'||i==='aebab'?12:0,
  foga:(g,n,i)=>NAT[n].s==='AX'?(vasta(g)&&tappa(g,i)?.6:g.cfg.victory==='cap'?lontano(META,i)<2?.75:.85:.9):1,
  rotta:(g,n,j)=>NAT[n].s==='AL'&&(j==='aeege'||j==='aecpr')?2:0,
  // schermo
  note(g,i){const o=[],s=lato(g,i);
   if(re(g)===i)o.push(['Alessandro è qui','guida la cavalleria pesante: nella sua battaglia lancia 3 dadi in più. Se perde, è ferito.']);
   const v=prese(g).find(([c,q])=>vicini(c).includes(i)&&cede(g,i,q));if(v)o.push(['Pronti ad arrendersi',`al prossimo round passa ${na(g.reg[v[0]].own,'a')}. Per tenerlo servono almeno ${TIENE} unità.`]);
   if(CAPITALI.includes(i))o.push(['Capitale del regno',(g.sp.tes?.[i]?'il tesoro è già vuoto. ':`nel tesoro ci sono ${TESORO} denaro. `)+'Se cade, al round dopo si arrendono i territori vicini con meno di 2 unità.']);
   if(PORTI.includes(i))o.push(['Porto della flotta persiana',s==='AL'?'se cade, la flotta persiana lancia 1 dado in meno nel Mediterraneo.':'perduto: la flotta persiana lancia 1 dado in meno nel Mediterraneo.']);return o},
  stato(g){const r=re(g),k=porti(g);return[
   ['Alessandro',!vivo(g)?'non combatte più.':ferito(g)?`è ferito: torna a combattere dal round ${g.sp.fer+1}.`:r?`è ${rg(r,'in')}, con la cavalleria pesante.`:g.sp.usa===g.round?'ha già combattuto in questo round.':'non ha abbastanza cavalleria pesante con sé: ne servono almeno 2 squadroni.'],
   ['Porti della flotta persiana',k===3?'tutti e tre in mano ai Persiani.':k?`ne restano ${k} su 3: ${3-k===1?'1 dado':3-k+' dadi'} in meno nelle battaglie navali.`:'nessuno: a ogni round 2 navi tornano a casa.']]}}};
