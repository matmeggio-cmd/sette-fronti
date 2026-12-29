// Fuori dalla mappa: il paesaggio continua, riflesso, e si perde piano nello sfondo. Niente taglio netto.
// src è il disegno della mappa; sx,sy,sw,sh la parte che corrisponde a W×H; il centro resta vuoto.
export const MARGINE=380;
export function cornice(src,sx,sy,sw,sh,W,H,col,M=MARGINE){
  M=Math.min(M,W,H);const k=Math.min(1,2048/(Math.max(W,H)+2*M)),e=document.createElement('canvas');e.width=Math.round((W+2*M)*k);e.height=Math.round((H+2*M)*k);const c=e.getContext('2d');c.setTransform(k,0,0,k,M*k,M*k);
  for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){if(!a&&!b)continue;c.save();c.translate(a>0?2*W:0,b>0?2*H:0);c.scale(a?-1:1,b?-1:1);c.drawImage(src,sx,sy,sw,sh,0,0,W,H);c.restore()}
  for(const [x0,y0,x1,y1,x,y,w,h] of[[0,0,-M,0,-M,-M,M,H+2*M],[W,0,W+M,0,W,-M,M,H+2*M],[0,0,0,-M,-M,-M,W+2*M,M],[0,H,0,H+M,-M,H,W+2*M,M]]){const g=c.createLinearGradient(x0,y0,x1,y1);for(const [p,q] of[[0,'00'],[.05,'48'],[.2,'80'],[.5,'c8'],[.8,'f4'],[1,'ff']])g.addColorStop(p,col+q);c.fillStyle=g;c.fillRect(x,y,w,h)}
  c.clearRect(0,0,W,H);return{e,M}}
