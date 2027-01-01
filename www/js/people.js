// Comandanti: nome storico, ritratto disegnato in stile manifesto, nome scelto dal giocatore.
import {NAT} from './data.js';import {CHI,ritratti,attrezzi} from './comandanti.js';import {quando} from './carica.js';import {VOLTI} from './volti.js';
export const WHO={
  USSR:['Georgij Žukov','Maresciallo','Nell’autunno del 1941 fermò i tedeschi alle porte di Mosca. Nel 1945 le sue armate conquistarono Berlino.'],
  GER:['Erwin Rommel','Feldmaresciallo','Alla testa dell’Afrikakorps si guadagnò il soprannome di «Volpe del deserto». Nel giugno 1942 prese Tobruk e fu promosso feldmaresciallo.'],
  UK:['Bernard Montgomery','Generale','Nell’autunno del 1942, alla guida dell’Ottava Armata, sconfisse Rommel a El Alamein. Nel 1944 comandò le truppe di terra nello sbarco in Normandia.'],
  ITA:['Giovanni Messe','Generale','Comandò il corpo di spedizione italiano in Russia. Nel 1943 guidò la Prima Armata in Tunisia, fino alla resa di maggio.'],
  JAP:['Isoroku Yamamoto','Ammiraglio','Comandava la Flotta Combinata e ideò l’attacco a Pearl Harbor. Morì nell’aprile del 1943, quando gli americani abbatterono il suo aereo.'],
  CHN:['Li Zongren','Generale','Nella primavera del 1938 attirò i giapponesi in trappola a Taierzhuang: fu la prima grande vittoria cinese della guerra.'],
  USA:['Dwight Eisenhower','Generale','Comandante supremo degli Alleati in Europa, guidò lo sbarco in Normandia del 6 giugno 1944. Nel 1953 divenne presidente degli Stati Uniti.'],...CHI};
// ---------- nomi ----------
export const tidy=s=>String(s??'').normalize('NFC').replace(/['`´]/g,'’').replace(/[^\p{L}\p{M}\p{N} .’-]/gu,'').replace(/\s+/g,' ').trim().slice(0,22).trim();
let own={};
export const setNames=o=>{own={};for(const n in o||{})if(noto(n)&&tidy(o[n]))own[n]=tidy(o[n])};
// anche le nazioni delle guerre non ancora caricate
export const noto=n=>!!WHO[n]||n!=='NEU'&&n in NAT;
export const who=n=>own[n]||WHO[n]?.[0]||NAT[n].n;
// ---------- ritratti ----------
const I='#17201f',p=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,l=(d,w=1.6,c=I)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,o=(x,y,r,f,s='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${s}/>`;
const star=(x,y,r,f)=>p('M'+Array.from({length:10},(_,k)=>{const a=k*Math.PI/5-Math.PI/2,q=k%2?r*.42:r;return(x+Math.cos(a)*q).toFixed(1)+' '+(y+Math.sin(a)*q).toFixed(1)}).join('L')+'Z',f);
const bust=(c,d)=>p('M3 101C5 87 20 82 37 76L50 90L63 76C80 82 95 87 97 101Z',c)+p('M63 76C80 82 95 87 97 101H54L50 90Z',d);
const rib=(x,y,c)=>c.map((f,k)=>`<rect x="${x+k%3*4.4}" y="${y+(k/3|0)*3.2}" width="4.2" height="2.8" fill="${f}"/>`).join('');
// berretto a visiera: a stoffa, b fascia, v visiera, r larghezza della cupola
const cap=(a,a2,b,v='#17201f',r=26,t=9)=>p(`M${50-r} 25C${50-r+1} ${t+6} 36 ${t} 50 ${t}C64 ${t} ${50+r-1} ${t+6} ${50+r} 25C${50+r-3} 29 68 30 68 31H32C32 30 ${50-r+3} 29 ${50-r} 25Z`,a)+p(`M56 ${t+.4}C66 ${t+1} ${50+r-1} ${t+6} ${50+r} 25C${50+r-3} 29 68 30 68 31H57C60 23 60 16 56 ${t+.4}Z`,a2)+p('M31.500 28.500C42 25.500 58 25.500 68.500 28.500L68 36C58 33.500 42 33.500 32 36Z',b)+p('M31.600 35.800C42 32.600 58 32.600 68.400 35.800C66 40 58 41 50 41C42 41 34 40 31.600 35.800Z',v)+p('M35 37.200C43 34.900 52 34.700 58 35.400C52 36 42 37 37 39.400Z','#fff4');
const F={
  USSR:bust('#7d7748','#5f5a34')+VOLTI.USSR
    +p('M36 76L50 84L64 76L66 84L50 93L34 84Z','#8c8652')+p('M34.500 78L42 81L41 87.500L33 84Z','#b3261b')+p('M65.500 78L58 81L59 87.500L67 84Z','#8c1d15')+star(24,93,4.4,'#e5b93c')+star(33,95,4.4,'#e5b93c')+rib(66,91,['#b3261b','#e5b93c','#2f6d8f','#b3261b','#e5b93c','#b3261b'])
    +cap('#8c8652','#6b663c','#b3261b','#17201f',27)+star(50,30.500,4.2,'#e5b93c')+star(50,30.500,2.6,'#b3261b'),
  GER:bust('#75806f','#586253')+VOLTI.GER
    +p('M35 75L50 85L49 95L30 86Z','#39463f')+p('M65 75L50 85L51 95L70 86Z','#2b3630')+p('M33 80L42 85L41 90L32 86Z','#b3261b')+p('M67 80L58 85L59 90L68 86Z','#8c1d15')+l('M34 82L41 86M66 82L59 86',1.2,'#e5c25a')
    +p('M47.500 85.500H52.500L51.400 89H55V94L51.400 93V97H48.600V93L45 94V89H48.600Z','#2c5fa8')+l('M50 85V82',1.4,'#1b1b1b')
    +cap('#7f8a78','#626d5c','#2f3a35','#17201f',28,8)+l('M32 32.500Q50 28.500 68 32.500',1.2,'#e5c25a')
    // occhialoni da deserto
    +l('M30 25Q50 18 70 25',2.6,'#3a2c22')+['M35 18.500C39 16.500 46 16.500 48 18.500V24C45 26.500 38 26.500 35 25Z','M65 18.500C61 16.500 54 16.500 52 18.500V24C55 26.500 62 26.500 65 25Z'].map(d=>p(d,'#c9dfe2',`stroke="${I}" stroke-width="1.8"`)).join('')+l('M37.500 22L40.500 18.800M54.500 22L57.500 18.800',1.2,'#fff'),
  UK:bust('#a08a5c','#7f6c44')+p('M34 78L37 69H63L66 78L50 92Z','#a8966c')+VOLTI.UK
    +p('M36 74L50 88L43 100H24L30 80Z','#d9c9a0')+p('M64 74L50 88L57 100H76L70 80Z','#b8a679')+p('M46 86L50 88.500L54 86L53 100H47Z','#5d6b45')+l('M36 74L45 87M64 74L55 87',1.4,'#0004')
    // basco con due distintivi
    +p('M29 33C24 24 29 12 48 11C68 9 82 17 79 28C77 34 70 33 68 34C56 30 42 30 32 35Z','#1d2426')+p('M58 10.500C73 11 81 18 79 28C77 34 70 33 68 34C66 26 64 16 58 10.500Z','#0f1516')+p('M31 32C42 27.500 58 27.500 69 32L68.500 36C58 32.500 42 32.500 31.500 36Z','#34291f')
    +o(38,23,3.8,'#cfd4d2')+o(38,23,1.8,'#8d1f1a')+star(48.500,21.500,4,'#e5c25a'),
  ITA:bust('#808a6a','#626b4e')+VOLTI.ITA
    +p('M35 75L50 88L41 96L28 82Z','#8d9775')+p('M65 75L50 88L59 96L72 82Z','#6c7656')+p('M43 80L50 88L57 80L55 78L50 82L45 78Z','#ece6d4')+p('M47.600 86L50 84L52.400 86L52.800 100H47.200Z','#33402f')+p('M30 81L37 80L39 89L33 90Z','#2f8a4a')+p('M70 81L63 80L61 89L67 90Z','#2f8a4a')+star(35,85.500,2.6,'#fff')+star(65,85.500,2.6,'#fff')+rib(66,93,['#2c5fa8','#2c5fa8','#e5c25a'])
    // berretto alto con greca
    +cap('#8d9775','#6c7656','#4b5539','#17201f',25,4)+l('M34 32.600L37 30L40 32L43 29.400L46 31.400M54 31.400L57 29.400L60 32L63 30L66 32.600',1.5,'#e5c25a')+p('M50 20L52 24.500L57 23L53.500 27.500L54 32H46L46.500 27.500L43 23L48 24.500Z','#e5c25a'),
  JAP:bust('#22314a','#172238')+VOLTI.JAP
    +p('M36.500 75L50 81L63.500 75L64.500 84L50 90L35.500 84Z','#2c3e5c')+l('M50 82V101',1.4,'#0d1524')+l('M36 77.500L50 83.500L64 77.500',1.2,'#e5c25a')+p('M36.500 79L43 82V86.500L36 84Z','#e5c25a')+p('M63.500 79L57 82V86.500L64 84Z','#c79f3b')+rib(65,90,['#b3261b','#fff','#2c5fa8','#e5c25a','#b3261b','#fff','#e5c25a','#2c5fa8','#b3261b'])+l('M8 91Q20 84 27 82',3,'#e5c25a')
    +cap('#f0ede2','#cfcbbd','#1b2740','#17201f',26)+o(50,30,3.7,'#e5c25a')+l('M50 27.600V32M47.700 30.200Q50 33.600 52.300 30.200M48.500 28.700H51.500',1,'#1b2740'),
  CHN:bust('#7f8a8c','#626c6e')+VOLTI.CHN
    +p('M36 75L50 82L64 75L66 84L50 91L34 84Z','#8e999b')+l('M50 83V101',1.4,'#0004')+p('M35 78.500L43 82L42.500 87.500L33.500 84Z','#e5c25a')+p('M65 78.500L57 82L57.500 87.500L66.500 84Z','#c79f3b')+l('M37 81.300L41.500 83.300M63 81.300L58.500 83.300',1,'#8a6a1c')+p('M4 93L20 84L23 88L8 99Z','#b59a55')+o(68,93,3.5,'#e5c25a')+o(68,93,1.6,'#2c5fa8')
    +cap('#8e999b','#6f7a7c','#59645f','#17201f',26)+o(50,30,4,'#2c5fa8')+star(50,30,3.5,'#fff')+o(50,30,1.5,'#fff','stroke="#2c5fa8" stroke-width=".6"'),
  USA:bust('#6d6a44','#53502f')+VOLTI.USA
    +p('M34 76L50 90L40 99L27 83Z','#7f7c52')+p('M66 76L50 90L60 99L73 83Z','#625f3a')+p('M42 79L50 88L58 79L55 77L50 81L45 77Z','#c9bd8d')+p('M47.400 86L50 83.500L52.600 86L53 100H47Z','#4b4a30')+[0,1,2,3,4].map(k=>star(14+4.6*Math.cos(k*1.2566-1.57),92+4.6*Math.sin(k*1.2566-1.57),2.5,'#fff')).join('')+rib(66,90,['#b3261b','#fff','#2c5fa8','#e5c25a','#2f8a4a','#b3261b'])};
Object.assign(F,ritratti({p,l,o,star,bust,rib,cap}));
const ray=Array.from({length:12},(_,k)=>{const a=k*Math.PI/6,b=a+Math.PI/12,q=(z)=>`${(50+110*Math.cos(z)).toFixed(0)} ${(58+110*Math.sin(z)).toFixed(0)}`;return`M50 58L${q(a)}L${q(b)}Z`}).join('');
// solo la figura, senza lo sfondo a raggi
// gli stessi attrezzi servono alla battaglia tattica, che ha comandanti solo suoi
export const arnesi={p,l,o,star,bust,rib,cap,ray};
// altri: ritratti già pronti per il menu delle epoche (js/anteprime.js), finché la loro guerra non è caricata
export const busto=(n,altri)=>`<svg viewBox="0 0 100 100">${F[n]||altri?.[n]||''}</svg>`;
export const portrait=n=>`<rect width="100" height="100" fill="${NAT[n]?.c||{NIM:'#3f6f9c',KAM:'#b0643a',HRD:'#2f6a96',HOR:'#8a6a34',MOD:'#66707f',SCH:'#5c646b',JEL:'#2f5f8f',SMD:'#55743f',KUB:'#a8473a'}[n]||'#a8803f'}"/>${n==='KUB'?'':p(ray,'#fff3')}${p('M0 0H100V100H0Z','#0000001c')}<g stroke="#17201f" stroke-width="0">${F[n]||''}</g>`;
const simboli=L=>{if(!globalThis.document||!L.length)return;const d=document.createElement('div');d.innerHTML=`<svg width="0" height="0" style="position:absolute" aria-hidden="true">${L.map(n=>`<symbol id="fc-${n}" viewBox="0 0 100 100">${portrait(n)}</symbol>`).join('')}</svg>`;document.body.prepend(d.firstChild)};
simboli(Object.keys(F));quando((_,q)=>{if(!q.chi)return;Object.assign(WHO,q.chi);const r=q.ritratti(attrezzi);Object.assign(F,r);simboli(Object.keys(r))});
export const face=(n,c='')=>F[n]?`<svg class="face ${c}" viewBox="14 5 72 72" aria-hidden="true"><use href="#fc-${n}" width="100" height="100"/></svg>`:'';
// solo la figura, senza fondo: per la copertina e i manifesti
export const figure=n=>F[n];
