// Fuori dalla mappa il paesaggio continua per un tratto, si sfoca e si perde nello sfondo. Niente taglio netto.
// src è il disegno della mappa; sx,sy,sw,sh la parte che corrisponde a W×H. Dentro la mappa resta solo un'ombra leggera sul bordo.
export const MARGINE=300,ORLO=46;
const tela=(w,h)=>{const e=document.createElement('canvas');e.width=Math.max(1,Math.round(w));e.height=Math.max(1,Math.round(h));return e};
// copie riflesse intorno alla mappa; r: striscia sul bordo da saltare
const giro=(c,s,x,y,w,h,W,H,r)=>{const X=w*r/W,Y=h*r/H;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){if(!a&&!b)continue;c.save();c.translate(a>0?2*W:0,b>0?2*H:0);c.scale(a?-1:1,b?-1:1);
  c.drawImage(s,x+(a?X:0),y+(b?Y:0),w-2*(a?X:0),h-2*(b?Y:0),0,0,a?W-2*r:W,b?H-2*r:H);c.restore()}};
// quattro sfumature, dal bordo verso fuori; da: dove cominciano (negativo = dentro la mappa)
const lati=(c,W,H,M,da,a,st)=>{for(const [x0,y0,x1,y1,x,y,w,h] of[[-da,0,-a,0,-M,-M,M-da,H+2*M],[W+da,0,W+a,0,W+da,-M,M-da,H+2*M],[0,-da,0,-a,-M,-M,W+2*M,M-da],[0,H+da,0,H+a,-M,H+da,W+2*M,M-da]]){const g=c.createLinearGradient(x0,y0,x1,y1);for(const [p,f] of st)g.addColorStop(p,f);c.fillStyle=g;c.fillRect(x,y,w,h)}};
export function cornice(src,sx,sy,sw,sh,W,H,col,{M=MARGINE,r=0}={}){
  const k=Math.min(1,2048/(Math.max(W,H)+2*M)),e=tela((W+2*M)*k,(H+2*M)*k),n=tela(e.width,e.height),c=e.getContext('2d'),q=n.getContext('2d');for(const z of[c,q])z.setTransform(k,0,0,k,M*k,M*k);
  // sfocata: rimpicciolita un poco alla volta e poi ingrandita (Safari non ha i filtri sulle tele)
  let s=src,x=sx,y=sy,w=sw,h=sh;while(w>W/11){const t=tela(Math.max(W/11,w/2),Math.max(H/11,h/2)),z=t.getContext('2d');z.imageSmoothingQuality='high';z.drawImage(s,x,y,w,h,0,0,t.width,t.height);s=t;x=y=0;if(t.width>=w)break;w=t.width;h=t.height}
  c.imageSmoothingQuality='high';c.drawImage(s,0,0,W,H);giro(c,s,0,0,s.width,s.height,W,H,r);
  // nitida vicino al bordo, poi lascia il posto alla sfocata
  q.drawImage(src,sx,sy,sw,sh,0,0,W,H);giro(q,src,sx,sy,sw,sh,W,H,r);q.globalCompositeOperation='destination-out';lati(q,W,H,M,0,70,[[0,'#0000'],[1,'#000']]);c.setTransform(1,0,0,1,0,0);c.drawImage(n,0,0);c.setTransform(k,0,0,k,M*k,M*k);
  c.clearRect(3,3,W-6,H-6);lati(c,W,H,M,-ORLO,M,[[0,col+'00'],[.13,col+'40'],[.3,col+'8c'],[.6,col+'d8'],[.85,col+'fa'],[1,col+'ff']]);
  // l'ultimo filo è tinta piena, così non resta una riga dove finisce la tela
  c.setTransform(1,0,0,1,0,0);c.strokeStyle=col;c.lineWidth=6;c.strokeRect(0,0,e.width,e.height);return{e,M}}
