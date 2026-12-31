// Giappone, 1600. Le province storiche nascono dalle prefetture odierne, unite o tagliate lungo i vecchi confini.
// L'arcipelago è un arco lungo e stretto: la proiezione segue l'asse delle isole, lo raddrizza in parte e allarga il centro, come nelle carte dipinte sui paraventi di allora.
import fs from 'node:fs';import {gunzipSync} from 'node:zlib';import CL from 'clipper-lib';
export const id='samurai',W=1800,H=1100,FINI=1,PREC=.005,MIN=24;
const KX=111*Math.cos(36*Math.PI/180),km=([o,l])=>[(o-130)*KX,(l-31)*111];
// asse vero (lon, lat), asse disegnato (punti della mappa) e quanto si allarga la terra intorno
const ASSE=[[[129.95,30.6],[118,1012],1.22],[[131.1,32.95],[330,806],1.34],[[132.6,34.3],[535,680],1.45],[[134.4,34.75],[745,622],1.58],[[136.1,35.2],[968,568],1.66],[[137.75,35.75],[1186,503],1.6],[[139.3,36.55],[1380,418],1.45],[[140.25,38],[1524,290],1.26],[[140.8,39.6],[1640,162],1.14],[[141.05,41.3],[1742,34],1.1]];
const cat=(A,t)=>{const n=A.length-1,i=Math.max(0,Math.min(n-1,Math.floor(t))),u=t-i,p=k=>k<0?A[0].map((v,j)=>2*v-A[1][j]):k>n?A[n].map((v,j)=>2*v-A[n-1][j]):A[k],[a,b,c,d]=[p(i-1),p(i),p(i+1),p(i+2)];
  if(t<0||t>n){const q=t<0?0:n,D=A[0].map((_,j)=>t<0?(A[1][j]-a[j])/2:(d[j]-b[j])/2);return A[q].map((v,j)=>v+D[j]*(t-q))}
  return b.map((v,j)=>.5*(2*v+(c[j]-a[j])*u+(2*a[j]-5*v+4*c[j]-d[j])*u*u+(3*v-a[j]-3*c[j]+d[j])*u**3))};
const V=ASSE.map(a=>km(a[0])),D=ASSE.map(a=>a[1]),L=ASSE.map(a=>[a[2]]),dir=(A,t)=>{const a=cat(A,t-.02),b=cat(A,t+.02),x=b[0]-a[0],y=b[1]-a[1],h=Math.hypot(x,y);return[x/h,y/h]};
const vicino=q=>{let b=0,m=1e18;const f=t=>{const p=cat(V,t);return(p[0]-q[0])**2+(p[1]-q[1])**2};for(let t=-3;t<=ASSE.length+2;t+=.1){const d=f(t);if(d<m){m=d;b=t}}for(let s=.05;s>1e-4;s/=2)for(const t of[b-s,b+s]){const d=f(t);if(d<m){m=d;b=t}}return b};
// direzioni medie: niente pieghe sul lato interno dell'arco
const liscia=(A,t)=>{let x=0,y=0;for(let k=-4;k<=4;k++){const d=dir(A,t+k*.25),w=5-Math.abs(k);x+=d[0]*w;y+=d[1]*w}const h=Math.hypot(x,y);return[x/h,y/h]};
// lente sul cuore della guerra: Omi, Owari e Kyoto sono piccole ma decisive
const LENTE=[136.55,35.12,300,1.42];let centro;
const memo=new Map(),lente=p=>{const [a,b]=centro,[,,r,m]=LENTE,d=Math.hypot(p[0]-a,p[1]-b);if(!d||d>=r)return p;const t=d/r,k=1+(m-1)*(1-t)**2;return[a+(p[0]-a)*k,b+(p[1]-b)*k]};
export const proj=(o,l)=>{centro||=piana(LENTE[0],LENTE[1]);return lente(piana(o,l))};
const piana=(o,l)=>{const k=o+','+l;if(memo.has(k))return memo.get(k);const q=km([o,l]),t=vicino(q),p=cat(V,t),v=dir(V,t),e=(q[0]-p[0])*-v[1]+(q[1]-p[1])*v[0],P=cat(D,t),d=liscia(D,t),w=cat(L,Math.max(0,Math.min(ASSE.length-1,t)))[0],r=[P[0]+e*w*d[1],P[1]-e*w*d[0]];memo.set(k,r);return r};
// ---------- vecchi confini dentro le prefetture odierne ----------
export const PV=JSON.parse(gunzipSync(fs.readFileSync(new URL('./province.json.gz',import.meta.url))));
// le isole a sud di Tanegashima e di Oshima restano fuori dalla carta
for(const [n,l] of[['Kagoshima',30.15],['Tokyo',34.6]]){const f=PV.Japan.find(q=>q[0]===n);f[1]=f[1].filter(p=>p[0].every((v,i)=>!(i%2)||v>l))}
const S6=1e6,giro=r=>{const o=[];for(let i=0;i<r.length;i+=2)o.push({X:Math.round(r[i]*S6),Y:Math.round(r[i+1]*S6)});return o};
const taglia=(nome,zona,nuovo)=>{const f=PV.Japan.find(q=>q[0]===nome),fa=op=>{const c=new CL.Clipper();c.AddPaths(f[1].map(p=>giro(p[0])),CL.PolyType.ptSubject,true);c.AddPath(giro(zona),CL.PolyType.ptClip,true);const r=[];c.Execute(op,r,1,1);return r.map(p=>[p.flatMap(q=>[q.X/S6,q.Y/S6])])};
  const dentro=fa(CL.ClipType.ctIntersection),fuori=fa(CL.ClipType.ctDifference);f[1]=fuori;PV.Japan.push([nuovo,dentro])};
taglia('Kyōto',[134.7,34.98,135.3,35.02,135.42,35.09,135.55,35.12,135.63,35.2,135.8,35.17,136.2,35.2,136.2,34.5,134.7,34.5],'Yamashiro');
taglia('Hyōgo',[134,35.13,134.42,35.16,134.6,35.21,134.8,35.15,134.95,35.18,135.1,35.1,135.6,35.12,135.6,36,134,36],'Tajima');
taglia('Hyōgo',[134.5,34.1,134.5,34.45,134.88,34.63,135.03,34.625,135.12,34.5,135.12,34.1],'Awaji');
taglia('Hyōgo',[135.0,34.6,135.12,34.72,135.16,34.86,135.22,35.02,135.7,35.2,135.7,34.6],'Settsu ovest');
taglia('Aichi',[136.99,34.4,136.96,34.9,136.99,35.03,137.05,35.12,137.12,35.17,137.1,35.24,137.2,35.6,138.4,35.6,138.4,34.4],'Mikawa');
taglia('Nagano',[137.3,36.12,137.68,36.12,137.78,36.21,137.93,36.25,138.05,36.2,138.18,36.25,138.28,36.13,138.42,36.1,138.5,35.98,138.65,35.9,138.9,35.9,138.9,37.3,137.3,37.3],'Ueda');
const J=['Japan'],Z=(n,p,o,sv,r,at,x={})=>({n,o,w:o,sv,r,c:J,s:[at],pv:{Japan:p.split('|')},at,...x});
export const DEAD=['Japan','South Korea','North Korea'];
export const T={
  // Kyushu
  sjsat:Z('Satsuma',"Kagoshima",'JSH',4,[2,2,3],[130.5,31.75],{ind:1,cap:1,vc:'Kagoshima'}),
  sjhyu:Z('Hyuga','Miyazaki','JSH',2,[0,2,2],[131.35,32.1]),
  sjhig:Z('Higo','Kumamoto','JTO',3,[1,1,3],[130.78,32.7],{ind:1,vc:'Kumamoto'}),
  sjhiz:Z('Hizen','Saga|Nagasaki','JSH',2,[2,0,1],[130.1,33.22]),
  sjchi:Z('Chikuzen','Fukuoka','JMO',3,[2,1,2],[130.68,33.55],{vc:'Hakata'}),
  sjbun:Z('Bungo','Ōita','JTO',2,[0,1,2],[131.4,33.22]),
  // Chugoku
  sjnag:Z('Nagato','Yamaguchi','JMO',2,[1,1,1],[131.6,34.22]),
  sjizu:Z('Izumo','Shimane','JMO',3,[3,2,0],[132.75,35.15]),
  sjaki:Z('Aki','Hiroshima','JMO',4,[1,3,3],[132.75,34.58],{ind:1,cap:1,vc:'Hiroshima'}),
  sjbiz:Z('Bizen','Okayama','JTY',3,[1,3,2],[133.8,34.88],{ind:1,vc:'Okayama'}),
  sjina:Z('Inaba','Tottori|Tajima','JMO',2,[0,1,1],[134.05,35.4]),
  sjhar:Z('Harima','Hyōgo','JTY',2,[1,0,3],[134.7,34.95]),
  sjtan:Z('Tango','Kyōto','JTO',2,[0,1,1],[135.3,35.38]),
  // Shikoku
  sjiyo:Z('Iyo','Ehime','JTO',2,[1,1,1],[132.85,33.62]),
  sjtos:Z('Tosa','Kōchi','JMO',2,[0,1,2],[133.35,33.6]),
  sjawa:Z('Awa','Tokushima|Kagawa|Awaji','JTY',2,[1,0,2],[134.2,33.98]),
  // Kinai
  sjset:Z('Settsu','Ōsaka|Settsu ovest','JTY',5,[4,3,3],[135.45,34.8],{ind:1,cap:1,vc:'Osaka'}),
  sjyam:Z('Yamashiro','Yamashiro','JTY',4,[3,1,1],[135.7,34.98],{vc:'Kyoto'}),
  sjyat:Z('Yamato','Nara|Wakayama','JTY',2,[0,1,2],[135.85,34.3]),
  sjomi:Z('Omi','Shiga','JTY',3,[1,2,3],[136.25,35.05],{ind:1,vc:'Sawayama'}),
  sjise:Z('Ise','Mie','JTO',2,[1,0,2],[136.4,34.6]),
  // centro e Tokaido
  sjmin:Z('Mino','Gifu','JTY',3,[0,2,2],[136.95,35.65],{vc:'Gifu'}),
  sjowa:Z('Owari','Aichi','JTO',3,[1,2,3],[136.9,35.17],{ind:1,vc:'Kiyosu'}),
  sjmik:Z('Mikawa','Mikawa','JTO',2,[0,1,2],[137.35,34.98]),
  sjsur:Z('Suruga','Shizuoka','JTO',3,[1,2,1],[138.15,35],{vc:'Sunpu'}),
  sjsag:Z('Sagami','Kanagawa','JTO',2,[1,1,1],[139.2,35.42]),
  sjmus:Z('Musashi','Tokyo|Saitama','JTO',5,[3,3,4],[139.4,35.87],{ind:1,cap:1,vc:'Edo'}),
  sjkaz:Z('Kazusa','Chiba','JTO',2,[1,0,3],[140.2,35.5]),
  sjhit:Z('Hitachi','Ibaraki','JTO',2,[1,1,2],[140.3,36.4]),
  sjsmt:Z('Shimotsuke','Tochigi|Gunma','JTO',3,[0,2,2],[139.45,36.58],{ind:1,vc:'Utsunomiya'}),
  sjkai:Z('Kai','Yamanashi','JTO',2,[2,1,0],[138.6,35.62]),
  sjshn:Z('Shinano','Nagano','JTO',2,[0,1,2],[137.9,35.85]),
  sjued:Z('Ueda','Ueda','JTY',2,[0,2,1],[138.25,36.5]),
  // Hokuriku
  sjech:Z('Echizen','Fukui','JTY',2,[1,1,2],[136.5,35.95]),
  sjkag:Z('Kaga','Ishikawa|Toyama','JTO',3,[2,1,3],[136.95,36.55],{vc:'Kanazawa'}),
  sjego:Z('Echigo','Niigata','JTO',2,[3,0,2],[138.75,37.2]),
  // Nord
  sjaiz:Z('Aizu','Fukushima','JTY',4,[1,3,3],[140.1,37.4],{ind:1,vc:'Wakamatsu'}),
  sjdew:Z('Dewa','Yamagata|Akita','JDA',3,[1,2,3],[140.2,38.75]),
  sjmiy:Z('Miyagi','Miyagi','JDA',4,[2,3,3],[140.9,38.4],{ind:1,cap:1,vc:'Iwadeyama'}),
  sjnan:Z('Nanbu','Iwate|Aomori','JDA',2,[1,2,1],[141.2,39.6]),
};
export const S={sjmsa:['Mare di Satsuma',[[129.6,31.8]]],sjmge:['Mare di Genkai',[[130,34.15]]],sjmok:['Mare di Oki',[[133.2,35.9]]],sjmwa:['Baia di Wakasa',[[135.6,36.1]]],sjmec:['Mare di Echigo',[[138,37.6]]],
  sjmse:['Mare Interno',[[132.2,33.85],[133.5,34.25]]],sjmos:['Canale di Kii',[[135.2,34.5]]],sjmto:['Mare di Tosa',[[133.3,32.6]]],sjmku:['Mare di Kumano',[[137,34.1]]],sjmsg:['Golfo di Sagami',[[139.3,34.85]]],sjmka:['Mare di Kashima',[[141.6,36.6]]]};
export const STRAITS=[],DAMS=[],GRID=[[],[]];
// Shimonoseki e Naruto: bracci di mare che si passano in barca; niente strada tra Etchu e l’alto Shinano, chiusa dalle Alpi
export const LINKS=[['sjnag','sjchi'],['sjawa','sjhar']],NOLINK=[['sjkag','sjued']];
export const CONVOYS=[['sjmse','sjaki',0,1,2],['sjmge','sjchi',2,0,1],['sjmsa','sjsat',1,1,1],['sjmos','sjset',2,1,1],['sjmsg','sjmus',2,1,1],['sjmku','sjowa',0,1,2],['sjmka','sjmiy',0,1,1],['sjmec','sjego',2,0,0],['sjmwa','sjkag',1,0,2],['sjmok','sjizu',2,0,0],['sjmse','sjiyo',0,1,1]];
export const RELIEF=[['m',137.65,36.75,137.6,35.7,9,.12],['m',138.2,35.7,138.1,35.2,5,.08],['m',136.75,36.2,136.9,36,3,.1],['m',138.5,36.85,139.4,36.95,7,.08],['m',140.8,40.4,140.75,38.9,10,.1],['m',140.35,38,140,37.6,4,.1],['m',139.6,37.1,139.8,37.2,3,.06],['m',132.3,34.75,134.2,35.2,11,.06],['m',133.1,33.77,134.05,33.85,6,.05],['m',135.9,34.15,135.75,33.95,4,.1],['m',131.1,32.95,131.3,32.6,4,.1],['m',131,32.3,130.8,32.05,3,.08],['m',138.7,35.95,138.95,35.95,3,.06],['m',138.73,35.36,138.73,35.36,1,0],['m',140.1,39.1,140,38.6,3,.08],['f',141.3,40.3,141.5,39.3,6,.1],['f',140.5,40.3,140.3,39.4,5,.1],['f',137.3,35.55,137.35,35.3,3,.06],['f',135.5,33.95,136.15,34.1,5,.12],['f',135.4,35.3,135.6,35.25,3,.06],['f',133.4,35.1,134.4,35.1,4,.05],['f',131.2,32.2,131.3,31.9,3,.08],['f',133,33.45,133.6,33.65,4,.05],['f',139.3,37.3,139.6,37.6,3,.08],['f',138.2,34.95,138,35.1,2,.05],['f',136.4,34.3,136.35,34.5,2,.05]];
