// La prima pagina della tua guerra: un'immagine 1080×1350 da mandare agli amici.
import {R,IDS,NAT,MAP} from './data.js';import {SCEN,inPlay} from './modes.js';import {portrait,who} from './people.js';import {paths,quadro,morta} from './replay.js';import {drawRound} from './mapview.js';import {T,cur} from './i18n.js';import {addosso} from './premi/addosso.js';import {words} from './paper.js';
const W=1080,H=1350,INK='#1d1914',PAP='#ece4d0',F='OldStd,Georgia,serif';
const img=svg=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
const wrap=(c,t,w)=>{const o=[];let l='';for(const x of t.split(' ')){const z=l?l+' '+x:x;if(l&&c.measureText(z).width>w){o.push(l);l=x}else l=z}o.push(l);return o};
// il corpo più grande che sta in n righe
const fit=(c,t,w,n,max,min)=>{let s=max;for(;s>min;s-=2){c.font=`700 ${s}px ${F}`;const L=wrap(c,t,w);if(L.length<=n&&L.every(l=>c.measureText(l).width<=w))return[s,L]}c.font=`700 ${min}px ${F}`;return[min,wrap(c,t,w)]};
export async function poster(g,{me,won}){const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d'),M=60,X=words(g);
  await Promise.all([`700 90px OldStd`,`400 30px OldStd`].map(f=>document.fonts?.load(f).catch(()=>{})));
  c.fillStyle=PAP;c.fillRect(0,0,W,H);c.fillStyle='#1d191409';for(let k=0;k<2600;k++){const a=(k*7919)%W,b=(k*104729)%H;c.fillRect(a,b,1+k%3,1+k%2)}
  c.fillStyle=c.strokeStyle=INK;c.textBaseline='alphabetic';const line=(y,h=2)=>c.fillRect(M,y,W-2*M,h),tx=(t,x,y,f,al='left')=>{c.font=f;c.textAlign=al;c.fillText(t,x,y)};
  tx(T('Edizione straordinaria'),M,72,`400 28px ${F}`);tx(T(SCEN[g.cfg.scen].n),W-M,72,`400 28px ${F}`,'right');line(88);
  {const [s,L]=fit(c,T('Notizie dal Fronte'),W-2*M,1,104,60);tx(L[0],W/2,182,`700 ${s}px ${F}`,'center')}line(206,6);line(216,2);
  let y=228;{const [s,L]=fit(c,T(X.H),W-2*M,2,122,60);for(const l of L){y+=s*.98;tx(l,W/2,y,`700 ${s}px ${F}`,'center')}y+=18}
  if(X.sub){c.font=`400 36px ${F}`;for(const l of wrap(c,T(X.sub),W-2*M)){y+=40;tx(l,W/2,y,`400 36px ${F}`,'center')}}y+=34;
  // fotografia del comandante e carta finale, stampate a retino
  const bottom=H-330,ph=bottom-y-38,pw=Math.min(350,ph*.86),mx=M+pw+20,mw=W-M-mx;const chief=X.chief||me||g.order[0];
  c.save();c.beginPath();c.rect(M,y,pw,ph);c.clip();const im=await img(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="600" height="600">${portrait(chief)}</svg>`),z=Math.max(pw,ph)*1.06;c.drawImage(im,M+pw/2-z/2,y+ph-z+8,z,z);c.restore();
  mapOn(c,g,mx,y,mw,ph,X.b?.i);
  c.save();c.globalCompositeOperation='multiply';c.fillStyle='#e6d3a8';c.fillRect(M,y,pw,ph);c.fillRect(mx,y,mw,ph);c.fillStyle='#1d191426';for(const [a,w] of[[M,pw],[mx,mw]])for(let q=0;q<ph;q+=5)for(let k=(q/5%2)*2.5;k<w;k+=5)c.fillRect(a+k,y+q,1.7,1.7);c.restore();
  c.lineWidth=3;c.strokeStyle=INK;c.strokeRect(M,y,pw,ph);c.strokeRect(mx,y,mw,ph);y=bottom-8;tx(who(chief),M,y,`400 26px ${F}`);tx(T('La mappa a fine guerra'),mx,y,`400 26px ${F}`);
  y=bottom+14;line(y);const cw=(W-2*M-50)/2,x2=M+cw+50;c.fillRect(W/2-1,y+18,2,214);y+=48;
  tx(T('Il comandante'),M,y,`700 34px ${F}`);if(me){drawRound(c,me,M+24,y+44,24);c.fillStyle=INK;tx(who(me),M+62,y+42,`700 32px ${F}`);tx(T(NAT[me].n)+', '+T(won?'vincitore':'sconfitto'),M+62,y+76,`400 28px ${F}`)}
  if(X.b){c.font=`400 28px ${F}`;let q=y+122;for(const l of wrap(c,T(`Battaglia decisiva: ${R[X.b.i].n}, round ${X.b.r}`),cw).slice(0,3)){tx(l,M,q,`400 28px ${F}`);q+=34}}
  tx(T('Unità perdute'),x2,y,`700 34px ${F}`);const L=g.order.map(n=>[n,(g.hist?.at(-1)?.l||g.loss||{})[n]||0]).sort((a,b)=>b[1]-a[1]).slice(0,4),mxl=Math.max(1,L[0]?.[1]||1);L.forEach(([n,k],j)=>{const Y=y+38+j*43;drawRound(c,n,x2+16,Y,16);c.fillStyle=INK;tx(T(NAT[n].n),x2+44,Y+9,`400 28px ${F}`);const bw=(cw-330)*k/mxl;c.fillStyle=NAT[n].c;c.fillRect(x2+262,Y-11,Math.max(2,bw),22);c.fillStyle=INK;tx(String(k),W-M,Y+9,`700 28px ${F}`,'right')});
  // timbro postale, se scelto nell'equipaggiamento: sopra la mappa, in trasparenza
  if(addosso.timbro==='posta'){const r=74,X0=W-M-92,Y0=bottom-104;c.save();c.translate(X0,Y0);c.rotate(-.22);c.globalAlpha=.78;c.strokeStyle=c.fillStyle='#8c2318';c.lineWidth=5;for(const q of[r,r*.66]){c.beginPath();c.arc(0,0,q,0,7);c.stroke()}c.font=`700 19px ${F}`;c.textAlign='center';const s=T('Sette Fronti').toUpperCase()+' ★ ';for(let k=0;k<2;k++)[...s].forEach((h,j)=>{c.save();c.rotate(Math.PI*k+(j+.5)/s.length*Math.PI-Math.PI/2);c.fillText(h,0,-r*.77);c.restore()});c.font=`700 30px ${F}`;c.fillText(new Date().toLocaleDateString(cur(),{day:'numeric',month:'numeric'}),0,-2);c.font=`700 22px ${F}`;c.fillText(new Date().getFullYear(),0,24);c.lineWidth=4;for(let k=-2;k<3;k++){c.beginPath();c.moveTo(-r-8,k*17);for(let x=0;x<4;x++)c.quadraticCurveTo(-r-18-x*30,k*17+(x%2?9:-9),-r-38-x*30,k*17);c.stroke()}c.restore()}
  line(H-74,2);tx(T('Sette Fronti'),M,H-34,`700 32px ${F}`);tx(T('Un tabellone in comune, ordini segreti.'),W-M,H-34,`400 28px ${F}`,'right');return cv}
// carta politica finale; negli scenari regionali inquadra solo le terre in gioco
function mapOn(c,g,x,y,w,h,at){const p=paths(),pl=SCEN[g.cfg.scen].play,L=IDS.filter(i=>!R[i].sea&&(!pl||pl.includes(i)));let x0=420,x1=2100,y0=60,y1=760;if(!MAP.wrap){if(at&&MAP.th!=='vn'&&MAP.th!=='kr'){x0=R[at].x-330;x1=R[at].x+330;y0=R[at].y-230;y1=R[at].y+230}else[x0,y0,x1,y1]=quadro(g.cfg.scen,60)}else if(pl){const q=pl.map(i=>R[i]);x0=Math.min(...q.map(r=>r.x))-60;x1=Math.max(...q.map(r=>r.x))+60;y0=Math.min(...q.map(r=>r.y))-60;y1=Math.max(...q.map(r=>r.y))+60}else if(at){const X=R[at].x;x0=X-430;x1=X+430;y0=R[at].y-230;y1=R[at].y+230}
  const k=Math.max(w/(x1-x0),h/(y1-y0))*(pl||!MAP.wrap?.82:1),cx=(x0+x1)/2,cy=(y0+y1)/2;c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle='#7f9a9c';c.fillRect(x,y,w,h);c.translate(x+w/2,y+h/2);c.scale(k,k);c.translate(-cx,-cy);c.lineJoin='round';if(!MAP.wrap){c.fillStyle='#a9a08a';c.fill(morta(),'evenodd')}
  for(const i of IDS){if(R[i].sea)continue;const n=g.reg[i].own;c.fillStyle=L.includes(i)&&n!=='NEU'?NAT[n].c:'#a9a08a';c.fill(p[i],'evenodd');c.strokeStyle='#1d1914';c.lineWidth=1.6/k;c.stroke(p[i])}
  for(const i of L)if(g.reg[i].own!=='NEU')drawRound(c,g.reg[i].own,R[i].x,R[i].y,15/k*(R[i].cap||i===at?1.5:1));
  if(at){c.strokeStyle='#c42d22';c.lineWidth=6/k;c.beginPath();c.arc(R[at].x,R[at].y,40/k,0,7);c.stroke()}c.restore()}
export const blob=cv=>new Promise(r=>cv.toBlob(r,'image/png'));
