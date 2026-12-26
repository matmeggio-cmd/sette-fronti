// I due codici per collegarsi: invito (SFI…) e risposta (SFR…). Solo lettere e cifre: le chat trasformano
// simboli come ~ _ * in grassetto o barrato e il codice arriverebbe rovinato. Due byte di controllo scoprono le copie a metà.
const A='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const in62=b=>{let n=1n;for(const x of b)n=n<<8n|BigInt(x);let s='';while(n){s=A[Number(n%62n)]+s;n/=62n}return s};
const da62=s=>{let n=0n;for(const c of s)n=n*62n+BigInt(A.indexOf(c));const b=[];while(n>1n){b.unshift(Number(n&255n));n>>=8n}return n===1n?b:null};
const somma=b=>{let a=1,c=0;for(const x of b){a=(a+x)%251;c=(c+a)%251}return[a,c]};
const txt=s=>[...s].map(c=>c.charCodeAt(0)),hex=s=>s.match(/../g).map(x=>parseInt(x,16)),esa=b=>b.map(x=>x.toString(16).padStart(2,'0')).join('');
const UU=/^([0-9a-f]{8})-([0-9a-f]{4})-([0-9a-f]{4})-([0-9a-f]{4})-([0-9a-f]{12})\.local$/,V4=/^\d{1,3}(\.\d{1,3}){3}$/;
// le credenziali di Firefox sono esadecimali: metà spazio
const cred=s=>/^([0-9a-f]{2})+$/.test(s)?[128|s.length/2,...hex(s)]:[s.length,...txt(s)];
export function pack(sdp,k){const m=r=>(sdp.match(r)||[])[1]||'';const b=[...cred(m(/a=ice-ufrag:(\S+)/)),...cred(m(/a=ice-pwd:(\S+)/)),...hex(m(/a=fingerprint:sha-256 (\S+)/i).replace(/:/g,''))];
  for(const x of new Set([...sdp.matchAll(/a=candidate:\S+ 1 udp \d+ (\S+) (\d+) typ host/gi)].map(x=>x[1].toLowerCase()+' '+x[2]))){const [h,p]=x.split(' '),u=h.match(UU);if(u)b.push(0,...hex(u.slice(1).join('')));else if(V4.test(h))b.push(1,...h.split('.').map(Number));else if(h.length<64)b.push(2,h.length,...txt(h));else continue;b.push(p>>8,p&255)}
  return(k==='o'?'SFI':'SFR')+in62([...b,...somma(b)])}
const NO='Codice non valido: copialo per intero.';
// il codice può arrivare dentro un messaggio o un link, o spezzato su più righe
export function trova(t){t=String(t).slice(0,4000);for(const s of[t,t.replace(/[\s\u200b-\u200f\u2060\ufeff]+/g,'')])for(const m of s.matchAll(/SF([IR])([0-9A-Za-z]{60,})/g)){const b=m[2].length<900&&da62(m[2]);if(b&&b.length>50&&somma(b.slice(0,-2)).join()===b.slice(-2).join())return{k:m[1]==='I'?'o':'a',b:b.slice(0,-2),code:m[0]}}return null}
export function unpack(code,k){const T=trova(code);if(!T)throw Error(NO);if(T.k!==k)throw Error(k==='a'?'Questo è un codice di invito: serve il codice di risposta.':'Questo è un codice di risposta: serve il codice di invito.');
  const b=T.b;let i=0;const q=n=>{if(i+n>b.length)throw Error(NO);return b.slice(i,i+=n)},str=n=>String.fromCharCode(...q(n)),cr=()=>{const n=q(1)[0];return n&128?esa(q(n&127)):str(n)};
  const u=cr(),w=cr(),f=esa(q(32)).toUpperCase().match(/../g).join(':'),C=[];while(i<b.length){const t=q(1)[0];let h;if(t===0)h=esa(q(16)).replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,'$1-$2-$3-$4-$5.local');else if(t===1)h=q(4).join('.');else if(t===2)h=str(q(1)[0]);else throw Error(NO);const p=q(2);C.push(h+' '+(p[0]*256+p[1]))}
  if(!/^[\w+/-]{4,}$/.test(u)||!/^[\w+/-]{20,}$/.test(w)||!C.length||C.length>20||C.some(c=>!/^[\w.:-]+ \d+$/.test(c)))throw Error(NO);
  return['v=0','o=- 1 2 IN IP4 127.0.0.1','s=-','t=0 0','a=group:BUNDLE 0','m=application 9 UDP/DTLS/SCTP webrtc-datachannel','c=IN IP4 0.0.0.0',...C.map((x,j)=>`a=candidate:${j+1} 1 udp ${2113937151-j} ${x} typ host`),'a=ice-ufrag:'+u,'a=ice-pwd:'+w,'a=fingerprint:sha-256 '+f,'a=setup:'+(k==='o'?'actpass':'active'),'a=mid:0','a=sctp-port:5000','a=max-message-size:262144',''].join('\r\n')}
