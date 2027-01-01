// Chi comanda le quattro parti: storia, carattere e ritratto. Persone (ed ex persone) inventate.
export default {
 chi:{
  VFO:['Il Controllore','Capo della Folla','Controllava i biglietti sul tram 9 di Lumera. Il Brusio l’ha preso al capolinea, e da allora sale tutta la città.'],
  VBR:['Nonna Muschio','Custode di Selvabruna','Era la guardaparco più anziana dell’isola. Non ha lasciato il bosco: è il bosco che le è cresciuto addosso.'],
  VSO:['Elio Sarti','Capitano del Soccorso','Medico di bordo sull’ultimo traghetto. Doveva restare a Tramonda due giorni, e ha disdetto il ritorno.'],
  VCO:['Zia Delfina','Voce delle Comunità','Bidella per quarant’anni. Dice che gli infetti sono più ordinati di una terza media all’intervallo.']},
 carattere:({T,D,N,k,R,U})=>({
  VFO:k('Tutti a bordo','+2 dadi quando attacca con almeno 5 unità','Riempie le strade e spinge dove c’è posto.',[1,1],.08,x=>T(x)&&x.mio.length>4,'Bigliettiii… bigliettiii…',['Posto… occupato.','Avanti… c’è spazio in fondo.'],['Prossima… fermata.','Corsa… sospesa.'],'Capolinea. Si scende… si resta.','Il mio… turno… è finito?','Senza biglietto… si paga doppio.'),
  VBR:k('Passi nel muschio','+2 dadi quando attacca con non più di 4 unità','Sbuca a piccoli gruppi e sparisce tra i pini.',[1,1],.06,x=>T(x)&&x.mio.length<5,'Il bosco… ha fame… di compagnia.',['Qui… crescerà… l’erba.','Restate… fa fresco.'],['Le foglie… cadono. Poi… tornano.','Shhh… si dorme… in piedi.'],'Ora è tutto… bosco.','Che silenzio… che pace.','Chi calpesta… i fiori… se lo ricorda.'),
  VSO:k('Nessuno indietro','+2 dadi quando difende con almeno 4 unità','Tiene le posizioni e protegge i laboratori.',[1.05,1.04],.03,x=>D(x)&&x.mio.length>3,'Piano, in silenzio e tutti insieme. Torniamo a casa tutti.',['Aprite le finestre, arriva aria buona.','Zona sicura. Contate i presenti.'],['Chi è rimasto fuori? Si torna a prenderlo.','Arretriamo. La cura viene prima.'],'Spegnete le sirene. Stanotte si dorme.','Io resto qui. Qualcuno dovrà pur svegliarli.','Mi serviva un alleato, non una ricaduta.'),
  VCO:k('Silenzio in corridoio','+2 dadi quando difende con meno unità del nemico','Difende le sue porte e riparte con pazienza.',[1.05,1.02],.04,x=>D(x)&&x.L.length<x.en.length,'Nessuno corre nei corridoi. Nemmeno voi laggiù.',['Pulitevi i piedi, che ho appena lavato.','Qui c’era un gran disordine.'],['Suona la campanella, tutti fuori.','Prendo nota. Poi faccio i conti.'],'Brave, bravi. Domani però si rimette a posto.','Le chiavi sono sotto lo zerbino. Trattatela bene.','Questa la scrivo sul registro.')}),
 ritratti({p,l,o,bust,volto,baf}){
  const acceso=(x,y,r=3.100)=>o(x,y,r*2.300,'#ffd34e3c')+o(x,y,r*1.500,'#ffd34e66')+o(x,y,r,'#ffcf3a')+o(x-.6,y-.8,r*.42,'#fffbe0');
  const vene=(...L)=>L.map(d=>l(d,1,'#7d4fa3')).join('');
  return{
  // berretto da tranviere con il 9, divisa viola, striscia di biglietti in bocca al taschino
  VFO:bust('#6d4a90','#4b3068')+volto({t:16,z:17.600,j:12.500,jy:67,m:6.500,c:78,n:10.500,s:'#b3c4ac',d:'#809684',h:'#3b3340',oy:46.500,g:8.200,a:4.600,o:3,pl:.5,bo:1.800,sb:2.100,arc:1.200,ab:-.8,cb:'#3b3340',ir:'#ffcf3a',nx:4,ny:58.500,my:68.500,mw:7.500,mc:-.8,lb:.6,nl:1.700,zc:.7,lab:'#6b5470'})
   +acceso(41.800,46.300)+acceso(58.200,46.300)+vene('M33.500 52Q36 55 35.500 60L38 64','M66 50Q63 55 65 59','M44 76Q46 80 45 85')
   +p('M31.500 47C30.500 41 31 36 32.500 33H36L34.500 42ZM68.500 47C69.500 41 69 36 67.500 33H64L65.500 42Z','#3b3340')
   +p('M23 21C26 8 38 4 50 4C62 4 74 8 77 21C78 26 74 29 70 31H30C26 29 22 26 23 21Z','#6d4a90')+p('M50 4C62 4 74 8 77 21C78 26 74 29 70 31H56C62 22 60 10 50 4Z','#4b3068')+p('M30 26.500Q50 21 70 26.500V34Q50 29 30 34Z','#2f2040')+l('M30.500 30.500Q50 25 69.500 30.500',1.200,'#e0b24a')
   +p('M28 34Q50 27.500 72 34Q70 40 62 40Q50 35.500 38 40Q30 40 28 34Z','#1f1628')+l('M33 36Q50 31.500 67 36',1,'#6b5a80')+o(50,17.500,6.300,'#e0b24a')+o(50,17.500,4.800,'#3a2352')+`<path d="M52.300 16.200a2.300 2.300 0 1 0 -4.600 0a2.300 2.300 0 1 0 4.600 0q0 4 -3 5.600" fill="none" stroke="#f6e6b0" stroke-width="1.500"/>`
   +p('M33 81L44 77L50 88L56 77L67 81L60 101H40Z','#e6e0d0')+p('M56 77L67 81L60 101H50V88Z','#c2baa6')+p('M47 86H53L55 101H45Z','#c9a13c')+l('M36 80L47 101M64 80L53 101',2,'#2f2040')
   +p('M66 88L80 84L82 92L68 96Z','#f4ecd2')+p('M80 84L90 88L89 96L82 92Z','#dccfa8')+l('M69.500 90.500L78 88M70.500 93L79 90.500M84 88L88 90',1,'#8a5fb0')+[[22,88],[20,95]].map(([x,y])=>o(x,y,1.900,'#e0b24a')).join('')+p('M25 82L33 79L34 82L26 85Z','#e0b24a'),
  // muschio al posto dei capelli, rametti, funghi e lucciole
  VBR:p('M50 10C26 8 14 26 17 48C10 58 12 76 20 84C24 92 30 96 36 92H64C70 96 76 92 80 84C88 76 90 58 83 48C86 26 74 8 50 10Z','#4f6b2c')+p('M50 10C74 8 86 26 83 48C90 58 88 76 80 84C76 92 70 96 64 92H56C66 70 68 30 50 10Z','#38501f')
   +l('M28 22C20 16 18 8 20 2M22 11L13 7M24 16L30 5M72 22C80 16 82 8 80 2M78 11L88 8M76 16L70 6',3,'#5d4028')+l('M28 22C20 16 18 8 20 2M72 22C80 16 82 8 80 2',1,'#8a6441')
   +bust('#6b7a3a','#4c5828')+volto({t:16,z:17.200,j:12,jy:66,m:6,c:77,n:9.500,s:'#b8c79b',d:'#869a6c',h:'#5d7a33',oy:47,g:8.100,a:4.300,o:2.700,pl:.6,bo:1.600,sb:3.200,arc:2,ab:-.5,cb:'#6f8f3c',ir:'#ffcf3a',nx:3.900,ny:59,pa:1,my:68.500,mw:7,mc:1.300,lb:.8,nl:2.200,lin:1.600,fro:3,lab:'#7a5f5a'})
   +acceso(41.900,47,2.900)+acceso(58.100,47,2.900)+vene('M34 54Q37 57 36 62','M65.500 53Q63 58 64.500 62')
   +p('M30 48C27 30 35 17 50 17C65 17 73 30 70 48C69 42 67 38 63 36Q60 40 57 35Q53 40 49 35Q45 40 42 35.500Q38 40 36 37C33 39 31 43 30 48Z','#7f9f45')+p('M50 17C65 17 73 30 70 48C69 42 67 38 63 36Q60 40 57 35C61 30 58 21 50 17Z','#5d7a33')
   +[[36,27],[44,22],[55,24],[62,30],[40,31],[51,30],[26,40],[74,42],[23,58],[78,60],[27,74],[74,76]].map(([x,y],i)=>o(x,y,2.300,i%2?'#a5c25a':'#94b34f')+o(x-.6,y-.7,.9,'#d6e69a')).join('')
   +p('M64 23C64 16 76 16 76 23Q70 26 64 23Z','#d3623a')+p('M68.500 23.500H71.500V30H68.500Z','#efe2c6')+o(68,20.500,1,'#fbe9cf')+o(72.500,21,.9,'#fbe9cf')+p('M27 30C27 25 35 25 35 30Q31 32 27 30Z','#d3623a')+p('M30 30.500H32V35H30Z','#efe2c6')
   +p('M30 84Q40 78 50 86Q60 78 70 84L76 101H24Z','#7f9f45')+p('M50 86Q60 78 70 84L76 101H50Z','#5d7a33')+p('M44 90C48 84 56 86 58 92C52 96 46 95 44 90Z','#c98a2b')+l('M45 90.500Q51 89 57 92',.9,'#7a4f18')+p('M33 92l6-2.500 1 5.500-5 2Z','#e0c27a')+l('M34.500 93.500l4-1.500',.9,'#6b5426')
   +[[12,36],[88,30],[92,66],[8,68]].map(([x,y])=>o(x,y,3.300,'#ffe57a44')+o(x,y,1.300,'#ffe57a')).join(''),
  // barba corta, giubba arancione con le strisce, stetoscopio e cuffia radio
  VSO:bust('#e0762a','#b3551a')+volto({t:16.600,z:17.400,j:14,jy:66,m:8,c:77.500,n:11.500,s:'#b98258',d:'#8a5939',h:'#1f1a18',oy:46,g:8.100,a:4.200,o:2.500,pl:.5,bo:.8,sb:2.500,arc:1.500,ab:.4,cb:'#1f1a18',ir:'#3a2a1c',nx:4.400,ny:58,my:67,mw:6.800,mc:.9,lb:1,nl:1.200,lin:.8,lab:'#8a4a3c'})
   +p('M32.500 54C33 64 37 75 50 80C63 75 67 64 67.500 54C66 60 63 63 59.500 62Q50 58.500 40.500 62C37 63 34 60 32.500 54ZM43 67Q50 64.500 57 67Q56 71.500 50 71.500Q44 71.500 43 67Z','#2a221f','fill-rule="evenodd" opacity=".93"')
   +p('M31.500 46C27 26 36 12 50 12C65 12 73 26 68.500 46C68 38 66 33 63 30C56 32 44 32 38 28C34 32 32 38 31.500 46Z','#2a221f')+p('M50 12C65 12 73 26 68.500 46C68 38 66 33 63 30C64 22 59 15 50 12Z','#15110f')+l('M39 20Q46 15 54 17M37 25Q46 20 58 22',1,'#54463f')
   +l('M29.500 46C26 20 38 7 50 7C62 7 74 20 70.500 46',3,'#3b4a52')+p('M26 42C26 39 32 39 33 42V53C32 56 26 56 26 53Z','#3b4a52')+p('M67 42C68 39 74 39 74 42V53C74 56 68 56 67 53Z','#2a363d')+l('M29 55Q31 67 42 70.500',1.800,'#3b4a52')+o(43,70.500,2,'#1c2428')+o(29.500,47.500,1.500,'#e2533c')
   +p('M28 86L40 80L44 101H32ZM72 86L60 80L56 101H68Z','#f3ecc8')+p('M60 80L72 86L68 101H56Z','#d3c99c')+p('M40 80L50 92L60 80L56 101H44Z','#2b3b46')+l('M39 79Q36 92 44 95M61 79Q64 92 57 95',1.700,'#20282d')+o(57,96,3.300,'#c9d2d4')+o(57,96,1.700,'#6b7a80')
   +p('M14 91H24V94H14Z','#f3ecc8')+p('M77 89H87V99H77Z','#fff')+p('M80.700 90.500H83.300V92.700H85.500V95.300H83.300V97.500H80.700V95.300H78.500V92.700H80.700Z','#d8432f'),
  // occhiali tondi, crocchia con la matita, grembiule e mazzo di chiavi
  VCO:l('M87 101L79 22',3.400,'#8a5f38')+l('M86 101L78 22',1.100,'#c19058')+p('M68 24L90 21L92 6Q80 2 67 9Z','#d9b25a')+l('M71 22L70 10M76 21.500L75.500 7M81 21L81.500 6M86 21L87 7',1,'#a67f34')+p('M68 24L90 21V25L68.500 28Z','#b3402c')
   +o(50,11,9,'#cfcac2')+p('M50 2C58 2 61 12 55 19Q50 20 46 19C54 15 55 7 50 2Z','#a39d94')+l('M37 5L64 17',2.200,'#e0a92e')+p('M37 5L33.500 3.300L36.200 7Z','#3a2c20')+l('M61.500 16L64 17',2.200,'#d3584a')
   +bust('#4f97a8','#356d7b')+volto({t:16.400,z:18,j:14,jy:65.500,m:7.500,c:76.500,n:10.500,s:'#eabf9c',d:'#c4906c',h:'#b7b1a8',oy:46.500,g:8.300,a:4,o:2.400,pl:.7,bo:1,sb:1.700,arc:2.200,ab:.7,cb:'#98928a',ir:'#3d5c74',nx:3.900,ny:58.500,pa:.8,my:67,mw:6.600,mc:1,lb:.8,nl:1.700,lin:1.300,fro:2,dop:3,lab:'#b0564a'})
   +p('M31 47C27 27 36 14 50 14C64 14 73 27 69 47C68.500 38 65 31 58 28.500Q50 34 42 29C35 31 31.500 38 31 47Z','#cfcac2')+p('M50 14C64 14 73 27 69 47C68.500 38 65 31 58 28.500C60 23 57 17 50 14Z','#a39d94')+l('M35 32Q41 22 50 18M64 31Q60 22 53 18',1,'#8d877e')
   +[41.700,58.300].map(x=>`<circle cx="${x}" cy="46.800" r="7" fill="#dff0f230" stroke="#7a2f3a" stroke-width="1.700"/>`).join('')+l('M48.700 46Q50 44.800 51.300 46M34.700 45.500L31.500 44.500M65.300 45.500L68.500 44.500',1.700,'#7a2f3a')+l('M37.500 43.500L40 41.200M54 43.500L56.500 41.200',1,'#ffffffb0')
   +o(31.500,56,1.700,'#e0b24a')+o(68.500,56,1.700,'#e0b24a')
   +p('M31 82L42 77L50 86L58 77L69 82L72 101H28Z','#f1ead6')+p('M58 77L69 82L72 101H50V86Z','#d2c7a8')+p('M38 89H62V101H38Z','#c9622f')+p('M52 89H62V101H52Z','#a34a20')+l('M38 89H62M50 92V101',1,'#f1d7a8')
   +`<circle cx="28" cy="88" r="5" fill="none" stroke="#c9d2d4" stroke-width="1.700"/>`+l('M26 93L23 100M28.500 93.500L28.500 101M31 92.500L34 99',2.300,'#d9a441')}}};
