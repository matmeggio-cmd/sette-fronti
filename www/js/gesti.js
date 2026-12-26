// Gesti: figurine che i giocatori si lanciano durante la partita. Le vedono tutti, tabellone compreso.
import {NAT} from './data.js';
const i='#13211f',P=(d,f)=>`<path d="${d}" fill="${f}" stroke="${i}" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round"/>`,L=(d,c=i,w=2.6)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,O=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${i}" stroke-width="2.600"/>`,occhi='<circle cx="19" cy="21" r="2.600" fill="#13211f"/><circle cx="31" cy="21" r="2.600" fill="#13211f"/>';
export const GESTI={
  pomodoro:['Pomodoro',O(25,28,17,'#e0503a')+P('M13 16L21 17L25 23L29 17L37 16L30 11L25 4L20 11Z','#5f9a43')+L('M14 27Q14 34 19 38','#ffb3a4',3)],
  rosa:['Rosa',L('M25 26V47','#3f7a34',4)+P('M25 40Q13 40 13 31Q24 31 25 40Z','#5f9a43')+O(25,16,12,'#d8435f')+L('M25 16Q28 12 30 16Q30 22 24 22Q17 21 19 14Q22 7 31 10')],
  applauso:['Applauso',P('M12 26L22 13Q26 10 27 14L25 19L33 11Q37 9 37 14L40 14Q43 15 41 20L34 36Q26 46 16 39Q9 33 12 26Z','#f0c08e')+L('M8 13L4 9M16 8L14 3M42 6L45 2','#d9772f',3)],
  risata:['Risata',O(25,25,19,'#f3c23c')+L('M14 21L20 18L14 15M36 21L30 18L36 15')+P('M14 28H36Q35 40 25 40Q15 40 14 28Z','#7a1f1a')],
  brivido:['Brividi',O(25,25,19,'#a8d3e8')+occhi+L('M14 35L18 31L22 35L26 31L30 35L36 31')+L('M4 14L8 18L4 22M46 14L42 18L46 22','#2b6c8f')],
  clessidra:['Sbrigati!',P('M13 6H37V11Q36 19 28 25Q36 31 37 39V44H13V39Q14 31 22 25Q14 19 13 11Z','#e7f0f2')+P('M18 14H32Q30 19 25 22Q20 19 18 14Z','#e0b23c')+P('M17 41Q18 34 25 32Q32 34 33 41Z','#e0b23c')+L('M10 6H40M10 44H40','#5b3a22',5)],
  guanto:['Sfida',P('M15 46V31L9 22Q8 17 13 19L18 25L17 8Q18 4 22 7L24 20L25 5Q29 2 31 6L31 20L34 8Q38 6 39 10L37 32L35 46Z','#c9ae7a')+L('M14 38H36',i,2.6)],
  resa:['Mi arrendo',L('M12 5V47','#5b3a22',4)+P('M13 7Q22 3 30 8T45 8V29Q37 33 30 28T13 29Z','#fff')]};
export const figura=k=>`<svg class="ges" viewBox="0 0 50 50" aria-hidden="true">${GESTI[k]?.[1]||''}</svg>`;
// un gesto ricevuto: valido solo se conosciuto e tra nazioni in gioco
export const buono=(g,m)=>!!g&&typeof m?.k==='string'&&Object.hasOwn(GESTI,m.k)&&(m.f==null||Object.hasOwn(g.nat,m.f))&&(m.a==null||(Object.hasOwn(g.nat,m.a)&&!!NAT[m.a]&&m.a!==m.f));
const strato=()=>{let e=document.querySelector('#gst');if(!e){e=document.createElement('div');e.id='gst';e.setAttribute('aria-hidden','true');document.body.append(e)}return e};
// sul tabellone la figurina vola da un comandante all'altro; sui telefoni sale dal basso, e chi è colpito la riceve in pieno
export function vola(m,{da,a,io}={}){const S=strato(),d=document.createElement('div');while(S.children.length>7)S.firstChild.remove();
  if(da||a){const c=e=>{const q=e.getBoundingClientRect();return[q.left+q.height/2,q.top+q.height/2]},[x,y]=da?c(da):[innerWidth/2,innerHeight],[u,v]=a?c(a):[x,innerHeight*.45];d.className='volo '+(a?'k_'+m.k:'su');d.innerHTML=figura(m.k)+(a?'':`<b translate="no">${m.p}</b>`);d.style.cssText=`--x:${x}px;--y:${y}px;--u:${u}px;--v:${v}px`;S.append(d);if(a)setTimeout(()=>{a.classList.remove('colpo');void a.offsetWidth;a.classList.add('colpo')},720);setTimeout(()=>d.remove(),2600);return}
  if(io){d.className='pieno k_'+m.k;d.innerHTML=`${figura(m.k)}<p><b translate="no">${m.p}</b><span>${GESTI[m.k][0]}</span></p>`;S.append(d);setTimeout(()=>d.remove(),2100);return}
  d.className='sale';d.style.setProperty('--l',18+Math.round(Math.random()*50)+'%');d.innerHTML=`${figura(m.k)}<b translate="no">${m.p}${m.q?' → '+m.q:''}</b>`;S.append(d);setTimeout(()=>d.remove(),2900)}
