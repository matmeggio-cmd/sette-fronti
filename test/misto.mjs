// I due codici tra Chromium e Firefox, con chi ospita che risponde dopo W secondi. Uso: FIREFOX=/cartella/bin node test/misto.mjs
// FIREFOX: cartella con firefox e geckodriver (per esempio dal pacchetto conda-forge). W=1,45: attese in secondi; DOPO=9000: tempo per collegarsi
import {createRequire} from 'module';import http from 'http';import fs from 'fs';import os from 'os';import path from 'path';import {spawn} from 'child_process';const {chromium}=createRequire(import.meta.url)('playwright');
const FB=(process.env.FIREFOX||'/usr/bin').replace(/\/?$/,'/');
const R=new URL('../www/',import.meta.url).pathname,s=http.createServer((q,r)=>{const f=path.join(R,q.url.split('?')[0]);try{const b=fs.readFileSync(f);r.setHeader('content-type',f.endsWith('.js')?'text/javascript':'text/html');r.end(b)}catch{r.statusCode=404;r.end()}}).listen(0);const U='http://localhost:'+s.address().port+'/privacy.html';
const gd=spawn(FB+'geckodriver',['-p',process.env.PORTA||'4455','--binary',FB+'firefox'],{stdio:'ignore',env:{...process.env,HOME:fs.mkdtempSync(path.join(os.tmpdir(),'sf-')),MOZ_HEADLESS:'1'}});await new Promise(r=>setTimeout(r,1500));
const wd=async(m,p,b)=>{const r=await fetch('http://127.0.0.1:'+(process.env.PORTA||4455)+p,{method:m,headers:{'content-type':'application/json'},body:b?JSON.stringify(b):undefined});const j=await r.json();if(j.value?.error)throw Error(j.value.message);return j.value};
const ses=await wd('POST','/session',{capabilities:{alwaysMatch:{browserName:'firefox','moz:firefoxOptions':{args:['-headless']}}}});const P='/session/'+ses.sessionId;console.log('firefox',ses.capabilities.browserVersion);
await wd('POST',P+'/timeouts',{script:20000});
const b=await chromium.launch();let c=0;
const mkC=async()=>{const p=await(await b.newContext()).newPage();await p.goto(U);return(f,a)=>p.evaluate(`(${f})(${JSON.stringify(a??null)})`)};
const mkF=async()=>{const w=await wd('POST',P+'/window/new',{type:'window'});const on=()=>wd('POST',P+'/window',{handle:w.handle});await on();await wd('POST',P+'/url',{url:U});return async(f,a)=>{await on();const r=await wd('POST',P+'/execute/async',{script:`const d=arguments[arguments.length-1];(${f})(arguments[0]).then(v=>d({v}),e=>d({e:String(e)}))`,args:[a??null]});if(r.e)throw Error(r.e);return r.v}};
const inv=async()=>{const m=await import('/js/net.js');window.v=await m.rtcInvite();window.o='attesa';window.v.ready.then(l=>{window.o='SI'},e=>window.o='NO '+e.message);return window.v.code};
const ans=async c=>{const m=await import('/js/net.js');window.v=await m.rtcAnswer(c);window.o='attesa';window.v.ready.then(()=>window.o='SI',e=>window.o='NO '+e.message);return window.v.code},acc=async r=>{await window.v.accept(r)},st=async()=>window.o;
let ko=0;const run=async(n,A,B,w)=>{try{const k=await A(inv),r=await B(ans,k);await new Promise(r=>setTimeout(r,w*1000));const pre=await B(st);await A(acc,r);await new Promise(r=>setTimeout(r,(+process.env.DOPO||9000)));const h=await A(st),o=await B(st);if(h!=='SI'||o!=='SI')ko++;console.log(n,w+'s | chi ospita:',h,'| chi entra:',o)}catch(e){ko++;console.log(n,w,'ERRORE',e.message)}};
const T=[];for(const w of(process.env.W||'1,40').split(',').map(Number))for(const [n,x,y] of[['chrome<-firefox',mkC,mkF],['firefox<-firefox',mkF,mkF],['firefox<-chrome',mkF,mkC]]){const A=await x(),B=await y();T.push([n,A,B,w])}
// il driver serve una finestra alla volta: in coda i codici, insieme le attese
let lock=Promise.resolve();const q=f=>(...a)=>{const r=lock.then(()=>f(...a));lock=r.catch(()=>{});return r};
await Promise.all(T.map(([n,A,B,w])=>run(n,q(A),q(B),w)));await wd('DELETE',P).catch(()=>{});gd.kill();await b.close();s.close();console.log(ko?'ERRORI':'OK');process.exit(ko?1:0);
