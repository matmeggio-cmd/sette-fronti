// Clan, articoli delle province, nomi delle unità, doti e insegne (mon).
const v=(t,k,o={})=>({t,k,...o});
export default {
 naz:{
  JTY:{n:'Toyotomi',a:'i',c:'#cf9a35',th:9,cap:'sjset',el:'cap',ag:'dei Toyotomi',no:'mar',mx:{inf:5,art:2.4,arm:2,mec:1,htk:.6,bun:.5,cr:.3,dd:.2}},
  JMO:{n:'Mori',a:'i',c:'#a9473f',th:7,cap:'sjaki',el:'cap',ag:'dei Mori',mx:{inf:5,art:2.2,arm:1.6,mec:.8,mar:1,bun:.3,cr:.4,dd:.6}},
  JSH:{n:'Shimazu',a:'gli',c:'#c8703a',th:8,cap:'sjsat',el:'cap',ag:'degli Shimazu',no:'mar',mx:{inf:5,art:3,arm:1.8,mec:1,htk:.4,bun:.3,cr:.2,dd:.4}},
  JTO:{n:'Tokugawa',a:'i',c:'#4a78b0',th:8,cap:'sjmus',el:'cap',ag:'dei Tokugawa',no:'mar',mx:{inf:5,art:2.4,arm:2.4,mec:1,htk:.8,bun:.5,cr:.2,dd:.3},fig:{art:'cannonejp'}},
  JDA:{n:'Date',a:'i',c:'#3f9184',th:7,cap:'sjmiy',el:'cap',ag:'dei Date',no:'mar',mx:{inf:5,art:2.2,arm:1.4,mec:2.4,htk:.3,bun:.3,cr:.1,dd:.2}}},
 vesti:{inf:['Ashigaru','reparto di ashigaru','reparti di ashigaru','','ashigaru'],
  art:['Armi da fuoco','reparto con armi da fuoco','reparti con armi da fuoco','','archibugiere'],
  mec:['Cavalieri','squadrone di cavalieri','squadroni di cavalieri','percorrono 2 territori, se il primo è amico','cavjap'],
  arm:['Samurai','reparto di samurai','reparti di samurai','','samurai'],
  htk:['Guardia del clan','reparto della guardia','reparti della guardia','lenti, ma quasi inarrestabili','guardiajp'],
  mar:['Marinai Murakami','ciurma dei Murakami','ciurme dei Murakami','2 dadi in più quando sbarcano','ashigaru'],
  bun:['Castelli','castello','castelli','non si muovono, ma sono molto forti in difesa','castellojp'],
  tra:['Kobaya','barca kobaya','barche kobaya','ognuna porta 2 reparti di ashigaru, oppure 1 di ashigaru e 1 di samurai','kobaya'],
  dd:['Sekibune','nave sekibune','navi sekibune','veloci da costruire, buone in ogni flotta','sekibune'],
  cr:['Atakebune','nave atakebune','navi atakebune','','atakebune']},
 // le province giapponesi non vogliono l’articolo: «in Satsuma». Ueda, Aizu, Miyagi e Nanbu sono luoghi: «a Ueda»
 arti:{in:'sjsat sjhyu sjhig sjhiz sjchi sjbun sjnag sjizu sjaki sjbiz sjina sjhar sjtan sjiyo sjtos sjawa sjset sjyam sjyat sjomi sjise sjmin sjowa sjmik sjsur sjsag sjmus sjkaz sjhit sjsmt sjkai sjshn sjech sjkag sjego sjdew'},nel:'',
 schieramenti:{'Esercito dell’Ovest':'l’','Esercito dell’Est':'l’'},
 doti:{
  JTY:[v('Il tesoro di Osaka: 1 denaro e 1 provvista in più a ogni round.','res',{v:[1,0,1]})],
  JMO:[v('Signori del Mare Interno: +2 dadi nelle battaglie navali.','sea',{d:2})],
  JSH:[v('Tiratori di Satsuma: +2 dadi quando difendono con almeno 2 reparti con armi da fuoco.','def',{u:'art',m:2,d:2})],
  JTO:[v('Veterani di Mikawa: +2 dadi quando attaccano con almeno 3 reparti di samurai.','atk',{u:'arm',m:3,d:2})],
  JDA:[v('Cavalli del nord: +2 dadi quando attaccano con almeno 2 squadroni di cavalieri.','atk',{u:'mec',m:2,d:2})]},
 // mon semplificati: paulonia, una linea e tre dischi, croce nel cerchio, tre foglie di malva, tre bande verticali
 insegne:({O})=>{const giro=(d,n,c)=>Array.from({length:n},(_,k)=>[d(k*2*Math.PI/n),c]),f=(a,r,w,h)=>{const P=(x,y)=>{const s=Math.sin(a),c=Math.cos(a),X=x*c+(r+y)*s,Y=x*s-(r+y)*c;return`${(12+X).toFixed(2)} ${(12+Y).toFixed(2)}`};return`M${P(0,-h*.55)}C${P(-w*.4,-h*.75)} ${P(-w,-h*.4)} ${P(-w,h*.05)}C${P(-w*.85,h*.4)} ${P(-w*.3,h*.35)} ${P(0,h*.6)}C${P(w*.3,h*.35)} ${P(w*.85,h*.4)} ${P(w,h*.05)}C${P(w,-h*.4)} ${P(w*.4,-h*.75)} ${P(0,-h*.55)}Z`};return{
  JTY:[[O(11),'#7a4a12'],[O(9),'#f3ddA0'.toLowerCase()],['M12 11.5C10 9.800 7 10.200 5 12.300C5.800 13.300 5.600 14 5.200 15C7 15 8 15.600 8.600 16.800C10.300 16 11.600 14.500 12 11.500ZM12 11.500C14 9.800 17 10.200 19 12.300C18.200 13.300 18.400 14 18.800 15C17 15 16 15.600 15.400 16.800C13.700 16 12.400 14.500 12 11.500ZM12 11.800C10.700 14 10.200 16.500 12 19.300C13.800 16.500 13.300 14 12 11.800Z','#7a4a12'],['M11.600 5H12.400V11.500H11.600ZM8.300 7L9 6.700L11 11L10.400 11.300ZM15.700 7L15 6.700L13 11L13.600 11.300Z','#7a4a12'],...[[12,4.900],[12,7.200],[10.900,6.200],[13.100,6.200],[8.300,7],[9.100,8.700],[15.700,7],[14.900,8.700]].map(([x,y])=>[`M${x-1} ${y}a1 1 0 1 0 2 0a1 1 0 1 0 -2 0Z`,'#7a4a12'])],
  JMO:[[O(11),'#6f231d'],[O(9),'#f4ead2'],['M5.500 6.200H18.500V8.600H5.500Z','#6f231d'],...[[12,11.900],[8.700,16.700],[15.300,16.700]].map(([x,y])=>[`M${x-2.400} ${y}a2.400 2.400 0 1 0 4.800 0a2.400 2.400 0 1 0 -4.800 0Z`,'#6f231d'])],
  JSH:[[O(11),'#f4ead2'],[O(9.600),'#2b2420'],[O(7),'#f4ead2'],['M10.700 3H13.300V10.700H21V13.300H13.300V21H10.700V13.300H3V10.700H10.700Z','#2b2420']],
  JTO:[[O(11),'#1f3a5c'],[O(9.300),'#f1ead2'],[O(8.400),'#1f3a5c'],...giro(a=>f(a,4,3.300,6),3,'#f1ead2'),...giro(a=>{const s=Math.sin(a),c=Math.cos(a);return`M${(12+s*1.200-c*.35).toFixed(2)} ${(12-c*1.200-s*.35).toFixed(2)}L${(12+s*6).toFixed(2)} ${(12-c*6).toFixed(2)}L${(12+s*1.200+c*.35).toFixed(2)} ${(12-c*1.200+s*.35).toFixed(2)}Z`},3,'#1f3a5c')],
  JDA:[[O(11),'#143b38'],[O(9),'#f1ead2'],['M6.600 6.400H8.800V17.600H6.600ZM10.900 4.400H13.100V19.600H10.900ZM15.200 6.400H17.400V17.600H15.200Z','#143b38']]}}};
