// Guerra fredda, ottobre 1962. Il mondo visto dal Polo Nord: azimutale equidistante, Europa in basso, America a sinistra.
export const id='gf',W=2200,H=2200,PREC=.04,CUT=6.5;
const K=14.15,L0=18,C=1100,rad=Math.PI/180;
export const proj=(o,l)=>{const c=90-l,r=(c-6*(1-Math.exp(-c/9)))*K,t=(o-L0)*rad;return[C+r*Math.sin(t),C+r*Math.cos(t)]};
export const CLIP=Array.from({length:180},(_,k)=>proj(k*2-180,CUT));
export const DEAD=['Mexico','Guatemala','Belize','Honduras','El Salvador','Nicaragua','Costa Rica','Panama','Colombia','Venezuela','Haiti','Dominican Republic','Jamaica','Puerto Rico','The Bahamas','Ireland','Mauritania','Mali','Niger','Chad','Sudan','Senegal','Gambia','Guinea','Guinea Bissau','Burkina Faso','Nigeria','Benin','Togo','Ghana','Sierra Leone','Ethiopia','Eritrea','Djibouti','Somalia','Somaliland','S. Sudan','Central African Republic','Cameroon','Ivory Coast','Yemen','Oman','Western Sahara','Nepal','Bhutan','Bangladesh','Sri Lanka','Malaysia','Afghanistan','Trinidad and Tobago','Faroe Islands'];
const US='United States of America',CA='Canada',RU='Russia',CN='China';
export const T={
  fwas:{n:'USA orientali',o:'CUS',sv:6,r:[0,5,5],ind:1,cap:1,vc:'Washington',lm:'use',c:[US],s:[[-76,40],[-84,40],[-72,44],[-79,36]],at:[-79,39.3]},
  fsou:{n:'USA meridionali',o:'CUS',sv:3,r:[5,1,3],ind:1,vc:'Houston',c:[US],s:[[-97,31.5],[-90,32],[-83,32],[-97,36],[-82,28]],at:[-94,33]},
  fmid:{n:'Grandi Pianure',o:'CUS',sv:3,r:[1,2,4],ind:1,c:[US],s:[[-98,42],[-94,45],[-89,43],[-104,41],[-108,46],[-92,39]],at:[-98.5,43]},
  fcal:{n:'USA occidentali',o:'CUS',sv:3,r:[2,2,2],ind:1,vc:'San Francisco',c:[US],s:[[-119,37],[-121,45],[-112,38],[-110,34]],at:[-116,40]},
  fala:{n:'Alaska',o:'CUS',sv:1,r:[1,0,0],cl:'nor',c:[US],s:[[-152,64]],at:[-152,65]},
  fcub:{n:'Cuba',o:'CSU',w:'CSU',sv:1,r:[0,0,2],vc:'L’Avana',cl:'tro',c:['Cuba','US Naval Base Guantanamo Bay'],s:[[-79,22]]},
  fcan:{n:'Canada orientale',o:'CUK',sv:2,r:[1,2,3],ind:1,cl:'nor',c:[CA],s:[[-72,52],[-84,50],[-62,50]],at:[-74,51]},
  fcao:{n:'Canada occidentale',o:'CUK',sv:1,r:[1,1,1],cl:'nor',c:[CA],s:[[-115,54],[-125,54],[-100,54]],at:[-112,55]},
  farc:{n:'Artico canadese',o:'CUK',sv:1,r:[0,0,0],cl:'nor',c:[CA],s:[[-90,70],[-120,66],[-135,64]],at:[-105,66]},
  fgro:{n:'Groenlandia',o:'CUS',sv:1,r:[0,0,0],cl:'nor',c:['Greenland'],s:[[-40,72]],at:[-42,73]},
  fisl:{n:'Islanda',o:'CUS',sv:1,r:[0,0,0],cl:'nor',c:['Iceland'],s:[[-18,65]]},
  fgbr:{n:'Gran Bretagna',o:'CUK',sv:5,r:[0,3,4],ind:1,cap:1,vc:'Londra',lm:'gbr',c:['United Kingdom','Isle of Man'],s:[[-2,54]]},
  ffra:{n:'Francia-Benelux',o:'CFR',sv:5,r:[0,4,4],ind:1,cap:1,vc:'Parigi',lm:'fra',c:['France','Belgium','Netherlands','Luxembourg','Monaco'],s:[[2.5,47]],at:[2.4,47.3]},
  fbdr:{n:'Germania Ovest',o:'CUS',w:'CUS',sv:4,r:[0,4,2],ind:1,vc:'Bonn',c:['Germany'],s:[[8.5,51.5],[9.5,53.5],[11,48.8],[8,49.3]],pv:{Germany:['Bayern','Baden-Württemberg','Hessen','Rheinland-Pfalz','Saarland','Nordrhein-Westfalen','Niedersachsen','Bremen','Hamburg','Schleswig-Holstein']},at:[9.4,50.4]},
  fddr:{n:'Germania Est',o:'CSU',w:'CPW',sv:3,r:[0,2,1],ind:1,vc:'Berlino',lm:'ger',c:['Germany'],s:[[13,52]],pv:{Germany:['Brandenburg','Berlin','Sachsen','Sachsen-Anhalt','Thüringen','Mecklenburg-Vorpommern']},at:[12.8,52.4]},
  fpol:{n:'Polonia',o:'CPW',sv:4,r:[0,4,3],ind:1,cap:1,vc:'Varsavia',c:['Poland'],s:[[19,52]]},
  fcec:{n:'Cecoslovacchia-Ungheria',o:'CPW',sv:2,r:[0,2,2],ind:1,vc:'Praga',c:['Czech Republic','Slovakia','Hungary'],s:[[18,48.5]],at:[18.6,48]},
  frob:{n:'Romania-Bulgaria',o:'CPW',sv:2,r:[3,1,2],c:['Romania','Bulgaria'],s:[[25,44.8]]},
  fjug:{n:'Jugoslavia-Albania',o:'NEU',sv:1,r:[0,1,1],g:{inf:7,art:2},c:['Republic of Serbia','Croatia','Slovenia','Bosnia and Herzegovina','Montenegro','Macedonia','Kosovo','Albania'],s:[[19,44]]},
  faus:{n:'Austria-Svizzera',o:'NEU',sv:1,r:[0,0,1],g:{inf:6,art:2},c:['Austria','Switzerland','Liechtenstein'],s:[[12,47]]},
  fita:{n:'Italia',o:'CFR',w:'CFR',sv:3,r:[0,2,3],ind:1,vc:'Roma',lm:'ita',c:['Italy','San Marino','Malta'],s:[[12.5,42.5]]},
  fgre:{n:'Grecia',o:'CUK',sv:1,r:[0,0,2],c:['Greece'],s:[[22,39.5]]},
  fspa:{n:'Spagna-Portogallo',o:'CFR',w:'CFR',sv:1,r:[0,1,2],c:['Spain','Portugal','Andorra'],s:[[-4,40]]},
  fnor:{n:'Norvegia-Danimarca',o:'CUK',sv:2,r:[0,2,1],cl:'nor',c:['Norway','Denmark'],s:[[9,61]],at:[9,61]},
  fsve:{n:'Svezia',o:'NEU',sv:1,r:[0,2,0],tr:'iron',g:{inf:6,art:2,ftr:2},cl:'nor',c:['Sweden'],s:[[15,62]]},
  ffin:{n:'Finlandia',o:'NEU',sv:1,r:[0,1,1],g:{inf:5,art:1},cl:'nor',c:['Finland','Aland'],s:[[26,64]]},
  ftur:{n:'Turchia',o:'CUS',w:'CUS',sv:2,r:[0,1,2],vc:'Ankara',c:['Turkey','Cyprus','Northern Cyprus'],s:[[34,39]]},
  fmos:{n:'Mosca',o:'CSU',sv:6,r:[1,4,4],ind:1,cap:1,vc:'Mosca',lm:'mos',cl:'nor',c:[RU],s:[[38,55.5],[42,52.5],[40,58],[46,56],[34,54]],at:[39,54.8]},
  flen:{n:'Leningrado-Baltici',o:'CSU',sv:3,r:[0,3,2],ind:1,vc:'Leningrado',cl:'nor',c:[RU,'Estonia','Latvia','Lithuania'],s:[[31,60],[34,66],[42,64],[21,54.7],[30,57.5]],at:[33,62.5]},
  fucr:{n:'Ucraina-Bielorussia',o:'CSU',sv:3,r:[0,3,4],ind:1,vc:'Kiev',c:['Ukraine','Belarus','Moldova'],s:[[30,50]],pv:{Russia:['Crimea','Sevastopol']},at:[30.5,49.8]},
  fcau:{n:'Caucaso-Volga',o:'CSU',sv:3,r:[5,1,1],ind:1,c:[RU,'Georgia','Armenia','Azerbaijan'],s:[[44,47],[42,44],[47,50.5],[40,47]],at:[44.5,46.3]},
  fura:{n:'Urali',o:'CSU',sv:3,r:[1,4,2],ind:1,cl:'nor',c:[RU],s:[[58,57],[55,52.5],[60,64],[66,57],[54,61],[68,63],[72,68]],at:[60,58.5]},
  fkaz:{n:'Asia Centrale',o:'CSU',sv:2,r:[2,2,2],cl:'des',c:['Kazakhstan','Uzbekistan','Turkmenistan','Kyrgyzstan','Tajikistan','Baykonur Cosmodrome'],s:[[67,46]]},
  fsib:{n:'Siberia',o:'CSU',sv:2,r:[1,2,1],cl:'nor',c:[RU],s:[[80,56],[92,60],[104,55],[95,53],[100,68]],at:[97,61]},
  fyak:{n:'Jacuzia',o:'CSU',sv:1,r:[0,1,1],cl:'nor',c:[RU],s:[[125,65],[118,54]],at:[125,64]},
  fvla:{n:'Vladivostok',o:'CSU',sv:2,r:[0,2,1],ind:1,vc:'Vladivostok',cl:'nor',c:[RU],s:[[134,48],[136,53],[142,50],[128,52]],at:[134,50.5]},
  fkam:{n:'Kamčatka-Čukotka',o:'CSU',sv:1,r:[0,0,0],cl:'nor',c:[RU],s:[[160,56],[155,63],[172,66]],at:[162,65]},
  fcin:{n:'Pechino',o:'CCN',sv:5,r:[0,3,6],ind:1,cap:1,vc:'Pechino',c:[CN],s:[[115,38],[112,40],[118,36.5],[113,34.5],[109,35.5]],at:[113.5,37]},
  fman:{n:'Manciuria',o:'CCN',sv:3,r:[1,4,2],ind:1,cl:'nor',c:[CN],s:[[124,44],[127,47],[123,41.5],[115,44]],at:[124.5,45]},
  fsha:{n:'Shanghai',o:'CCN',sv:3,r:[0,2,4],ind:1,vc:'Shanghai',c:[CN,'Hong Kong S.A.R.','Macau S.A.R'],s:[[119,31],[115,28],[113,24],[118,26],[112,30.5],[109,20]],at:[115.5,28]},
  fsic:{n:'Sichuan-Yunnan',o:'CCN',sv:2,r:[0,1,4],c:[CN],s:[[104,31],[102,25],[107,27],[108,23]],at:[104,28]},
  fxin:{n:'Xinjiang-Tibet',o:'CCN',sv:1,r:[1,0,1],cl:'des',c:[CN],s:[[85,41],[88,32],[97,36],[104,36]],at:[88,38]},
  fmon:{n:'Mongolia',o:'CSU',w:'CSU',sv:1,r:[0,0,1],cl:'des',c:['Mongolia'],s:[[103,46.5]]},
  fnko:{n:'Corea del Nord',o:'CCN',sv:1,r:[0,1,1],cl:'nor',c:['North Korea'],s:[[127,40]]},
  fsko:{n:'Corea del Sud',o:'CUS',w:'CUS',sv:1,r:[0,1,1],vc:'Seoul',c:['South Korea'],s:[[128,36]]},
  fgia:{n:'Giappone',o:'CUS',w:'CUS',sv:4,r:[0,4,3],ind:1,vc:'Tokyo',lm:'gia',c:['Japan'],s:[[138,36.5]]},
  ftai:{n:'Taiwan',o:'CUS',w:'CUS',sv:1,r:[0,1,1],cl:'tro',c:['Taiwan'],s:[[121,23.7]]},
  ffil:{n:'Filippine',o:'CUS',w:'CUS',sv:1,r:[0,1,1],vc:'Manila',cl:'tro',c:['Philippines'],s:[[122,13]],at:[121.3,15.6]},
  fvnn:{n:'Vietnam del Nord',o:'CCN',sv:1,r:[0,1,1],vc:'Hanoi',cl:'tro',c:['Vietnam'],s:[[105.5,21],[105.5,18.5]],at:[105,21]},
  fsia:{n:'Thailandia-Indocina',o:'CUS',w:'CUS',sv:1,r:[0,0,3],vc:'Saigon',cl:'tro',c:['Vietnam','Laos','Cambodia','Thailand'],s:[[107.5,14],[106.5,10.5]],at:[102.5,15.5]},
  fbir:{n:'Birmania',o:'NEU',sv:1,r:[1,0,1],g:{inf:4},cl:'tro',c:['Myanmar'],s:[[96,21]]},
  find:{n:'India',o:'NEU',sv:3,r:[0,2,4],tr:'mat',g:{inf:9,art:2,ftr:1},cl:'tro',c:['India','Siachen Glacier'],s:[[78,22.5]],at:[78,22.5]},
  fpak:{n:'Pakistan',o:'CUK',w:'CUK',sv:1,r:[0,0,2],cl:'des',c:['Pakistan'],s:[[69,30]]},
  fira:{n:'Iran',o:'CUS',w:'CUS',sv:2,r:[4,0,0],cl:'des',c:['Iran'],s:[[54,32]]},
  fmeo:{n:'Medio Oriente',o:'NEU',sv:2,r:[4,0,0],tr:'oil',g:{inf:6,art:1},cl:'des',c:['Iraq','Syria','Jordan','Israel','Gaza Strip','West Bank','Lebanon','Kuwait'],s:[[41,33.5]],at:[41.5,33.5]},
  fara:{n:'Arabia',o:'NEU',sv:1,r:[4,0,0],tr:'oil',g:{inf:4},cl:'des',c:['Saudi Arabia','United Arab Emirates','Qatar','Bahrain'],s:[[45,24]]},
  fegi:{n:'Egitto',o:'NEU',sv:2,r:[0,0,2],g:{inf:6,art:1},cl:'des',c:['Egypt'],s:[[30,26.5]]},
  flib:{n:'Libia',o:'CUK',w:'CUK',sv:1,r:[2,0,0],cl:'des',c:['Libya'],s:[[17,27]]},
  fmag:{n:'Maghreb',o:'CFR',w:'CFR',sv:1,r:[1,1,1],cl:'des',c:['Algeria','Morocco','Tunisia'],s:[[2,31]],at:[1,31.5]},
};
export const S={xart:['Mare Glaciale Artico',[[0,88],[-150,80],[90,86]]],xbar:['Mare di Barents',[[42,73]]],xkar:['Mare di Kara-Laptev',[[75,74],[120,76.5],[155,73.5]]],xbea:['Mare di Beaufort',[[-140,72],[-100,74.5]]],xnrv:['Mare di Norvegia',[[3,68]]],xnrd:['Mare del Nord',[[3.5,56]]],xbal:['Mar Baltico',[[19.5,57.5]]],
  xlab:['Mar del Labrador',[[-54,57],[-63,68]]],xhud:['Baia di Hudson',[[-85,60]]],xnat:['Atlantico del Nord',[[-28,55],[-11.5,52]]],xsar:['Mare dei Sargassi',[[-66,34]]],xatl:['Atlantico centrale',[[-38,32]]],xibe:['Atlantico iberico',[[-15,40]]],xequ:['Atlantico tropicale',[[-38,13]]],xcar:['Mar dei Caraibi',[[-74,15],[-60,14]]],xgol:['Golfo del Messico',[[-90,25.3]]],
  xmoc:['Mediterraneo occidentale',[[6,39]]],xmor:['Mediterraneo orientale',[[22,34.5]]],xner:['Mar Nero',[[34,43]]],xros:['Mar Rosso',[[38,20]]],xara:['Mare Arabico',[[62,16],[52,26.5]]],xben:['Golfo del Bengala',[[88,13]]],
  xcin:['Mar Cinese Meridionale',[[114,14],[103,8.5]]],xcio:['Mar Cinese Orientale',[[125,30],[123,36]]],xgia:['Mare del Giappone',[[134.5,40]]],xfil:['Mare delle Filippine',[[134,18]]],xoch:['Mare di Ochotsk',[[149,55]]],xpnw:['Pacifico nord-occidentale',[[155,40]]],xber:['Mare di Bering',[[-176,57]]],xgal:['Golfo d’Alaska',[[-146,53]]],xcal:['Mare della California',[[-128,35]]],xhaw:['Mare delle Hawaii',[[-160,24]]],xmex:['Pacifico messicano',[[-112,14]]]};
export const STRAITS=[['xros','xmor',['fegi'],'Canale di Suez'],['xbal','xnrd',['fnor'],'Stretti danesi'],['xibe','xmoc',['fspa'],'Gibilterra'],['xmor','xner',['ftur'],'Stretti turchi']];
export const DAMS=[[[-5.6,36.3],[-5.6,35.3]],[[8,57.2],[13,57.5]],[[10,55.5],[13.2,55.5]],[[25.6,40.7],[26.6,39.6]],[[28.6,41.4],[29.5,41]],[[43,13],[43.6,11]]];
export const CONVOYS=[['xsar','fwas',0,2,2],['xgol','fsou',3,0,1],['xcal','fcal',2,1,1],['xlab','fcan',0,1,2],['xnat','fgbr',1,2,2],['xnat','ffra',1,1,2],['xnrd','fbdr',0,2,1],['xmoc','fita',1,1,1],['xcio','fgia',2,2,2],['xpnw','fgia',0,1,1],['xbar','flen',0,2,1],['xbal','fpol',0,2,1],['xcio','fsha',0,1,3],['xgia','fvla',1,1,1],['xner','fucr',1,1,1],['xcar','fcub',1,0,1],['xara','fira',3,0,0]];
export const RELIEF=[['m',-124,54,-106,38,15,1.5],['m',-151,63,-138,61,6,1],['m',-81,36,-76,40,4,.5],['m',7,61,16,67.5,5,.8],['m',6.5,45,14,47,4,.5],['m',41,43.4,47,41.8,3,.4],['m',59,53,61,66,8,.7],['m',73,37,97,29,14,1.2],['m',70,41,94,48,8,1.3],['m',98,51,115,55,8,1.6],['m',130,64,148,62,7,1.8],['m',157,57,161,54,3,.4],['m',-6,32,6,35,4,.5],['m',45,37,52,31,5,.6],['m',36,38,42,39,3,.4],['m',99,30,103,26,4,.8],['f',-124,57,-76,51,20,2.5],['f',30,61,56,60,9,1.8],['f',66,60,124,61,24,3],['f',14,60,27,63,6,1],['f',130,54,138,50,5,1],['f',101,17,106,14,4,.8],['d',-6,28,28,26,14,2.5],['d',42,22,50,21,5,1.6],['d',58,41,64,43,4,1],['d',84,39,107,43,8,1]];
export const GRID=[[75,60,45,30,15],Array.from({length:12},(_,k)=>k*30-162)];
