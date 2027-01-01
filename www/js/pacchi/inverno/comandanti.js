// Chi comanda le quattro armate: storia, carattere e ritratto.
export default {
 chi:{
  AIS:['Carl Gustaf Emil Mannerheim','Comandante in capo finlandese','Nato ad Askainen nel 1867. Servì per trent’anni nell’esercito dello zar. A settantadue anni guidò la difesa della Finlandia dal quartier generale di Mikkeli.'],
  ANO:['Hjalmar Siilasvuo','Colonnello finlandese','Nato a Helsinki nel 1892. Avvocato e soldato, a Suomussalmi e sulla strada di Raate sconfisse due divisioni sovietiche molto più grandi della sua.'],
  APL:['Semën Timošenko','Comandante d’armata sovietico','Nato a Furmanivka, in Ucraina, nel 1895. Da gennaio del 1940 riorganizzò l’attacco, addestrò le truppe e a febbraio ruppe la linea a Summa.'],
  AKA:['Grigorij Štern','Comandante d’armata sovietico','Nato a Smila, in Ucraina, nel 1900. Guidò l’Ottava Armata a nord del Ladoga, dove le sue divisioni restarono accerchiate nella neve. Fu fucilato nel 1941.']},
 carattere:({T,D,N,k})=>({
  AIS:k('Economia di uomini','+2 dadi quando difende con almeno 2 artiglierie','Ha poco di tutto, e non spreca niente.',[1.1,1.04],.03,x=>D(x)&&N(x,'art')>1,'Non abbiamo riserve. Abbiamo una buona linea.',['Bene. Ora tornate al riparo.','Ringraziate gli uomini uno per uno.'],['Si arretra di notte, in silenzio.','Ho chiesto troppo a quei ragazzi.'],'Siamo ancora una nazione. Era questo lo scopo.','Abbiamo dato più di quanto avevamo.','Conosco le corti. Questa mossa l’avevo già vista.'),
  ANO:k('Prima la strada, poi la colonna','+2 dadi quando attacca con meno unità del nemico','Gira attorno, taglia la strada e aspetta il freddo.',[.96,.96],.04,x=>T(x)&&x.L.length<x.en.length,'Loro hanno la strada. Noi abbiamo tutto il resto.',['La strada è tagliata in tre punti.','Raccogliete i cannoni. Ci servono.'],['Nel bosco, in fretta. Ci ritroviamo al lago.','Erano troppi perfino per il freddo.'],'Nessuno credeva a quei numeri. Nemmeno io.','Mancavano sempre gli stessi: gli uomini.','Una causa persa. Da avvocato ne ho viste altre.'),
  APL:k('Di nuovo, ma meglio','+2 dadi quando attacca con almeno 2 artiglierie e 1 carro','Ferma tutto, prepara tutto, poi colpisce in un punto solo.',[1.02,1.1],.06,x=>T(x)&&N(x,'art')>1&&N(x,'arm','htk')>0,'A dicembre abbiamo sbagliato. Adesso si fa sul serio.',['Cannoni, carri, fanteria: in quest’ordine.','Il settore è nostro. Avanti i genieri.'],['Si torna alle basi e si ripete la prova.','Mancava il fuoco. Ne avrete di più.'],'Abbiamo vinto. Ora contiamo quanto è costato.','Una lezione amara, e serviva a noi.','Lo scriverò nel rapporto, con il nome.'),
  AKA:k('Avanti sulla strada','+2 dadi quando attacca con almeno 4 fanterie','Avanza su ogni strada che trova, anche se è una sola.',[1.04,1],.07,x=>T(x)&&N(x,'inf')>3,'La carta mostra una strada. Dovrà bastare.',['La colonna è passata. Quasi tutta.','Un villaggio, un lago, un altro villaggio.'],['Accendete i fuochi e chiudete i carri in cerchio.','Le cucine non arrivano più.'],'Il nord è nostro, e pesa come il ghiaccio.','Ci avevano detto dodici giorni.','Nella foresta non si vede mai chi arriva alle spalle.')}),
 ritratti({p,l,o,star,bust,volto,baf,lati}){
  const Y='#e5b53c',YD='#a8761c',R='#c0342a',
   bottoni=(x,Q,c=Y)=>Q.map(y=>o(x,y,1.300,c)).join(''),
   // colletto chiuso e rovesciato, con la mostrina
   colletto=(c,d,m,f)=>p('M33 80C36 73 41 71 45 72.500L50 80L42 90Z',c)+p('M67 80C64 73 59 71 55 72.500L50 80L58 90Z',d)+p('M36 79.500L42 75.500L46 80.500L41 86Z',m)+p('M64 79.500L58 75.500L54 80.500L59 86Z',m)+f,
   // berretto con visiera
   berretto=(c,d,f)=>p('M25 27C27 16 40 11.500 50 11.500C60 11.500 73 16 75 27C74 31 70 33.500 67.500 34H32.500C30 33.500 26 31 25 27Z',c)+p('M58 12.300C67 14.500 74 19 75 27C74 31 70 33.500 67.500 34H59C63 27 62 19 58 12.300Z',d)+p('M31.800 30.500Q50 25.500 68.200 30.500L68 38Q50 33.500 32 38Z',f)+p('M30.500 37.500Q50 32.500 69.500 37.500C66 43.500 58 43 50 43S34 43.500 30.500 37.500Z','#15171b')+l('M36 38.800Q44 36.200 54 36.400',1.300,'#ffffff55'),
   // ciuffi di pelo lungo un bordo
   pelo=(x0,x1,y,h,c)=>Array.from({length:Math.round((x1-x0)/3)},(_,k)=>l(`M${x0+k*3} ${y+(k%2)*1.800}q-1.600 ${-h*.5} -.4 ${-h*.8}`,.9,c)).join(''),
   colbacco=(c,d,lu,h=15)=>p(`M29.500 38C27 ${h+13} 29 ${h+2} 35 ${h}C43 ${h-3.500} 57 ${h-3.500} 65 ${h}C71 ${h+2} 73 ${h+13} 70.500 38C62 34 38 34 29.500 38Z`,c)+p(`M58 ${h-2.200}C64 ${h-1.500} 68 ${h+1} 70 ${h+6}C72.500 ${h+12} 72 32 70.500 38C66 36 62 35.300 58.500 35C62 ${h+14} 62 ${h+5} 58 ${h-2.200}Z`,d)+pelo(33,62,26,5,lu)+pelo(32,68,35,5,lu)+pelo(38,62,18,3,lu),
   fiocchi=L=>L.map(([x,y,r])=>o(x,y,r||1.200,'#ffffffd0')).join('');
  return{
  // alto, asciutto, baffi curati, berretto grigio con la coccarda azzurra: un maresciallo d’altri tempi
  AIS:bust('#8b949b','#626c74')+volto({t:16,z:16.800,j:12.400,jy:66.500,m:6.600,c:76.500,n:11,s:'#e6b596',d:'#bd866a',h:'#b9b4aa',top:15,oy:47.500,g:7.900,a:4,o:2,pl:.7,bo:1,sb:2.100,ab:.4,arc:1.300,cb:'#8d877c',ir:'#4f7892',nx:4,ny:59,gob:1,my:67.500,mw:5.800,mc:-.2,lb:.6,nl:1.500,zc:.7,lin:1,x:lati('#c9c4b9',16.800,51)})
   +baf('#a29b8f',10.500,61.800,4,.5)+l('M42 64.300Q46 62.300 49.300 63.300M50.700 63.300Q54 62.300 58 64.300',1,'#dcd7cb')
   +colletto('#98a1a8','#6d777f','#e7ebea',star(39.800,80.800,2,Y)+star(60.200,80.800,2,YD))+p('M47 84H53V101H47Z','#747e86')+bottoni(50,[88,94,100])
   +p('M30 91H42V95H30Z','#e7ebea')+p('M32 91h2.400v4h-2.400ZM37 91h2.400v4h-2.400Z','#2f6fb0')+o(64,94,4.200,Y)+o(64,94,3,'#f4f1e6')+star(64,94,2.400,'#2f6fb0')
   +berretto('#9aa3aa','#6f7981','#4e585f')+l('M32 31.800Q50 27 68 31.800',1,Y)+o(50,21.500,3.700,'#f4f1e6')+o(50,21.500,2.500,'#3f86c4')+o(50,21.500,1.100,'#f4f1e6'),
  // viso largo e segnato dal freddo, colbacco di pelo e tuta bianca
  ANO:bust('#eef3f3','#bccace')+volto({t:17.400,z:18,j:14.600,jy:66,m:8.400,c:75.500,n:13,s:'#eab08f',d:'#c27f60',h:'#6a5442',oy:47,g:8.200,a:3.900,o:2,pl:.5,bo:1.100,sb:2.300,ab:.3,arc:1.200,cb:'#6f563f',ir:'#5b8aa6',nx:4.400,ny:58,pa:.9,my:67,mw:6.200,mc:.4,lb:.8,nl:1.300,fos:1,lin:1,fro:1})
   +[[39,57],[61,57]].map(([x,y])=>o(x,y,2.600,'#d9705540')).join('')+[38,42,46,54,58,62].map(x=>l(`M${x} ${70+(x%4)}l.300 1.400`,.7,'#8a6a5466')).join('')
   +p('M30 84C31 75 38 71.500 44 72.500L50 82L40 93Z','#ffffff')+p('M70 84C69 75 62 71.500 56 72.500L50 82L60 93Z','#cad6d9')+p('M43 75.500L50 86L57 75.500L54 74L50 79L46 74Z','#747e86')+l('M50 86V101',1.200,'#9fb0b5')+bottoni(53,[91,98],'#8a9ba0')
   +p('M22 89L30 84L46 101H36Z','#7a5230')+p('M22 89L25 87L40 101H36Z','#a8744a')
   +p('M30 36C27.500 42 28 50 31 57L35 56C33.500 49 33.500 43 35 37Z','#6b5d4e')+p('M70 36C72.500 42 72 50 69 57L65 56C66.500 49 66.500 43 65 37Z','#43392f')+colbacco('#75675a','#4c4238','#a49584')
   +o(50,27,3.900,'#f4f1e6')+o(50,27,2.700,'#3f86c4')+o(50,27,1.200,'#f4f1e6')+fiocchi([[14,24],[22,58],[86,34],[80,66],[10,44,1.600],[91,54,1.500],[72,10],[26,10,1.500]]),
  // testa rasata, collo taurino, cappotto con le mostrine rosse
  APL:bust('#7d7a55','#585638')+volto({t:18.200,z:18.800,j:16.400,jy:66,m:9.600,c:76,n:15.500,s:'#e7af8b',d:'#bf7f5e',h:'#5a4a3c',top:12.500,oy:47,g:8.500,a:3.700,o:1.800,pl:.7,inc:-.2,bo:1,sb:2.600,ab:.9,arc:.7,cb:'#4a3b2e',ir:'#4a5a50',nx:4.800,ny:57.500,pa:1.200,my:66.500,mw:6.600,mc:-.5,lb:.7,nl:1.500,fos:1,dop:4,fro:2})
   +l('M39 21Q45 15.500 54 16.500',2.800,'#fff4e360')+p('M31.800 34C30.500 39 30.800 43 32 47C33 41 33.500 37 34.500 32Z','#9a7f6a88')+p('M68.200 34C69.500 39 69.200 43 68 47C67 41 66.500 37 65.500 32Z','#6a503f88')
   +colletto('#8a875f','#63613f',R,[[38.600,82],[41,79.700],[43.400,77.400]].map(([x,y])=>star(x,y,1.500,Y)).join('')+[[61.400,82],[59,79.700],[56.600,77.400]].map(([x,y])=>star(x,y,1.500,YD)).join(''))
   +l('M50 82V101',1.100,'#3f3d28')+bottoni(46.500,[90,97])+bottoni(53.500,[90,97],YD)+p('M70 82L76 84L44 101H35Z','#5a3a24')+l('M70 82.500L36 101',1,'#8a5f3c')+a5(64,94),
  // giovane, capelli scuri sotto il colbacco grigio con la stella
  AKA:bust('#8d8a80','#625f57')+volto({t:16.600,z:16.800,j:13.200,jy:66,m:7.600,c:75.500,n:11.500,s:'#e0a986',d:'#b57856',h:'#2c2420',oy:47,g:8,a:4.200,o:2.400,pl:.2,sb:2.700,ab:.5,arc:1.700,cb:'#2c2420',ir:'#3b2a20',nx:4.300,ny:58.500,gob:.9,my:67,mw:5.800,mc:.2,lb:1.200,nl:.9,bo:.5,fos:1,x:lati('#2c2420',16.800,50)})
   +p('M29 86C30 75 38 71 45 72L50 80L41 95Z','#b9b4a6')+p('M71 86C70 75 62 71 55 72L50 80L59 95Z','#857f72')+pelo(31,44,84,5,'#ddd8ca')+pelo(57,70,84,5,'#aaa497')+p('M44 75L50 84L56 75L53 73.500L50 78L47 73.500Z',R)
   +l('M50 84V101',1.100,'#3c3a34')+bottoni(46,[93,99])+bottoni(54,[93,99],YD)+p('M27 93H38V97H27Z',R)+star(32.500,95,1.600,Y)
   +colbacco('#a9a497','#77726a','#d2cdbf',13)+star(50,26.500,5,Y)+star(50,26.500,3.900,R)+fiocchi([[12,30],[20,62],[88,28],[82,60],[90,46,1.600],[24,12]])};
  function a5(x,y){return l(`M${x} ${y-5}V${y-2}`,1.600,R)+star(x,y,3.800,Y)}}};
