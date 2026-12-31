// Attrezzi da disegno per le figure delle epoche: curve morbide, arti con luce e ombra, ali, vele. Solo geometria e tavolozze fisse.
const r=v=>+v.toFixed(1),pt=p=>`${r(p[0])} ${r(p[1])}`,rot=(x,y,a)=>{const c=Math.cos(a),s=Math.sin(a);return[x*c-y*s,x*s+y*c]};
// una curva passa per ogni punto; «!» segna uno spigolo. T sono le tangenti
const seg=(a,ta,b,tb)=>`C${r(a[0]+ta[0])} ${r(a[1]+ta[1])} ${r(b[0]-tb[0])} ${r(b[1]-tb[1])} ${pt(b)}`;
const aperta=P=>{const T=P.map((q,i)=>{if(q[3])return[0,0];const a=P[i-1]||q,b=P[i+1]||q;return[(b[0]-a[0])/6,(b[1]-a[1])/6]});return P.slice(1).map((b,k)=>seg(P[k],T[k],b,T[k+1])).join('')};
const leggi=(s,x=0,y=0,a=0,k=1,fx=1)=>s.trim().split(/\s+/).map(t=>{const c=t.endsWith('!'),[u,v]=(c?t.slice(0,-1):t).split(',').map(Number),[X,Y]=rot(u*k*fx,v*k,a);return[X+x,Y+y,0,c]});
// forma chiusa: .d il tracciato, .f(i,j,'punti interni') una fetta che segue lo stesso bordo dal punto i al punto j
export const forma=(s,x,y,a,k,fx)=>{const P=leggi(s,x,y,a,k,fx),n=P.length,T=P.map((q,i)=>{if(q[3])return[0,0];const a=P[(i+n-1)%n],b=P[(i+1)%n];return[(b[0]-a[0])/6,(b[1]-a[1])/6]}),giro=(i,j)=>{if(i>=n||j>=n)throw Error(`fetta ${i},${j} su ${n}: ${s}`);let d='';for(let k=i;k!==j;k=(k+1)%n)d+=seg(P[k],T[k],P[(k+1)%n],T[(k+1)%n]);return d};
  return{P,d:`M${pt(P[0])}${giro(0,n-1)}${seg(P[n-1],T[n-1],P[0],T[0])}Z`,f:(i,j,q='')=>{const I=q?leggi(q,x,y,a,k,fx):[];return`M${pt(P[i])}${giro(i,j)}${aperta([P[j],...I,P[i]].map((p,k,L)=>[p[0],p[1],0,p[3]||!k||k===L.length-1]))}Z`}}};
export const F=(s,...a)=>forma(s,...a).d;
const tan=(P,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l]};
const lato=(P,k)=>P.map((p,i)=>{const t=tan(P,i);return[p[0]+t[1]*p[2]*k,p[1]-t[0]*p[2]*k]});
// arto: punti [x,y,mezza larghezza] lungo l'asse; c quanto sporgono le punte
export const arto=(P,c=.7)=>{const[c0,c1]=[].concat(c,c),A=lato(P,1),B=lato(P,-1).reverse(),n=P.length-1,t=tan(P,n),u=tan(P,0),h=P[n][2]*c1*1.33,g=P[0][2]*c0*1.33,e=(q,t,h)=>`${r(q[0]+t[0]*h)} ${r(q[1]+t[1]*h)}`;return`M${pt(A[0])}${aperta(A)}C${e(A[n],t,h)} ${e(B[0],t,h)} ${pt(B[0])}${aperta(B)}C${e(B[n],u,-g)} ${e(A[0],u,-g)} ${pt(A[0])}Z`};
// striscia lungo un arto, fra due scostamenti dall'asse (da -1 a 1; 1 è il lato in luce)
const verso=P=>{let d=0;P.forEach((p,i)=>{const t=tan(P,i);d+=(t[1]*-.5+t[0]*.86)*p[2]});return d>=0?1:-1};
export const striscia=(P,a,b)=>{const v=verso(P),A=lato(P,a*v),B=lato(P,b*v).reverse();return`M${pt(A[0])}${aperta(A)}L${pt(B[0])}${aperta(B)}Z`};
// volume: ombra, pieno, luce
export const vol=(P,[D,M,L],c,l=.35,s=.3)=>[[arto(P,c),M],[striscia(P,-1,-s),D],[striscia(P,1,l),L]];
// punto a t (0..1) lungo l'arto: [x,y,mezza larghezza,tx,ty]
export const lungo=(P,t)=>{const n=P.length-1,k=Math.min(n-1,Math.floor(t*n)),u=t*n-k,z=j=>P[Math.max(0,Math.min(n,j))],h=c=>{const[a,b,e,d]=[z(k-1)[c],z(k)[c],z(k+1)[c],z(k+2)[c]];return .5*(2*b+(e-a)*u+(2*a-5*b+4*e-d)*u*u+(3*b-a-3*e+d)*u*u*u)},g=(c)=>{const[a,b,e,d]=[z(k-1)[c],z(k)[c],z(k+1)[c],z(k+2)[c]];return .5*((e-a)+2*(2*a-5*b+4*e-d)*u+3*(3*b-a-3*e+d)*u*u)},tx=g(0),ty=g(1),l=Math.hypot(tx,ty)||1;return[h(0),h(1),Math.max(0,h(2)),tx/l,ty/l]};
// creste di punte sul lato in luce: da t0 a t1, n punte alte h
export const creste=(P,t0,t1,n,h,f)=>{const v=verso(P);let d='';for(let i=0;i<n;i++){const t=t0+(t1-t0)*i/Math.max(1,n-1),[x,y,w,a,b]=lungo(P,t),H=typeof h==='function'?h(i/Math.max(1,n-1)):h,X=x+b*w*v*.8,Y=y-a*w*v*.8,q=H*.42;d+=`M${r(X+a*q)} ${r(Y+b*q)}L${r(X+b*v*H-a*H*.55)} ${r(Y-a*v*H-b*H*.55)}L${r(X-a*q)} ${r(Y-b*q)}Z`}return[d,f]};
// squame: mezzelune in fila, scostate dall'asse di o
export const squame=(P,t0,t1,n,o,q,f)=>{const v=verso(P);let d='';for(let i=0;i<n;i++){const[x,y,w,a,b]=lungo(P,t0+(t1-t0)*i/Math.max(1,n-1)),X=x+b*w*v*o,Y=y-a*w*v*o,g=(u,z)=>`${r(X+a*u-b*z)} ${r(Y+b*u+a*z)}`;d+=`M${g(q*.4,-q)}Q${g(-q*1.5,0)} ${g(q*.4,q)}Q${g(-q*.7,0)} ${g(q*.4,-q)}Z`}return[d,f]};
// solchi di traverso (piastre del ventre), fra gli scostamenti a e b
export const solchi=(P,t0,t1,n,a0,b0,w0,f)=>{const v=verso(P);let d='';for(let i=0;i<n;i++){const[x,y,w,a,b]=lungo(P,t0+(t1-t0)*i/Math.max(1,n-1)),q=(o,u)=>`${r(x+b*w*v*o+a*u)} ${r(y-a*w*v*o+b*u)}`;d+=`M${q(a0,0)}L${q(b0,-w0)}L${q(b0,w0)}Z`}return[d,f]};
// ala di pipistrello: W polso, T punte delle dita, E attacco al corpo, G gomito, R spalla
export const alaPelle=({R,G,W,T,E},[mD,mM,mL],ossa,sp=2,curva=.1)=>{const Q=[],mid=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k],arc=t=>{const m=mid(W,t,.5),dx=t[0]-W[0],dy=t[1]-W[1];return[m[0]-dy*curva*(ala.v||1),m[1]+dx*curva*(ala.v||1)]},ala={v:(T[0][0]-W[0])*(T[T.length-1][1]-W[1])-(T[0][1]-W[1])*(T[T.length-1][0]-W[0])>0?-1:1};
  T.forEach((t,i)=>{const n=T[i+1],c=arc(t);if(n){const e=arc(n),s=mid(mid(t,n,.5),W,.3),z=mid(mid(t,n,.5),W,.15);Q.push([`M${pt(W)}Q${pt(c)} ${pt(t)}Q${pt(s)} ${pt(n)}Q${pt(e)} ${pt(W)}Z`,mM],[`M${pt(W)}L${pt(z)}Q${pt(mid(z,n,.45))} ${pt(n)}Q${pt(e)} ${pt(W)}Z`,mD],[`M${pt(W)}Q${pt(c)} ${pt(t)}Q${pt(mid(t,c,.4))} ${pt(mid(t,z,.35))}Z`,mL])}
    else{const s=mid(mid(t,E,.5),G,.28);Q.push([`M${pt(W)}Q${pt(c)} ${pt(t)}Q${pt(s)} ${pt(E)}L${pt(R)}L${pt(G)}Z`,mM],[`M${pt(G)}L${pt(mid(mid(t,E,.5),G,.14))}Q${pt(mid(s,E,.6))} ${pt(E)}L${pt(R)}Z`,mD],[`M${pt(W)}Q${pt(c)} ${pt(t)}Q${pt(mid(t,c,.4))} ${pt(mid(t,s,.4))}Z`,mL])}});
  T.forEach(t=>{const c=arc(t);Q.push([arto([[...W,sp*.75],[(W[0]+2*c[0]+t[0])/4,(W[1]+2*c[1]+t[1])/4,sp*.5],[...t,.3]]),ossa[1]])});
  Q.push(...vol([[...R,sp*2.4],[...mid(R,G,.5),sp*1.9],[...G,sp*1.25]],ossa),...vol([[...G,sp*1.3],[...mid(G,W,.45),sp*1.35],[...W,sp*.85]],ossa));return Q};
// ala piumata: B bordo d'attacco dalla spalla alla punta; angoli e lunghezze delle penne dalla spalla alla punta
export const alaPiume=(B,a0,a1,l0,l1,n,[c1,c2,c3],w=3.4)=>{const Q=[],fila=(n,k,w,a,b,o)=>{for(let i=n-1;i>=0;i--){const t=o+(1-o)*i/(n-1),[x,y]=lungo(B,t),g=a0+(a1-a0)*t,l=(l0+(l1-l0)*t+Math.sin(t*Math.PI)*Math.abs(l1-l0)*.15)*k,c=Math.cos(g),s=Math.sin(g),P=[[x,y,w*.7],[x+c*l*.6,y+s*l*.6,w],[x+c*l*.86,y+s*l*.86,w*.8],[x+c*l,y+s*l,w*.2]];Q.push([arto(P),a],[striscia(P,1,.35),b])}};fila(n,1,w,...c1,.04);fila(Math.round(n*.9),.62,w*1.05,...c2,.02);fila(Math.round(n*.8),.32,w*1.05,c3[0],c3[1],0);Q.push(...vol(B,[c3[0],c3[1],c3[2]||c3[1]]));return Q};
// vela gonfia verso destra
export const vela=(x,y,w,h,g,[D,M,L],righe=0)=>{const a=x-w/2,b=x+w/2,q=(X,k)=>X+g*4*k*(1-k),R=(k0,k1,f)=>[`M${r(q(a,0)+w*k0)} ${r(y)}H${r(a+w*k1)}Q${r(a+w*k1+g*2)} ${r(y+h*.5)} ${r(a+w*k1)} ${r(y+h)}H${r(a+w*k0)}Q${r(a+w*k0+g*2)} ${r(y+h*.5)} ${r(a+w*k0)} ${r(y)}Z`,f];return[R(0,1,M),R(0,.3,L),R(.72,1,D),...Array.from({length:righe},(_,i)=>R((i*2+1)/(righe*2+1),(i*2+2)/(righe*2+1),'#efe7cf'))]};
// sposta, gira o ingrandisce un gruppo già disegnato (matrici composte)
export const tra=(L,m)=>L.map(([d,f,n])=>{if(!n)return[d,f,m];const[a,b,c,e,x,y]=m,[A,B,C,E,X,Y]=n;return[d,f,[a*A+c*B,b*A+e*B,a*C+c*E,b*C+e*E,a*X+c*Y+x,b*X+e*Y+y]]});
export const poli=(...P)=>'M'+P.map(pt).join('L')+'Z';
// tavolozze fisse [ombra, pieno, luce]
export const CUOIO=['#3b2517','#6b4529','#94643d'],PELLE=['#bd7d56','#e8b48c','#f7d2ac'],FERRO=['#4b5559','#87939a','#cdd7da'],FERRON=['#23292b','#434c50','#6f7b80'],OSSO=['#a2946f','#ddd0a9','#f8f0d6'],LEGNO=['#53351f','#7d5231','#a8744a'],ORO=['#8a5f1c','#d2a03c','#f8de8c'],SASSO=['#575a53','#87877b','#b9b6a5'],ORCO=['#475a3b','#718558','#9cad7a'],PALLIDO=['#5a6b5d','#8c9f8a','#b9c7b0'];
export const NAZ=p=>[p.D,p.M,p.L],NAZS=p=>[p.X,p.D,p.M],NAVE=p=>[p.sD,p.sM,p.sL];
// stivale con la punta a destra, caviglia in x,y
export const stivale=(x,y,a,[D,M,L],k=1)=>{const s=forma('-3.4,-5.5! 3.2,-5.5! 3.8,-1.5 9.5,1 10.5,4! -3.8,4!',x,y,a,k);return[[s.d,M],[s.f(4,0,'-2.5,2 -1.5,-1'),D],[s.f(1,3,'6,1.2 2,-1'),L]]};
// testa di profilo: naso a destra
export const testa=(x,y,[D,M,L],k=1,a=0)=>{const s=forma('-4.6,-1 -3.4,-5 1,-6 4.4,-3.8 4.8,-1.4 6.7,.9! 4.9,1.6 5,3.2 3.8,5.4 .8,5.6 -1.2,4.4 -1.6,7! -5,6! -4.8,2',x,y,a,k);return[[s.d,M],[s.f(5,12,'0,2.6 2.4,.4'),D],[s.f(1,4,'2.4,-2.6 -.6,-3.2'),L]]};
// forma con ombra e luce: om e lu sono fette [i,j,'punti interni']
export const tre=(s,[D,M,L],om,lu,...a)=>{const q=forma(s,...a);return[[q.d,M],...(om?[[q.f(...om),D]]:[]),...(lu?[[q.f(...lu),L]]:[])]};
// come tre, ma tutta a spigoli: lamiere, rocce, corazze
const vivo=s=>s.replace(/(\d)(?=\s|$)/g,'$1!');
export const pan=(s,c,om,lu,...a)=>tre(vivo(s),c,om&&[om[0],om[1],vivo(om[2]||'')],lu&&[lu[0],lu[1],vivo(lu[2]||'')],...a);
export const braccio=(A,G,M,w,c,pelle)=>[...vol([[...A,w],[...G,w*.85],[...M,w*.62]],c,[.8,.3]),...(pelle?[[arto([[...M,w*.62],[M[0]+(M[0]-G[0])*.12,M[1]+(M[1]-G[1])*.12,w*.62]],1),pelle[1]]]:[])];
