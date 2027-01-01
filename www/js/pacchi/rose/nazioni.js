// Casate, articoli delle contee, nomi delle unità, doti e insegne.
const v=(t,k,o={})=>({t,k,...o});
export default {
 naz:{
  EYO:{n:'York',a:'',c:'#4b78b3',th:9,cap:'rslon',el:'cap',ag:'di York',mx:{inf:5,art:2.6,arm:1.8,mec:1,htk:.6,mar:.3,bun:.3,cr:.3,dd:.3,tra:.3}},
  EGL:{n:'Gloucester',a:'',c:'#7d4a86',th:8,cap:'rsmid',el:'cap',ag:'di Gloucester',no:'mar cr dd tra',mx:{inf:5,art:2,arm:2.4,mec:1.2,htk:.9,bun:.3}},
  ELA:{n:'Lancaster',a:'',c:'#b23a36',th:9,cap:'rswar',el:'cap',ag:'di Lancaster',mx:{inf:5,art:2.4,arm:1.9,mec:1,htk:.7,mar:.2,bun:.3,cr:.2,dd:.3,tra:.2}},
  ETU:{n:'Tudor',a:'i',c:'#4a8f58',th:8,cap:'rspem',el:'cap',ag:'dei Tudor',mx:{inf:5,art:2.4,arm:1.4,mec:.8,htk:.3,mar:1.2,bun:.2,cr:.3,dd:.3,tra:.4}},
  EPE:{n:'Percy',a:'i',c:'#c18f35',th:7,cap:'rsnth',el:'cap',ag:'dei Percy',no:'mar',mx:{inf:5,art:1.8,arm:1.6,mec:2.2,htk:.4,bun:.4,cr:.1,dd:.2,tra:.2}}},
 vesti:{inf:['Fanti col roncone','reparto di fanti','reparti di fanti','','armigero'],
  art:['Arcieri lunghi','reparto di arcieri','reparti di arcieri','','arcolungo'],
  mec:['Cavalleggeri','squadrone di cavalleggeri','squadroni di cavalleggeri','percorrono 2 territori, se il primo è amico','cavmed'],
  arm:['Uomini d’arme','squadrone di uomini d’arme','squadroni di uomini d’arme','','cavaliere'],
  htk:['Cavalieri del re','squadrone di cavalieri del re','squadroni di cavalieri del re','lenti, ma quasi inarrestabili','cavcor'],
  mar:['Picchieri mercenari','reparto di mercenari','reparti di mercenari','2 dadi in più quando sbarcano','picchiere'],
  tra:['Cocche','cocca','cocche','ognuna porta 2 reparti di fanti, oppure 1 di fanti e 1 squadrone','cocca']},
 // Durham, Londra, Calais, Pembroke, Cheshire… chi manca non vuole l’articolo
 arti:{il:'rsnth rscum rsmid rswri rslan rsche rsbed rsnor rssco rslin rsnot rslei rswar rsglo rsnhp rssuf rsken rssus rswil rssom rsdev rsgwy rspow rsgla rsdub',lo:'rsyor rssta rsshr','l’':'rsher rsoxf rsess rsham',la:'rscor'},
 nel:'rsnth rscum rsmid rswri rslan rsche rsbed rsnor rssco rslin rsnot rslei rswar rsglo rsnhp rssuf rsken rssus rswil rssom rsdev rsgwy rspow rsgla rsdub rsher rsoxf rsess rsham',
 schieramenti:{'Casa di York':'la','Casa di Lancaster':'la'},
 doti:{
  EYO:[v('Frecce di Towton: +2 dadi quando attacca con almeno 3 reparti di arcieri.','atk',{u:'art',m:3,d:2})],
  EGL:[v('Uomini delle valli: +2 dadi quando difende con almeno 4 reparti di fanti.','def',{u:'inf',m:4,d:2})],
  ELA:[v('Rendite del ducato: 1 denaro e 1 provvista in più a ogni round.','res',{v:[1,0,1]})],
  ETU:[v('Montagne del Galles: +2 dadi quando difendono Gwynedd, Powys o Pembroke.','def',{r:['rsgwy','rspow','rspem'],d:2})],
  EPE:[v('Cavalieri di frontiera: +2 dadi quando attaccano con almeno 2 squadroni di cavalleggeri.','atk',{u:'mec',m:2,d:2})]},
 // rosa bianca nel sole, cinghiale bianco, rosa rossa, drago rosso, mezzaluna
 insegne:({O})=>{const f=x=>+x.toFixed(2),petali=(r,R,c,g=0)=>Array.from({length:5},(_,k)=>{const a=g+k*2*Math.PI/5,x=f(12+Math.sin(a)*r-R),y=f(12-Math.cos(a)*r);return[`M${x} ${y}a${R} ${R} 0 1 0 ${2*R} 0a${R} ${R} 0 1 0 ${-2*R} 0Z`,c]}),
  punte=(r,w,c,g=Math.PI/5)=>Array.from({length:5},(_,k)=>{const a=g+k*2*Math.PI/5,s=Math.sin(a),q=Math.cos(a);return[`M${f(12+s*r)} ${f(12-q*r)}L${f(12+q*w)} ${f(12+s*w)}L${f(12-q*w)} ${f(12-s*w)}Z`,c]}),
  rosa=(a,b,oro,v)=>[...punte(8.700,2.300,v),...petali(4.500,3.300,a),...petali(2.300,1.900,b,Math.PI/5),[O(1.700),oro]];
  return{
  EYO:[[O(11),'#24457a'],...Array.from({length:12},(_,k)=>{const a=k*Math.PI/6,s=Math.sin(a),q=Math.cos(a);return[`M${f(12+s*10.400)} ${f(12-q*10.400)}L${f(12+s*6+q*1.900)} ${f(12-q*6+s*1.900)}L${f(12+s*6-q*1.900)} ${f(12-q*6-s*1.900)}Z`,'#e3b23c']}),...petali(4.300,3.100,'#fbf8ee'),...petali(2.200,1.800,'#d8d4c4',Math.PI/5),[O(1.600),'#e3b23c']],
  EGL:[[O(11),'#4b2553'],['M3.200 12.600C3.600 9.200 6.500 7.200 10 7.400C12 6.200 14.500 6.300 16 7.600L17.200 6.600L17.600 8.600C19 9.400 20 10.600 21.200 11.600L20.600 13.200C19.600 13.600 18.300 13.500 17.300 14C16.900 15 16.300 15.500 15.600 15.700L16.200 18.600H14.500L13.300 15.800L9 15.500L8.600 18.600H6.900L6.600 15.200C5.600 14.800 4.800 14.300 4.500 13.500C3.900 14 3.300 14.600 3 15.500C2.300 14.300 2.500 13.300 3.200 12.600Z','#fbf8ee'],['M18.300 13.700C19.400 13.700 20 12.700 19.700 11.500C20.900 12.400 20.700 14.300 19 14.700Z','#e3b23c'],['M16.400 10a.7 .7 0 1 0 1.400 0a.7 .7 0 1 0 -1.400 0Z','#4b2553'],['M8.500 7.700L9.400 5.900L10.300 7.200L11.600 5.400L12.300 6.700L13.800 5.200L14.200 6.700Z','#e3b23c']],
  ELA:[[O(11),'#f4ecd6'],[O(9.800),'#7d1f22'],[O(9),'#f4ecd6'],...rosa('#c02f2c','#d9544a','#e3b23c','#4f8a4a')],
  // campo bianco e verde, drago passante
  ETU:[[O(11),'#f6f1e2'],['M1.200 13.400H22.800A11 11 0 0 1 1.200 13.400Z','#3d8a4c'],['M20.800 8.500L18.700 6.200L17.900 4.700L16.800 6C15.600 6.300 15 7.200 15 8.400C15 9.600 14.700 10.300 13.700 10.700L13.900 5.500L11.800 7.200L9.900 4.700L9.200 7.400L6.300 6.600L8.300 11C6.900 11.600 6 12.600 5.700 14C4.600 14.400 3.800 13.700 4.100 12.500L5 12.700L3.600 9.800L2.200 12.400L3 12.400C2.700 14.900 4.300 16.300 6.200 15.700L5.600 18.600L7.900 18.700L7.800 17.700L9 15.700L12.500 15.500L13.400 18.600L15.700 18.700L15.500 17.600L14.900 15C16.300 14 17.200 12.600 17.400 10.700L19.700 13.200L20.600 11.300L18.300 9.600L20.500 9.900Z','#c4272b']],
  EPE:[[O(11),'#7a5414'],[O(9.600),'#24406e'],['M7.200 5.500C4.600 9 5 15.500 9.600 18.300C14.200 20.800 19.300 18 20 13.400C17.700 16.300 13.600 16.600 11 14.200C8.500 11.900 7.600 8.500 7.200 5.500Z','#f3f1e6'],['M15.500 5L16.200 7L18.300 7L16.600 8.300L17.200 10.300L15.500 9.100L13.800 10.300L14.400 8.300L12.700 7L14.800 7Z','#e3b23c']]}}};
