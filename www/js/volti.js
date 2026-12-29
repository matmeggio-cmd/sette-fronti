// I volti dei comandanti: ossatura, occhi, naso, bocca, rughe e capelli sono diversi per ognuno.
// Disegni in stile manifesto: richiamano la persona storica, non copiano fotografie.
const f1=v=>v.toFixed(1),p=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,l=(d,w,c)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// curva morbida che passa per tutti i punti
const via=P=>{let s='';for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],c=P[i+1],d=P[i+2]||c;s+=`C${f1(b[0]+(c[0]-a[0])/6)} ${f1(b[1]+(c[1]-a[1])/6)} ${f1(c[0]-(d[0]-b[0])/6)} ${f1(c[1]-(d[1]-b[1])/6)} ${f1(c[0])} ${f1(c[1])}`}return s};
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
// t tempie, z zigomi, j mascella (a quota jy), m mento (a quota c), collo n
// g distanza degli occhi, a larghezza, o apertura, oy quota, pl palpebra pesante, inc inclinazione, bo borse
// sb spessore delle sopracciglia, ab angolo (positivo: accigliato), arc arco, nx larghezza del naso, ny punta, gob gobba, pa punta tonda
// my quota della bocca, mw larghezza, mc curva (positiva: sorriso), lb labbra
export function volto(q){const {t=16.5,z=17,j=12,jy=65,m=6,c=74,n=10.5,s='#e8b48c',d='#c98a62',h='#4a3a30',or=1,oy=46,g=8,a=4.2,o=2.6,pl=0,inc=0,bo=0,ir='#3b2a20',sb=2,ab=0,arc=1.6,cb=h,nx=3.8,ny=57,gob=0,pa=0,my=65.500,mw=6,mc=0,lb=1,nl=1,zc=0,fos=0,dop=0,fro=0,lin=0,lab='#a8574a',x='',top=20}=q;
  const R=[[0,top],...(top<16?[[t*.5,top+1.8],[t*.88,top+9],[t*1.02,top+19]]:[[t*.78,top+3],[t,34]]),[z*1.01,44],[z,52],[(z*.45+j*.55)+.6,jy-5],[j,jy],[(j+m)/2+.5,c-3],[m*.72,c-.4],[0,c]],D=R.map(([u,y])=>[50+u,y]),S=[...R].reverse().map(([u,y])=>[50-u,y]),ln=mix(d,'#3a1510',.55),ds=mix(d,'#5a2a1c',.35),lu=mix(s,'#fff1dc',.45);
  const orec=k=>{const X=50+k*(z+.4),r=3.4*or,y=48.5;return`<ellipse cx="${f1(X+k*or*.6)}" cy="${y}" rx="${f1(r)}" ry="${f1(6*or)}" fill="${k<0?s:d}"/>`+l(`M${f1(X+k*r*.9)} ${f1(y-3*or)}Q${f1(X+k*r*.1)} ${y-1} ${f1(X+k*r*.4)} ${f1(y+3*or)}`,1,ds)};
  let r=p(`M${50-n} 58H${50+n}V72L${50+Math.max(n,14)} 80L50 90L${50-Math.max(n,14)} 80L${50-n} 72Z`,d)+p(`M${50-n} ${c-8}Q50 ${c+9} ${50+n} ${c-8}V${c-1}Q50 ${c+12} ${50-n} ${c-1}Z`,ds)+(dop?p(`M${50-j*.98} ${jy}C${50-j} ${c+dop} ${50+j} ${c+dop} ${50+j*.98} ${jy}Z`,mix(s,d,.55))+l(`M${50-m-2} ${c+dop*.38}Q50 ${c+dop*.8} ${50+m+2} ${c+dop*.38}`,1,ds):'');
  r+=orec(-1)+orec(1)+p(`M50 ${top}`+via(D)+via(S)+'Z',s)
   // lato in ombra: segue la fronte, il naso e il mento
   +p(`M50 ${top}`+via(D)+`C${50+m*.3} ${c-3} 53 ${my+4} 51 ${my+2}C52 ${my-3} 54 ${ny+3} ${50+nx*.7} ${ny+1}L${51+gob*.6} 47C53 41 53 30 50 ${top}Z`,d)
   +p(`M${50-z*.86} 51Q${50-z*.5} ${54.5} ${50-g*.45} 52.500Q${50-z*.5} ${58} ${50-z*.86} 51Z`,lu,'opacity=".55"');
  // zigomi scavati, solchi, fossetta, mascelle cadenti
  if(zc)r+=[-1,1].map(k=>p(`M${f1(50+k*z*.97)} 53Q${f1(50+k*(z*.62))} ${57} ${f1(50+k*(j*.62))} ${jy+1}Q${f1(50+k*(j+.4))} ${jy-3} ${f1(50+k*z*.97)} 53Z`,k<0?mix(s,d,.75):ds,`opacity="${zc}"`)).join('');
  if(nl)r+=[-1,1].map(k=>l(`M${f1(50+k*(nx+1.1))} ${ny}Q${f1(50+k*(mw+2.2))} ${f1(ny+3)} ${f1(50+k*(mw+2.4))} ${f1(my+nl)}`,.7+nl*.3,ds)).join('');
  if(dop)r+=[-1,1].map(k=>l(`M${f1(50+k*(mw+3))} ${my+2}Q${f1(50+k*(mw+5))} ${my+6} ${f1(50+k*(mw+1.500))} ${c-1}`,1,ds)).join('');
  if(fos)r+=l(`M50 ${c-5}V${c-2}`,1.5,ds);
  if(lin)r+=[-1,1].flatMap(k=>[-1,1].map(e=>l(`M${f1(50+k*(g+a+1.2))} ${f1(oy+e*.8)}L${f1(50+k*(g+a+3.6))} ${f1(oy+e*2.4)}`,.8,ds))).join('');
  if(fro)r+=Array.from({length:fro},(_,i)=>l(`M${50-t*.55} ${f1(33.5-i*3.6)}Q50 ${f1(32-i*3.6)} ${50+t*.55} ${f1(33.5-i*3.6)}`,.9,ds)).join('');
  // occhi
  for(const k of[-1,1]){const X=50+k*g,pel=k<0?s:d,yi=oy+k*0,ext=oy-inc*.5,int=oy+inc*.5,x0=k<0?X-a:X+a,x1=k<0?X+a:X-a,sup=`Q${f1(X)} ${f1(yi-o*1.75)}`,inf=`Q${f1(X)} ${f1(yi+o*1.05)}`;
    r+=p(`M${f1(x0)} ${f1(ext)}${sup} ${f1(x1)} ${f1(int)}${inf} ${f1(x0)} ${f1(ext)}Z`,'#f8efe0')+`<circle cx="${f1(X)}" cy="${f1(yi-.25)}" r="${f1(Math.min(2,o*.78))}" fill="${ir}"/><circle cx="${f1(X)}" cy="${f1(yi-.25)}" r=".8" fill="#120d0b"/><circle cx="${f1(X+.7)}" cy="${f1(yi-.9)}" r=".5" fill="#fff"/>`
     +(pl?p(`M${f1(x0)} ${f1(ext)}Q${f1(X)} ${f1(yi-o*1.75-1.6)} ${f1(x1)} ${f1(int)}Q${f1(X)} ${f1(yi-o*1.75+pl*2.4)} ${f1(x0)} ${f1(ext)}Z`,mix(pel,d,.5))+l(`M${f1(x0)} ${f1(ext)}Q${f1(X)} ${f1(yi-o*1.75+pl*2.4)} ${f1(x1)} ${f1(int)}`,1.2,'#2a1712'):l(`M${f1(x0)} ${f1(ext)}${sup} ${f1(x1)} ${f1(int)}`,1.3,'#2a1712'))
     +(bo?l(`M${f1(X-a*.8)} ${f1(yi+o+1)}Q${f1(X)} ${f1(yi+o+1.6+bo)} ${f1(X+a*.8)} ${f1(yi+o+1)}`,.9,ds):'');
    // sopracciglio: più spesso verso il naso, si assottiglia fuori
    const bi=50+k*Math.max(1.8,g-a-.6),be=50+k*(g+a+1.6),by=oy-5.2;r+=p(`M${f1(bi)} ${f1(by+ab)}Q${f1(X+k)} ${f1(by-arc-sb*.5)} ${f1(be)} ${f1(by+1.2-ab*.4)}Q${f1(X+k)} ${f1(by-arc+sb*.75)} ${f1(bi+k*.4)} ${f1(by+ab+sb)}Z`,cb,`stroke="${cb}" stroke-width=".5" stroke-linejoin="round"`)}
  // naso
  r+=p(`M50 ${oy-1}C${f1(51.5+gob)} ${oy+3} ${f1(51+gob*1.3)} ${ny-5} ${f1(50+nx*.55)} ${ny-3}C${f1(50+nx*1.15)} ${ny-2.4} ${f1(50+nx*1.12)} ${ny+1.4} ${f1(50+nx*.6)} ${ny+1.2}Q50 ${f1(ny+2.8+gob*.7)} ${f1(50-nx*.35)} ${ny+1.2}C50 ${ny-2} 50 ${oy+4} 50 ${oy-1}Z`,ds,'opacity=".72"')
   +(pa?`<ellipse cx="49.300" cy="${ny-1}" rx="${f1(nx*.62)}" ry="${f1(1.5+pa)}" fill="${mix(s,'#d9775a',.22)}"/>`:'')
   +l(`M${f1(50-nx*.6)} ${ny-2.8}C${f1(50-nx*1.15)} ${ny-2} ${f1(50-nx*1.1)} ${ny+1.2} ${f1(50-nx*.55)} ${ny+1}Q50 ${f1(ny+2.6+gob*.7)} ${f1(50+nx*.6)} ${ny+1}`,1.1,ln);
  if(gob)r+=l(`M48.500 ${oy+1.5}Q${f1(47.2-gob*.3)} ${oy+4} 48.600 ${ny-4}`,1,lu);
  // bocca
  r+=q.ride?p(`M${50-mw} ${my-1}Q50 ${my+1.6} ${50+mw} ${my-1}Q${50+mw*.7} ${my+5.6} 50 ${my+5.8}Q${50-mw*.7} ${my+5.600} ${50-mw} ${my-1}Z`,'#6d2a24')+p(`M${50-mw*.86} ${my-.1}Q50 ${my+2} ${50+mw*.86} ${my-.1}Q${50+mw*.6} ${my+3.6} 50 ${my+3.8}Q${50-mw*.6} ${my+3.6} ${50-mw*.86} ${my-.1}Z`,'#fffaf0')
   :p(`M${50-mw} ${f1(my-mc)}Q${50-mw*.4} ${f1(my-lb*1.5+mc*.2)} 50 ${f1(my-lb*.7+mc*.4)}Q${50+mw*.4} ${f1(my-lb*1.5+mc*.2)} ${50+mw} ${f1(my-mc)}Q50 ${f1(my+lb*2.7+mc*1.6)} ${50-mw} ${f1(my-mc)}Z`,lab,'opacity=".8"')+l(`M${50-mw} ${f1(my-mc)}Q50 ${f1(my+mc*1.3)} ${50+mw} ${f1(my-mc)}`,1.4,'#5e2620');
  return r+x}
// baffi e altri dettagli
const baf=(c,w,y,h,su=0)=>p(`M50 ${y}C${50+w*.3} ${y-h*.7} ${50+w*.75} ${y-h*.3} ${50+w} ${y+h*.7-su}C${50+w*.7} ${y+h*1.1} ${50+w*.3} ${y+h} 50 ${y+h*.55}C${50-w*.3} ${y+h} ${50-w*.7} ${y+h*1.1} ${50-w} ${y+h*.7-su}C${50-w*.75} ${y-h*.3} ${50-w*.3} ${y-h*.7} 50 ${y}Z`,c)+p(`M50 ${y}C${50+w*.3} ${y-h*.7} ${50+w*.75} ${y-h*.3} ${50+w} ${y+h*.7-su}C${50+w*.7} ${y+h*1.1} ${50+w*.3} ${y+h} 50 ${y+h*.55}Z`,mix(c,'#2a211b',.28));
const lati=(c,t,y=50,w=4)=>[-1,1].map(k=>p(`M${50+k*(t+1)} 30L${50+k*(t+1.3)} ${y}Q${50+k*(t-1)} ${y-3} ${50+k*(t-w)} 34L${50+k*(t-w)} 30Z`,k<0?c:mix(c,'#1c1512',.3))).join('');
const occh=(c,r,q=0,g=8.6,y=46.5)=>[-1,1].map(k=>q?`<rect x="${50+k*g-r}" y="${y-r*.72}" width="${r*2}" height="${r*1.5}" rx="1.800" fill="#fff3" stroke="${c}" stroke-width="1.700"/>`:`<circle cx="${50+k*g}" cy="${y}" r="${r}" fill="#fff3" stroke="${c}" stroke-width="1.500"/>`).join('')+l(`M${50-g+r} ${y-.6}Q50 ${y-2} ${50+g-r} ${y-.6}M${50-g-r} ${y-1}L31.500 ${y-2}M${50+g+r} ${y-1}L68.500 ${y-2}`,1.500,c);
// colori della pelle: chiara, rosata, olivastra, abbronzata, ambrata, dorata, bruna
const P={ch:['#f1c7a5','#d49c78'],ro:['#efb596','#cb8566'],ol:['#dba67a','#b1764e'],ab:['#d99b6c','#ad6b43'],am:['#e8bd8d','#c48f5e'],do:['#dfae7c','#b67f50'],br:['#c98f61','#99643f']},k=(c,o)=>volto({s:P[c][0],d:mix(P[c][1],P[c][0],.22),...o});
export const VOLTI={
  // mascella enorme, mento con la fossetta, bocca serrata
  USSR:k('ro',{t:17.5,z:18.5,j:16.5,jy:67,m:10,c:77,n:13,h:'#5a4636',oy:46.5,g:8.2,a:3.9,o:2,pl:.7,ab:1.4,sb:2.6,arc:.8,ir:'#4a6470',nx:4.6,ny:58,pa:.8,my:67,mw:7,mc:-.5,lb:.45,nl:1.4,fos:1,x:lati('#5a4636',17.5,47)}),
  // volto asciutto e cotto dal sole, rughe agli occhi, labbra sottili
  GER:k('ab',{t:16.3,z:16.4,j:12,jy:66,m:6.5,c:76,h:'#7a6248',g:7.6,a:4,o:2,ab:.6,sb:1.7,arc:1,ir:'#5d8aa8',nx:3.5,ny:58.5,gob:.7,my:66.5,mw:6.4,mc:.3,lb:.35,nl:1.8,fos:1,lin:1,x:lati('#7a6248',16.3,45)}),
  // viso scarno, orecchie grandi, naso lungo e appuntito, baffetti
  UK:k('ch',{t:15.5,z:14.6,j:8.6,jy:66,m:3.6,c:77,n:8,or:1.35,h:'#9a8f80',g:6.7,a:3.6,o:2.3,pl:.35,bo:1,sb:1.9,arc:2.2,ir:'#5b86a3',nx:2.9,ny:60,gob:1.7,my:68,mw:4.3,mc:-.2,lb:.4,nl:1.2,zc:.8,x:baf('#a2947f',5.4,62.6,2.6)}),
  // viso pieno, doppio mento, sopracciglia folte e scure
  ITA:k('ol',{t:17,z:18.8,j:16,jy:66,m:9,c:73.5,n:14,dop:7,h:'#3f342b',g:8.4,a:4.3,o:2.9,bo:1.2,sb:3.4,arc:2.2,ir:'#4b3020',nx:5,ny:57,pa:1.4,my:65,mw:5.6,mc:.5,lb:1.2,nl:1,x:lati('#6f675e',17,48)}),
  // testa rotonda e compatta, capelli rasati, labbra piene, sguardo calmo
  JAP:k('do',{t:17,z:18.4,j:14.6,jy:63,m:8,c:71.5,n:12,or:1.15,h:'#2b2522',oy:47,g:8.6,a:4.2,o:1.7,pl:.35,inc:.7,sb:1.5,arc:2.6,nx:4.8,ny:57,pa:.7,my:64.5,mw:5,lb:1.6,nl:.5,x:lati('#4c4541',17,42,3)}),
  // zigomi larghi, fronte ampia, bocca grande, baffi appena accennati
  CHN:k('am',{t:16.5,z:19.2,j:12,jy:65,m:6,c:75,h:'#231d1a',oy:46.5,g:9.4,a:4.4,o:2.1,inc:1.4,sb:2.7,arc:1,ab:-.6,nx:5.4,ny:58,my:66.5,mw:7.8,mc:.2,lb:1.2,nl:.8,x:lati('#231d1a',16.5,46)}),
  // calvo, fronte altissima, sorriso largo, occhi chiari
  USA:k('ro',{t:18,z:17,j:12.6,jy:65,m:7,c:76,top:7,or:1.3,h:'#b7a284',oy:43.5,g:7.8,a:4,o:2.4,sb:1.3,arc:2.4,lin:1,fro:3,ir:'#4f93c4',nx:4.4,ny:55.500,pa:1.2,my:62.500,mw:9.5,ride:1,nl:1.6,x:p('M32.600 45C30 37 30 29 33 23C34.500 28 34.500 36 34.800 42Z','#cbb798')+p('M67.400 45C70 37 70 29 67 23C65.500 28 65.500 36 65.200 42Z','#a08c6e')+p('M37 19Q42 11.500 50 10.500Q43 15 40 22Z','#fff6e6','opacity=".5"')}),
  // viso tondo, guance piene, sorriso appena accennato
  VNN:k('am',{t:16.8,z:18.6,j:14.2,jy:64,m:8,c:71,n:9.5,h:'#2b2522',oy:47,g:8.5,a:4.3,o:2.1,inc:1,sb:1.8,arc:3,nx:4.9,ny:56.5,pa:.9,my:63.5,mw:6.6,mc:1.4,lb:1.1,nl:.6,x:lati('#2b2522',16.8,46)}),
  // magro, guance scavate, occhi stretti e svegli
  VNC:k('br',{t:15.5,z:16.6,j:9.2,jy:65,m:4,c:75,n:8,h:'#231d1a',oy:46.5,g:7.8,a:4.2,o:1.6,inc:2,sb:2,ab:.9,arc:1,nx:4.4,ny:58,my:66.5,mw:5.2,mc:-.4,lb:.9,nl:1.2,zc:.9}),
  // lineamenti scolpiti, mascella quadrata, sopracciglia grigie foltissime
  VNA:k('ab',{t:16.4,z:16.2,j:14.4,jy:68,m:9,c:78,n:12,h:'#a59c8e',oy:46.5,g:7.5,a:3.8,o:2,pl:.7,sb:3.8,ab:.8,arc:.5,cb:'#8f8678',ir:'#4f7f9e',nx:3.8,ny:60,gob:.8,my:69,mw:7,mc:-.3,lb:.5,nl:1.5,fos:1,zc:.4,x:lati('#a59c8e',16.4,48)}),
  // sottilissimo, stanco, occhiaie profonde
  VNS:k('do',{t:15,z:14.8,j:7.4,jy:64,m:3,c:73,n:7.5,h:'#26211e',oy:47,g:7.2,a:4,o:1.9,pl:.55,inc:-.8,bo:2,sb:1.5,ab:-1,arc:1.2,nx:4.2,ny:58,my:65.5,mw:4.6,mc:-.5,lb:1,nl:1.4,zc:1}),
  // giovane, robusto, collo largo
  VNK:k('am',{t:17,z:17.6,j:15.6,jy:66,m:9,c:73.5,n:14,h:'#1d1816',oy:47,g:8.8,a:4.1,o:1.9,inc:1.2,sb:3,ab:1.1,arc:.6,nx:4.6,ny:56.5,my:64.8,mw:5.8,lb:1.5,nl:.3,x:lati('#1d1816',17,45)}),
  // corpulento, guance cadenti, naso largo
  KRN:k('do',{t:17.6,z:19.6,j:18,jy:67,m:11,c:74,n:15,dop:8,h:'#1d1816',oy:46.5,g:8.8,a:3.7,o:1.6,pl:.5,bo:1.4,sb:3.3,arc:1.6,nx:5.8,ny:57.5,pa:1.6,my:66,mw:5.6,mc:-1.1,lb:1.3,nl:1.4,x:lati('#1d1816',17.6,45)}),
  // grinta da mastino: bocca all'ingiù, naso schiacciato, fronte bassa
  KRC:k('do',{t:17.4,z:18.8,j:16.8,jy:67,m:10.5,c:76,n:14,h:'#1d1816',oy:47.5,g:8.2,a:3.7,o:1.7,pl:.7,sb:3.2,ab:1.3,arc:.8,nx:6.2,ny:58.5,pa:1.2,my:68.5,mw:7.6,mc:-.9,lb:1.1,nl:1.7,bo:1}),
  // trentenne, ovale regolare, pelle liscia, sopracciglia dritte
  KRS:k('am',{t:15.8,z:15.8,j:10.4,jy:64,m:5,c:73,n:8.5,h:'#1d1816',oy:47,g:7.7,a:4.5,o:2.4,inc:1,sb:1.9,arc:.2,nx:3.5,ny:57.500,my:65.5,mw:5.4,mc:.9,lb:1.5,nl:0}),
  // ruvido: naso aquilino, zigomi duri, solchi profondi
  KRA:k('ab',{t:16.4,z:17.6,j:12.6,jy:67,m:7.4,c:78,n:12,h:'#8f8a80',oy:46,g:7.2,a:3.7,o:1.8,pl:.8,sb:2.8,ab:1.6,arc:1,cb:'#6f6456',ir:'#4f7088',nx:4.3,ny:60.500,gob:2.4,my:69,mw:6.8,mc:-.6,lb:.35,nl:2.4,lin:1,zc:.7}),
  // lungo, rubicondo, baffi rossicci all'insù, lentiggini
  KRB:k('ro',{t:15.8,z:15.4,j:11,jy:68,m:5.6,c:79,n:9,or:1.2,h:'#a5562e',oy:46,g:7,a:3.8,o:2.5,sb:2,arc:2.6,ir:'#5f9a7c',nx:3.6,ny:59.5,pa:1.1,my:69,mw:5,mc:.7,lb:.8,nl:.7,x:baf('#a5562e',8,62.8,3,3.6)+[[38,54],[41,56.500],[36.500,57],[60,54.500],[63,56],[58.500,57]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r=".7" fill="#a5562e" opacity=".6"/>`).join('')+lati('#a5562e',15.8,48)}),
  // blocco di granito: testa quadrata, guance pesanti, baffoni
  WGE:k('ro',{t:18.4,z:19.8,j:18.6,jy:69,m:12,c:78,n:16,h:'#b9b2a6',oy:46,g:8.6,a:3.7,o:1.7,pl:.9,bo:2,sb:3.4,ab:.5,arc:1.2,cb:'#a29a8c',ir:'#5b7a90',nx:5,ny:58,pa:1.2,my:70,mw:6,mc:-.6,lb:.6,nl:1.4,x:baf('#cfc9bc',15.5,62,6,1)}),
  // delicato, fronte alta e stempiata, capelli bianchi corti
  WAU:k('ch',{t:16,z:14.8,j:8.6,jy:64,m:4,c:74,n:8,top:9,h:'#d3cfc6',oy:44.5,g:7,a:3.8,o:2,pl:.6,bo:1.6,sb:2,ab:-1,arc:1.8,cb:'#c9c4b8',ir:'#6f9ab8',nx:3,ny:57.500,gob:.8,fro:2,my:66.5,mw:4,lb:.5,nl:1.2,zc:.5,x:baf('#e4e0d6',9,60.500,3.6,2.6)+p('M33.800 48C30 36 31 20 37 14.500C41 10 46 8.500 50 8.500C45 12 40 16 38.500 23C37 29 37 36 36 41Z','#e4e0d6')+p('M66.200 48C70 36 69 20 63 14.500C59 10 54 8.500 50 8.500C55 12 60 16 61.500 23C63 29 63 36 64 41Z','#b9b4a8')+l('M42 11.500Q47 8 53 9.500M45 13Q50 10.500 57 12',1.200,'#efece4')}),
  // zigomi alti, mento a punta, occhi di ghiaccio, sopracciglia ad ala
  WOT:k('ch',{t:16.4,z:17.4,j:9.4,jy:64,m:3.8,c:76,n:9.5,h:'#b08a52',oy:46,g:7.8,a:4.4,o:2.4,inc:1.8,sb:2.8,ab:2.4,arc:2.4,cb:'#9a7440',ir:'#3f9ad0',nx:3.2,ny:58,gob:.5,my:67,mw:5.4,lb:.8,nl:.7,zc:.5,x:baf('#a57f4a',7,61.500,2.8,1.4)+lati('#b08a52',16.4,46)}),
  // naso adunco, borse sotto gli occhi, baffi grigi cadenti
  WFR:k('ol',{t:16,z:16.2,j:11,jy:66,m:5.6,c:76,n:9.5,or:1.15,h:'#a9a498',oy:45.5,g:7.2,a:3.9,o:2.1,pl:.75,inc:-1.4,bo:2.6,sb:3,ab:-1,arc:2,cb:'#8f897c',ir:'#5b6f86',nx:4.2,ny:58.500,gob:2.6,my:69.5,mw:4.4,lb:.8,nl:1.6,lin:1,x:baf('#c4beb0',10,62,5.4,-1.8)+lati('#a9a498',16,50)}),
  // bello e squadrato, carnagione rosea, baffi curati
  WUK:k('ro',{t:16.8,z:16.8,j:14,jy:67,m:7.6,c:77.5,n:11,h:'#c0a274',oy:46.5,g:8,a:4.2,o:2.4,sb:2,ab:-.3,arc:1,cb:'#a88a5c',ir:'#4f8fbc',nx:3.6,ny:58.500,my:68.5,mw:5.6,lb:.9,nl:.6,fos:1,x:baf('#c9a873',9,62,3.8)+lati('#c0a274',16.8,50)}),
  // esile e affilato, baffi lunghissimi a manubrio
  WRU:k('ch',{t:15,z:14.2,j:7.6,jy:64,m:3,c:75,n:7.5,or:1.1,h:'#9a9488',oy:46,g:6.8,a:3.9,o:2.5,bo:1.2,sb:2,ab:-.6,arc:2.6,cb:'#8f897c',ir:'#3f6f62',nx:2.9,ny:58,gob:1.3,my:69,mw:3.8,lb:.8,nl:.8,zc:1,x:p('M50 61.500C56 58.500 62 62 67 63.500C71 64.500 74 62 74.500 57.500C78 63 74 69.500 67 69C60 68.500 56 65.500 50 65C44 65.500 40 68.500 33 69C26 69.500 22 63 25.500 57.500C26 62 29 64.500 33 63.500C38 62 44 58.500 50 61.500Z','#d5d0c4')+p('M50 61.500C56 58.500 62 62 67 63.500C71 64.500 74 62 74.500 57.500C78 63 74 69.500 67 69C60 68.500 56 65.500 50 65Z','#aaa495')}),
  // rotondo, carnagione scura, baffi neri folti, occhiaie
  WIT:k('ol',{t:17,z:18.8,j:15,jy:65,m:8.4,c:73,n:13,dop:5,h:'#2b221d',oy:46,g:8.4,a:4.5,o:2.7,pl:.45,bo:2,sb:3.1,arc:2.6,ir:'#3b2416',nx:4.7,ny:56.5,pa:1.3,my:66.5,mw:5,lb:1.2,nl:.8,x:baf('#2f2520',9.5,60.300,4.2)+lati('#5b524a',17,48)}),
  // snello, biondo ondulato, senza cappello
  CUS:k('ch',{t:15.6,z:15.6,j:11,jy:66,m:5.4,c:77,n:9,top:12,h:'#d8bd84',oy:45.5,g:7.6,a:4.1,o:2.2,sb:1.6,arc:.9,cb:'#b39a66',ir:'#4f93c4',nx:3.3,ny:58.5,my:67.5,mw:7,mc:1.2,lb:.9,nl:1,lin:1,fro:1,
    x:p('M33.500 46C29 34 29 18 40 11.500C50 5 66 7 69.500 20C71.500 29 69 38 66.800 46L65.500 34C64.500 28 61 25.500 56 23C49 27.500 41 26 37.500 29.500C35 33 35 40 33.500 46Z','#dcc48e')+p('M54 7.800C62 8 68 13 69.500 20C71.500 29 69 38 66.800 46L65.500 34C64.500 28 61 25.500 56 23C60 18 59 12 54 7.800Z','#b89d63')+l('M35 24Q42 13 55 12M38 26.500Q47 18.500 59 18',1.200,'#b3985f')}),
  // lungo e aristocratico, naso lungo, mezzo sorriso, sopracciglia pesanti
  CUK:k('ab',{t:16.4,z:15.8,j:11.8,jy:69,m:6.6,c:80,n:10,h:'#7d766b',oy:45.5,g:7.4,a:4.3,o:2.1,pl:.6,sb:3,ab:-.4,arc:1.6,cb:'#4a4038',ir:'#3f7a9a',nx:3.4,ny:61,gob:1.3,my:70,mw:6.6,mc:.9,lb:.7,nl:1.8,lin:1,x:lati('#8f887c',16.4,52)}),
  // tarchiato, occhialini tondi, naso corto, guance rosse
  CFR:k('ro',{t:17,z:18.8,j:15.4,jy:64,m:8.6,c:71.5,n:13,dop:5,h:'#4a4038',oy:46.5,g:8.6,a:3.3,o:2,sb:2.2,arc:2.8,ir:'#4b4a36',nx:4.6,ny:55.5,pa:1.8,my:64,mw:5,mc:-.3,lb:.9,nl:.8,x:occh('#2b2b2b',5.8)+[[38,57.500],[62.500,57.500]].map(([a,b])=>`<ellipse cx="${a}" cy="${b}" rx="3.600" ry="2.200" fill="#d4604a" opacity=".32"/>`).join('')+lati('#4a4038',17,46)}),
  // colossale: collo sparito, doppio mento, sopracciglia nere
  CSU:k('ol',{t:18.6,z:20.6,j:19.4,jy:67,m:12,c:75,n:18,dop:9,h:'#6f675e',oy:46,g:8.4,a:3.6,o:1.7,pl:.8,bo:1.6,sb:4.2,ab:.7,arc:1.4,cb:'#3a302a',ir:'#3d4a40',nx:5.4,ny:58,pa:1.8,my:67,mw:7,mc:-.8,lb:1,nl:1.8,x:lati('#8b8378',18.6,48)}),
  // intellettuale: viso ovale, montatura squadrata, labbra strette
  CPW:k('ch',{t:16.6,z:15.4,j:9.6,jy:66,m:5,c:77,n:9,or:1.2,h:'#8b8378',oy:46.5,g:8,a:3.4,o:2.1,bo:1,sb:1.6,arc:1,cb:'#6b6256',ir:'#5b7a86',nx:3.8,ny:60,gob:1.1,my:68.5,mw:5.4,lb:.35,nl:1.3,zc:.35,x:occh('#2b211b',5.6,1,8.4)+lati('#a39b8e',16.6,50)}),
  // anziano contadino: pelle segnata, naso largo, sorriso buono
  CCN:k('br',{t:16.6,z:19,j:13,jy:66,m:7.6,c:75.5,n:12,or:1.2,h:'#77706a',oy:46.5,g:8.8,a:4.1,o:1.7,pl:.4,inc:-1,bo:2,sb:2.6,ab:-1.6,arc:2.2,cb:'#4a4340',nx:6,ny:58,pa:1.4,my:66,mw:8,mc:1.8,lb:1.1,nl:2.2,lin:1,x:lati('#77706a',16.6,46)}),
  // alto e magro, viso lungo e teso, naso dritto, guance scavate
  FAR:k('ol',{t:16.4,z:17,j:12.6,jy:66,m:7,c:75.500,n:11,h:'#3a322b',oy:46,g:8,a:4.1,o:2.2,pl:.5,bo:1.4,sb:2.8,ab:-.3,arc:1.8,ir:'#3b2a1e',nx:4.1,ny:58,gob:.6,my:67.5,mw:5.4,mc:-.3,lb:.8,nl:1.3,x:baf('#4a423a',8.5,61.400,3.200)+lati('#5d554c',16.4,48)}),
  FAV:k('ab',{t:16.8,z:17.6,j:13.8,jy:66,m:8,c:75,n:12,h:'#4a4038',oy:46,g:8.2,a:4,o:2,pl:.6,sb:3.2,ab:.7,arc:1.1,ir:'#3b2a1e',nx:4.4,ny:57.500,gob:.9,my:66.500,mw:6.2,mc:.2,lb:.7,nl:1.6,lin:1,fos:.6,x:lati('#7a7168',16.8,47)}),
  FFL:k('ro',{t:16,z:15.6,j:11.2,jy:67,m:6,c:77.500,n:9.5,or:1.15,h:'#b08a56',oy:46,g:7.5,a:4.1,o:2.2,pl:.3,sb:2.2,ab:.3,arc:1.2,cb:'#8f6d42',ir:'#5b86a3',nx:3.5,ny:59,my:68.500,mw:6,mc:.5,lb:.55,nl:1.4,fro:1,x:lati('#b08a56',16,46)}),
  FBR:k('ro',{t:15.6,z:15.4,j:11,jy:67.5,m:5.8,c:78,n:9,h:'#8a7a66',oy:46.5,g:7.4,a:3.9,o:2.1,pl:.5,bo:1.2,sb:2.6,ab:-.5,arc:1.9,cb:'#7a6a56',ir:'#5b7f6a',nx:3.4,ny:60,gob:1.1,my:69,mw:5.6,mc:.8,lb:.5,nl:1.8,lin:1,x:lati('#9c8f7c',15.6,48)}),
  PGE:k('ro',{t:17.6,z:18.8,j:17,jy:68,m:10,c:77,n:14.5,h:'#a39c90',oy:46,g:8.2,a:3.8,o:1.9,pl:.7,bo:1.6,sb:2.8,ab:.8,arc:1.4,cb:'#8f8779',ir:'#5b7a90',nx:4.4,ny:58,pa:.8,my:68.5,mw:5.6,mc:-.5,lb:.6,nl:1.5,x:baf('#c6bfb1',10.5,61.200,4.2,1.8)+lati('#a39c90',17.600,46)}),
  PAU:k('ol',{t:15.8,z:16.6,j:11.8,jy:66,m:6.6,c:75.500,n:10.5,h:'#33302c',oy:46,g:7.6,a:4,o:2.1,pl:.6,bo:1.8,sb:2.7,ab:.9,arc:1.5,cb:'#3a342e',ir:'#4a3423',nx:3.8,ny:58.500,gob:1.2,my:67.5,mw:4.8,mc:-.4,lb:.6,nl:1.5,zc:.7,x:baf('#4a4640',11.5,60.800,3.4,3.2)+lati('#6a645b',15.800,47)}),
  PIT:k('ol',{t:17,z:18.8,j:15,jy:65,m:8.4,c:73,n:13,dop:5,h:'#2b221d',oy:46,g:8.4,a:4.5,o:2.7,pl:.45,bo:2,sb:3.1,arc:2.6,ir:'#3b2416',nx:4.7,ny:56.5,pa:1.3,my:66.5,mw:5,lb:1.2,nl:.8,x:baf('#2f2520',9.5,60.300,4.2)+lati('#5b524a',17,48)}),
  PTE:k('ch',{t:15.2,z:15.6,j:11,jy:68,m:6,c:78.500,n:10.5,h:'#7a6248',oy:46,g:7.6,a:4.1,o:2.3,pl:.35,bo:1,sb:2.2,ab:.2,arc:2,cb:'#6a543d',ir:'#5b7f96',nx:3.4,ny:59.500,gob:.9,my:69.5,mw:5,mc:.2,lb:.8,nl:1.1,x:baf('#8a6e4e',10,62.600,3,2.600)+lati('#8a7358',15.200,46)}),
  BGE:k('ro',{t:17,z:17.600,j:14.400,jy:67,m:8,c:77,n:12.500,h:'#8a8073',oy:46.500,g:8,a:3.9,o:1.800,pl:.7,bo:1.500,sb:2.400,ab:1,arc:.9,cb:'#6f665a',ir:'#6d8a98',nx:4.6,ny:60,gob:1.500,my:68.500,mw:7,mc:-.7,lb:.4,nl:2.200,lin:1,fos:1,x:lati('#8a8073',17,47)}),
  BSA:k('ro',{t:17,z:17.600,j:14.400,jy:67,m:8,c:77,n:12.500,h:'#8a8073',oy:46.500,g:8,a:3.9,o:1.800,pl:.7,bo:1.500,sb:2.400,ab:1,arc:.9,cb:'#6f665a',ir:'#6d8a98',nx:4.6,ny:60,gob:1.500,my:68.500,mw:7,mc:-.7,lb:.4,nl:2.200,lin:1,fos:1,x:lati('#8a8073',17,47)}),
  BUS:k('ro',{t:17,z:17.600,j:14.400,jy:67,m:8,c:77,n:12.500,h:'#8a8073',oy:46.500,g:8,a:3.9,o:1.800,pl:.7,bo:1.500,sb:2.400,ab:1,arc:.9,cb:'#6f665a',ir:'#6d8a98',nx:4.6,ny:60,gob:1.500,my:68.500,mw:7,mc:-.7,lb:.4,nl:2.200,lin:1,fos:1,x:lati('#8a8073',17,47)}),
  BTE:k('ro',{t:17,z:17.600,j:14.400,jy:67,m:8,c:77,n:12.500,h:'#8a8073',oy:46.500,g:8,a:3.9,o:1.800,pl:.7,bo:1.500,sb:2.400,ab:1,arc:.9,cb:'#6f665a',ir:'#6d8a98',nx:4.6,ny:60,gob:1.500,my:68.500,mw:7,mc:-.7,lb:.4,nl:2.200,lin:1,fos:1,x:lati('#8a8073',17,47)}),
  IGE:k('ro',{t:17,z:17.600,j:14.400,jy:67,m:8,c:77,n:12.500,h:'#8a8073',oy:46.500,g:8,a:3.9,o:1.800,pl:.7,bo:1.500,sb:2.400,ab:1,arc:.9,cb:'#6f665a',ir:'#6d8a98',nx:4.6,ny:60,gob:1.500,my:68.500,mw:7,mc:-.7,lb:.4,nl:2.200,lin:1,fos:1,x:lati('#8a8073',17,47)}),
  IIT:k('ol',{t:17.200,z:18.800,j:16.400,jy:66.500,m:9.4,c:75,n:14.500,dop:6,h:'#4a4038',oy:46.500,g:8.2,a:4,o:2.200,pl:.5,bo:2,sb:2.700,ab:-.3,arc:1.900,cb:'#5a5048',ir:'#4b3020',nx:4.800,ny:59,pa:1.300,my:67,mw:6,mc:-.1,lb:.8,nl:2,lin:1,fro:1,x:lati('#8f8880',17.200,48)}),
  IUS:k('ro',{t:16.800,z:17,j:12.800,jy:67.500,m:7,c:78,n:12,h:'#d9d2c4',oy:46.500,g:7.8,a:3.9,o:1.800,pl:.4,bo:1.200,sb:1.700,ab:1.200,arc:.8,cb:'#c9bfae',ir:'#4f86ad',nx:3.9,ny:60,gob:.8,my:69,mw:7.200,mc:-.9,lb:.35,nl:2.300,lin:1,fos:1,zc:.4,x:lati('#d9d2c4',16.800,46)}),
  IUK:k('ab',{t:15.5,z:14.6,j:8.6,jy:66,m:3.6,c:77,n:8,or:1.35,h:'#9a8f80',g:6.7,a:3.6,o:2.3,pl:.35,bo:1,sb:1.9,arc:2.2,ir:'#5b86a3',nx:2.9,ny:60,gob:1.7,my:68,mw:4.3,mc:-.2,lb:.4,nl:1.2,zc:.8,x:baf('#a2947f',5.4,62.6,2.6)}),
  HIT:k('ol',{t:16,z:16.2,j:11.6,jy:66.500,m:6.4,c:77,n:10,h:'#4a3f36',oy:46.300,g:7.8,a:4,o:2.1,pl:.4,bo:1,sb:2.6,ab:.2,arc:1.5,cb:'#3a302a',ir:'#4a3526',nx:3.8,ny:59,gob:1.2,my:67.500,mw:5.4,mc:-.1,lb:.6,nl:1.6,lin:1,zc:.4,x:baf('#4a3f36',5,62,2)+lati('#6f665c',16,48)}),
  HAN:k('ro',{t:16.6,z:17,j:14.2,jy:67,m:8.8,c:77.500,n:12.5,h:'#6b5a48',oy:46.500,g:8,a:3.9,o:1.9,pl:.6,bo:.8,sb:2.3,ab:.5,arc:1.1,cb:'#6b5a48',ir:'#5b86a3',nx:4.2,ny:59,gob:.5,my:68,mw:6.4,mc:.2,lb:.5,nl:1.7,fos:1,fro:1,x:baf('#8a7560',5.6,62.500,2.200)+lati('#6b5a48',16.6,48)}),
  SGE:k('ch',{t:15.6,z:15,j:10.4,jy:67,m:5.4,c:78.500,n:9,or:1.15,h:'#8f8674',oy:46,g:7.4,a:3.9,o:2.2,pl:.3,bo:1.4,sb:1.7,ab:.4,arc:1.3,cb:'#857b69',ir:'#6b8b9c',nx:3.2,ny:60.500,gob:1,my:69,mw:5.4,mc:-.7,lb:.4,nl:1.6,fro:1,zc:.75,x:lati('#8f8674',15.6,48)}),
  // viso largo e squadrato, baffi corti e grigi, sopracciglia dritte
  SRO:k('ol',{t:17,z:17.800,j:14.6,jy:66.500,m:8,c:75.500,n:12.5,h:'#5b5148',oy:46.500,g:8.2,a:4,o:2.1,pl:.5,bo:1.6,sb:2.9,ab:.3,arc:1.1,cb:'#4c433b',ir:'#4a3526',nx:4.6,ny:58.500,gob:.5,my:67.500,mw:6.2,mc:-.3,lb:.6,nl:1.7,lin:1,x:baf('#8b8176',5.2,62.200,2.800)+lati('#6f665c',17,48)}),
  // bel volto regolare, mascella forte, occhi chiari, mezzo sorriso
  SVA:k('ro',{t:16.800,z:16.800,j:13.4,jy:66.500,m:7,c:77,n:11,h:'#8a6f4c',oy:46,g:7.900,a:4.4,o:2.5,sb:2,arc:1.5,cb:'#7a6242',ir:'#5a94b8',nx:3.7,ny:58.500,my:67,mw:6.6,mc:.8,lb:.9,nl:1,fos:1,x:lati('#8a6f4c',16.800,46)}),
  // faccia piena e rotonda, naso a patata, occhi stretti, aria testarda
  SST:k('ro',{t:18,z:19.600,j:17,jy:65,m:9.6,c:74.500,n:14.5,dop:5,h:'#5c4838',oy:46.500,g:8.6,a:3.6,o:1.8,pl:.4,inc:.3,bo:1,sb:2.7,ab:.9,arc:1.2,cb:'#54402f',ir:'#4a5a50',nx:5.4,ny:57,pa:1.7,my:65.500,mw:6.4,mc:.2,lb:.9,nl:1.3}),
  // anziano, viso lungo e scavato, naso aquilino, occhi pesanti
  OGE:k('ch',{t:16,z:16,j:9.8,jy:67,m:5,c:78,n:10,or:1.3,h:'#b9b2a6',oy:46,g:7.4,a:3.7,o:1.7,pl:1,bo:2.2,sb:2.2,ab:.9,arc:1.2,cb:'#a29a8c',ir:'#6d8a98',nx:3.3,ny:60.500,gob:2.2,my:69,mw:5.8,mc:-1,lb:.35,nl:2.6,lin:1,fro:2,zc:.7,x:lati('#b9b2a6',16,47)}),
  // magro e discreto, fronte alta, baffetti radi, sguardo mite
  OUK:k('ro',{t:16,z:15.4,j:10.4,jy:66,m:5,c:76.500,n:9,or:1.1,h:'#6b5138',oy:46.500,g:7.6,a:4,o:2.3,sb:1.8,arc:1.8,cb:'#6b5138',ir:'#5b7f86',nx:3.4,ny:59.500,gob:.8,my:68,mw:5.2,mc:.4,lb:.5,nl:1,x:baf('#6b5138',5.6,62.400,2.200)+lati('#6b5138',16,48)}),
  // maestro di campagna: viso largo e segnato, mento forte, bocca dritta e buona
  OUS:k('ab',{t:17,z:17.400,j:14.4,jy:68,m:8.4,c:78,n:12,or:1.2,h:'#a59c8e',oy:46.500,g:8,a:3.7,o:1.9,pl:.5,bo:1.4,sb:2,ab:-.5,arc:1.4,cb:'#8f8678',ir:'#5b7f9a',nx:4.6,ny:60,pa:.7,my:69.500,mw:7.6,mc:.5,lb:.45,nl:2.2,lin:1,fos:1,x:lati('#a59c8e',17,48)})};
