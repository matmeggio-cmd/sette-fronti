// Le tre regole: la neve e la discesa dalle Alpi, gli alleati italici che cambiano campo, la cavalleria numida.
export default ({R,IDS,NAT,U,ORDER,E,na,rg})=>{
 const ALPI='rcalp',CIRTA='rccir',FID=3,AVVIO=2,RESTA=4,SCESA=3,NUM=2,GROSSA=2,DOPO=2;
 const ITALIA=['rctau','rcins','rcpla','rcven','rcboi','rclig','rcetr','rcpic','rcrom','rcsam','rccap','rcapu','rctar','rcluc','rcbru','rclil','rcmes','rcsir'],META=['rcrom','rcetr','rccap','rctar','rcsir','rcpla'],INCERTI=['rccap','rctar','rcsir','rcapu','rcluc','rcbru','rcsam'];
 const lato=(g,i)=>g.reg[i].own==='NEU'?null:NAT[g.reg[i].own].s,terra=l=>l.filter(x=>U[x.t].k==='L'),cav=l=>l.filter(x=>x.t==='mec'||x.t==='arm').length,fid=g=>g.sp.fid??AVVIO;
 const truppe=(g,i,s)=>ORDER.reduce((k,n)=>k+(NAT[n].s===s?E.cnt(E.units(g,i,n),'L'):0),0);
 const vicini=i=>R[i].adj.filter(j=>!R[j].sea),rifugio=(g,i)=>vicini(i).filter(j=>lato(g,j)==='AL'&&!E.embattled(g,j)).sort((a,b)=>truppe(g,b,'AL')-truppe(g,a,'AL')||a.localeCompare(b))[0];
 // città italiche che cambierebbero campo adesso, dalla meno presidiata
 const incerte=g=>g.nat.QBA.alive?INCERTI.filter(i=>lato(g,i)==='AL'&&!E.embattled(g,i)&&truppe(g,i,'AL')<RESTA&&rifugio(g,i)).sort((a,b)=>truppe(g,a,'AL')-truppe(g,b,'AL')||INCERTI.indexOf(a)-INCERTI.indexOf(b)):[];
 const scende=(g,b)=>vicini(ALPI).includes(b.reg)&&ORDER.some(n=>NAT[n].s===b.att&&g.nat[n].orders.some(o=>o.from===ALPI&&o.to===b.reg)&&b.B[b.att].some(x=>x.n===n));
 const neve=g=>{if(g.round<2||g.sp.ace===g.round)return;for(const n of ORDER){const u=E.units(g,ALPI,n);let k=Math.floor(E.cnt(u,'L')/3);if(!k)continue;const q=k;while(k--){const t=Object.entries(E.units(g,ALPI,n)).filter(([t])=>U[t].k==='L').sort((a,b)=>b[1]-a[1]||U[a[0]].v-U[b[0]].v)[0][0];E.add(g,ALPI,n,t,-1);E.casual(g,n,t)}
  E.log(g,`Neve sulle Alpi: ${na(n)} ${NAT[n].a?'perdono':'perde'} ${q===1?'1 unità':q+' unità'}.`,ALPI)}};
 const cambia=g=>{if(fid(g)>0)return;const i=incerte(g)[0];if(!i)return;const j=rifugio(g,i);let via=0;for(const n of ORDER)if(NAT[n].s==='AL')for(const [t,k] of Object.entries(E.units(g,i,n))){E.add(g,i,n,t,-k);if(t!=='bun'){E.add(g,j,n,t,k);via+=k}}
  g.reg[i].own='QBA';E.add(g,i,'QBA','inf',2);g.sp.fid=DOPO;E.log(g,`Gli Italici cambiano campo: ${rg(i)} passa ad Annibale con 2 fanterie.`,i);if(via)E.log(g,`I Romani si ritirano ${rg(j,'a')}.`,j)};
 return{
  inizio:()=>({fid:AVVIO}),
  round(g){neve(g);cambia(g)},
  bonus(g,b,give){if(b.sea)return;if(b.att&&scende(g,b))give(b.att,SCESA,'discesa dalle Alpi');const s=lato(g,CIRTA);if(s&&cav(b.B[s])>cav(b.B[E.foe(s)]))give(s,NUM,'cavalleria numida')},
  // conta solo chi è rimasto padrone del campo contro almeno 2 unità
  dopo(g,b){if(b.type!=='land'||!ITALIA.includes(b.reg))return;const v=q=>terra(b.B[q]).filter(x=>!x.dead&&!x.esc).length,a=v('AX'),l=v('AL');if(!a===!l)return;const w=a?'AX':'AL';if(terra(b.B[E.foe(w)]).length<GROSSA)return;
   const f=fid(g),n=Math.max(0,Math.min(FID,f+(w==='AL'?1:-1)));if(n===f)return;g.sp.fid=n;E.log(g,w==='AX'?`Sconfitta romana ${rg(b.reg,'in')}: la fiducia degli Italici scende a ${n}.`:`Vittoria romana ${rg(b.reg,'in')}: la fiducia degli Italici sale a ${n}.`,b.reg)},
  // IA
  pregio:(g,i)=>(i===CIRTA?6:INCERTI.includes(i)?2:0)+(g.cfg.victory==='cap'&&(META.includes(i)||i==='rclil')?8:0),
  peso:(g,n,i)=>vicini(ALPI).includes(i)&&E.cnt(E.units(g,ALPI,n),'L')>2?-3:0,
  presidio:(n,i)=>i===CIRTA&&NAT[n].s==='AX'?.5:NAT[n].s==='AL'&&['rccap','rctar','rcsir'].includes(i)?.5:0,
  verso:(g,n,i)=>i===ALPI?-20:NAT[n].s==='AX'&&ITALIA.includes(i)?5:0,
  // Cartagine porta in Sicilia, Iberia e Italia le truppe ferme in Africa; Roma va a cercarla in casa
  sbarchi:(g,n)=>n==='QCA'?{da:['rccar','rcuti','rchad','rclep','rczam'],mete:{rclil:14,rcsir:12,rcmes:8,rcsar:8,rcnov:6,rcsag:6,rctar:6},max:2,resta:6,riserva:.6,rischio:1,navi:1,flotta:30,pari:.8}
   :n==='QRO'&&g.round>3?{da:['rclil','rcsir','rcmes','rccap','rcrom'],mete:{rccar:14,rcuti:16,rchad:14},max:2,resta:6,riserva:.5,rischio:1,navi:1,flotta:30,pari:1}:null,
  foga:(g,n,i)=>NAT[n].s!=='AX'?1:g.cfg.victory==='cap'&&META.includes(i)?(g.round>4?.75:.88):ITALIA.includes(i)&&fid(g)<2?.92:1,
  // schermo
  note(g,i){const o=[];
   if(i===ALPI)o.push(['Neve','a ogni nuovo round chi è qui perde 1 unità ogni 3. Chi attacca scendendo da qui lancia 3 dadi in più.']);
   if(INCERTI.includes(i)&&lato(g,i)==='AL')o.push(truppe(g,i,'AL')>=RESTA?['Alleato italico','la guarnigione è forte: la città resta con Roma.']:incerte(g)[0]===i?['Alleato italico','se la fiducia arriva a zero, questo è il primo a passare ad Annibale. Servono almeno 4 unità per tenerlo.']:['Alleato italico','può passare ad Annibale se la fiducia arriva a zero. Con almeno 4 unità resta fedele.']);
   if(i===CIRTA)o.push(['Cavalleria numida','chi controlla Cirta lancia 2 dadi in più quando ha più cavalleria del nemico.']);return o},
  stato(g){const s=lato(g,CIRTA),i=incerte(g)[0];return[
   ['Fiducia degli Italici',`${fid(g)} su ${FID}. ${i?`Se arriva a zero cambia campo ${rg(i)}.`:'Tutte le città sono ben presidiate.'}`],
   ['Cavalleria numida',s==='AX'?'combatte per Cartagine.':s==='AL'?'combatte per Roma.':'non combatte per nessuno.']]}}};
