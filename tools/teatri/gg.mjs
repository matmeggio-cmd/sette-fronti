// Grande Guerra, agosto 1914. Proiezione conica conforme; i confini del 1914 nascono raggruppando le province odierne.
export const id='gg',W=1800,H=1340,PREC=.03;
const rad=Math.PI/180,a=43*rad,b=60*rad,n=Math.log(Math.cos(a)/Math.cos(b))/Math.log(Math.tan(Math.PI/4+b/2)/Math.tan(Math.PI/4+a/2)),F=Math.cos(a)*Math.tan(Math.PI/4+a/2)**n/n,rho=l=>F/Math.tan(Math.PI/4+l*rad/2)**n,L0=19,K=2230,Y0=rho(64.3);
export const proj=(o,l)=>{const r=rho(l),t=n*(o-L0)*rad;return[K*r*Math.sin(t)+900,K*(r*Math.cos(t)-Y0)]};
export const DEAD=['Iran','Saudi Arabia','Kazakhstan','Iceland','Faroe Islands','Kuwait','Turkmenistan','Morocco','Andorra','Uzbekistan'];
const AT='Austria',DE='Germany',PL='Poland',CZ='Czech Republic',SK='Slovakia',HU='Hungary',RO='Romania',UA='Ukraine',IT='Italy',FR='France',RU='Russia',TR='Turkey',BY='Belarus',LT='Lithuania',LV='Latvia',GB='United Kingdom',YU='Republic of Serbia',HR='Croatia',SI='Slovenia',BA='Bosnia and Herzegovina',GR='Greece';
export const T={
  gber:{n:'Berlino',o:'WGE',sv:5,r:[1,4,4],ind:1,cap:1,vc:'Berlino',c:[DE,PL],s:[[13,52.5],[12.5,54],[11.6,52],[13.3,51.2],[11,51],[15,53.2]],at:[12.9,52.5]},
  gamb:{n:'Amburgo',o:'WGE',sv:2,r:[1,1,2],ind:1,c:[DE],s:[[9.5,53],[10,54.2]],at:[9.3,52.8]},
  gren:{n:'Renania',o:'WGE',sv:4,r:[0,5,2],ind:1,vc:'Colonia',c:[DE],s:[[7.3,51.5],[7.3,50],[9,50.6]],at:[7.7,50.9]},
  gbay:{n:'Baviera',o:'WGE',sv:2,r:[0,1,3],c:[DE],s:[[11.5,48.9],[9.2,48.6]],at:[11.2,48.8]},
  gals:{n:'Alsazia-Lorena',o:'WGE',w:'WFR',sv:2,r:[0,3,1],c:[FR],s:[[7.5,48.4],[6.75,49.05]],at:[7,48.75]},
  gpru:{n:'Prussia orientale',o:'WGE',sv:2,r:[0,0,3],vc:'Königsberg',c:[PL,RU],s:[[20.6,53.8],[18,54.1]],pv:{[RU]:['Kaliningrad']},at:[20.6,54]},
  gsle:{n:'Slesia-Posnania',o:'WGE',sv:2,r:[0,3,2],ind:1,c:[PL],s:[[17,52.2],[16.8,51.1],[17.9,50.6]],at:[16.9,51.7]},
  gvie:{n:'Vienna',o:'WAU',sv:4,r:[0,3,3],ind:1,cap:1,vc:'Vienna',c:[AT],s:[[15.8,48],[14,48],[15,47.1]],at:[15.4,47.8]},
  gboe:{n:'Boemia',o:'WAU',sv:3,r:[0,4,2],ind:1,vc:'Praga',c:[CZ],s:[[15,50]]},
  gbud:{n:'Ungheria',o:'WAU',sv:3,r:[0,1,4],ind:1,vc:'Budapest',c:[HU,SK],s:[[19.5,47.5]]},
  ggal:{n:'Galizia',o:'WAU',sv:2,r:[2,0,2],vc:'Leopoli',c:[PL,UA],s:[[21.5,49.9],[24.2,49.4],[25.3,48.6],[19.7,50]],at:[23.6,49.5]},
  gtir:{n:'Tirolo-Trentino',o:'WAU',sv:1,r:[0,1,1],c:[AT,IT],s:[[11.3,46.8],[13,47.2],[11.2,46.4]],at:[11.5,46.9]},
  gist:{n:'Croazia-Bosnia',o:'WAU',sv:2,r:[0,1,2],vc:'Sarajevo',c:[HR,SI,BA],s:[[17,44.8]],pv:{[IT]:['Trieste','Gorizia']},at:[17.2,44.7]},
  gtra:{n:'Transilvania',o:'WAU',w:'WAU',sv:1,r:[1,1,1],c:[RO],s:[[23.8,46.5],[21.8,45.9],[22.6,47.4]],at:[23.6,46.5]},
  gcos:{n:'Costantinopoli',o:'WOT',sv:4,r:[0,2,3],ind:1,cap:1,vc:'Costantinopoli',c:[TR],s:[[27.3,41.2],[28.9,41],[29.8,40.2],[27.9,39.6]],at:[29.8,40.15]},
  gana:{n:'Anatolia',o:'WOT',sv:2,r:[0,1,3],c:[TR],s:[[32.8,39.5],[28.6,38],[35.3,41],[34.5,37.3]],at:[32.8,39]},
  garm:{n:'Armenia ottomana',o:'WOT',sv:1,r:[0,1,1],c:[TR],s:[[41,39.8],[39,37.9],[42.8,38]],at:[40.8,39.2]},
  gsir:{n:'Siria-Palestina',o:'WOT',sv:2,r:[0,0,2],vc:'Gerusalemme',cl:'des',c:['Syria','Lebanon','Israel','West Bank','Gaza Strip','Jordan'],s:[[37,34]],at:[37.6,34.4]},
  gmes:{n:'Mesopotamia',o:'WOT',sv:1,r:[3,0,0],cl:'des',c:['Iraq'],s:[[43.5,33.2]],at:[42.5,33.6]},
  gpar:{n:'Parigi',o:'WFR',sv:5,r:[0,4,4],ind:1,cap:1,vc:'Parigi',c:[FR],s:[[2.4,48.7],[1.5,48.1],[2.6,47.2],[1,49.3]],at:[2.1,48.3]},
  gpic:{n:'Piccardia',o:'WFR',sv:2,r:[0,3,1],c:[FR],s:[[2.4,50],[3.2,50.4],[3.6,49.6]],at:[2.7,49.95]},
  gver:{n:'Verdun-Champagne',o:'WFR',sv:2,r:[0,2,1],vc:'Verdun',c:[FR],s:[[5.2,49],[4.2,48.4],[5.8,48.2],[4.7,49.7],[6.1,47.3]],at:[5.1,48.4]},
  gbre:{n:'Bretagna-Guascogna',o:'WFR',sv:1,r:[0,0,3],c:[FR],s:[[-2.5,48],[-.8,46.5],[-.4,44.5],[1,43.6]],at:[0,45.6]},
  glio:{n:'Lione-Provenza',o:'WFR',sv:2,r:[0,1,2],ind:1,c:[FR],s:[[4.6,45.6],[6.4,45.9],[5.5,43.8],[3.2,44.6],[4.7,46.7]],at:[4.4,45.3]},
  galg:{n:'Algeria-Tunisia',o:'WFR',sv:1,r:[0,1,1],cl:'des',c:['Algeria','Tunisia'],s:[[4,35]],at:[4,35.6]},
  gbel:{n:'Belgio',o:'NEU',w:'WFR',sv:2,r:[0,3,1],g:{inf:4,art:1},vc:'Bruxelles',c:['Belgium','Luxembourg'],s:[[4.6,50.6]]},
  glon:{n:'Londra',o:'WUK',sv:5,r:[0,4,4],ind:1,cap:1,vc:'Londra',lm:'gbr',c:[GB],s:[[-.3,51.7],[-3,51],[-1.3,52.6],[-3.8,52.2],[1,52.5]],at:[-1.2,51.9]},
  gsco:{n:'Scozia-Inghilterra del Nord',o:'WUK',sv:2,r:[1,3,1],ind:1,c:[GB,'Isle of Man'],s:[[-2,54.3],[-3.8,56.5],[-1.2,53.8]],at:[-3.7,56.3]},
  girl:{n:'Irlanda',o:'WUK',sv:1,r:[0,0,2],c:['Ireland',GB],s:[[-6.7,54.6]],at:[-7.9,53.3]},
  gegi:{n:'Egitto',o:'WUK',sv:2,r:[0,0,2],vc:'Il Cairo',cl:'des',c:['Egypt','Cyprus','Northern Cyprus','Akrotiri Sovereign Base Area','Dhekelia Sovereign Base Area'],s:[[30,28]],at:[30.6,30.75]},
  gpie:{n:'Pietrogrado',o:'WRU',sv:4,r:[0,3,3],ind:1,cap:1,vc:'Pietrogrado',cl:'nor',c:[RU,'Estonia'],s:[[31.5,59.6],[33,63],[29,57.5]],at:[31.3,59]},
  gmos:{n:'Mosca',o:'WRU',sv:3,r:[1,3,3],ind:1,vc:'Mosca',lm:'mos',cl:'nor',c:[RU],s:[[37.6,55.7],[41,57],[32.5,55],[36,53],[44,56]],at:[37.8,55.3]},
  gvar:{n:'Varsavia',o:'WRU',sv:3,r:[0,2,3],vc:'Varsavia',c:[PL],s:[[21,52.2],[22.7,51.3],[20.6,51],[22.8,53.3]],at:[21,52]},
  gbal:{n:'Riga-Vilna',o:'WRU',sv:2,r:[0,1,2],vc:'Riga',cl:'nor',c:[LV,LT],s:[[24.5,56.2]]},
  gbie:{n:'Bielorussia',o:'WRU',sv:1,r:[0,1,2],cl:'nor',c:[BY],s:[[28,53.5]]},
  gkie:{n:'Kiev',o:'WRU',sv:3,r:[0,2,4],vc:'Kiev',c:[UA],s:[[30.5,50.3],[27.5,49.8],[34,50],[25.5,51],[32,49]],at:[30.3,49.9]},
  gode:{n:'Odessa-Crimea',o:'WRU',sv:2,r:[0,2,2],ind:1,c:[UA,'Moldova'],s:[[31,47],[35,46.8],[38,48.3],[34.3,45.3]],pv:{[RU]:['Crimea','Sevastopol']},at:[33.4,47.3]},
  gdon:{n:'Don-Kuban',o:'WRU',sv:1,r:[1,1,3],c:[RU],s:[[41,47.5],[39.5,45.3],[44,50],[40,51]],at:[41.3,48.6]},
  gcau:{n:'Caucaso',o:'WRU',sv:2,r:[5,0,1],c:['Georgia','Armenia','Azerbaijan',RU],s:[[44.5,43.2],[46,42.5]],at:[44.3,42]},
  gfin:{n:'Finlandia',o:'WRU',sv:1,r:[0,2,1],cl:'nor',c:['Finland','Aland'],s:[[26,62]]},
  gser:{n:'Serbia',o:'WRU',w:'WRU',sv:2,r:[0,1,2],vc:'Belgrado',c:[YU,'Kosovo','Macedonia','Montenegro'],s:[[21,44]],at:[20.9,43.8]},
  grom:{n:'Roma',o:'WIT',sv:3,r:[0,1,3],ind:1,cap:1,vc:'Roma',lm:'ita',c:[IT],s:[[12.6,42],[11.3,43.4],[13.6,42.6]],at:[12.4,42.6]},
  gmil:{n:'Milano-Torino',o:'WIT',sv:3,r:[0,3,3],ind:1,vc:'Milano',c:[IT],s:[[9.2,45.4],[7.8,44.9],[10.3,44.5]],at:[8.7,45]},
  gven:{n:'Veneto',o:'WIT',sv:2,r:[0,1,2],vc:'Venezia',c:[IT,'San Marino'],s:[[12.2,45.6],[12,44.4],[13.2,46]],at:[12,45.4]},
  gnap:{n:'Napoli-Sicilia',o:'WIT',sv:1,r:[0,0,2],c:[IT],s:[[14.8,40.9],[16.5,41],[16.3,39],[14.2,37.5]],at:[15.4,40.8]},
  gsar:{n:'Sardegna',o:'WIT',sv:1,r:[0,1,1],c:[IT],s:[[9,40]],at:[9,40.1]},
  glib:{n:'Libia',o:'WIT',sv:1,r:[0,0,1],cl:'des',c:['Libya'],s:[[17,30]],at:[16,30.6]},
  gola:{n:'Olanda',o:'NEU',sv:1,r:[0,0,2],tr:'mat',g:{inf:5,art:1},c:['Netherlands'],s:[[5.5,52.3]]},
  gdan:{n:'Danimarca',o:'NEU',sv:1,r:[0,0,2],g:{inf:4},c:['Denmark'],s:[[9.5,56]],at:[9.2,56]},
  gsve:{n:'Svezia-Norvegia',o:'NEU',sv:2,r:[0,2,0],tr:'iron',g:{inf:8,art:2},cl:'nor',c:['Sweden','Norway'],s:[[15,61]],at:[14.6,60]},
  gsvi:{n:'Svizzera',o:'NEU',sv:1,r:[0,0,0],g:{inf:9,art:3},c:['Switzerland','Liechtenstein'],s:[[8,46.8]]},
  gspa:{n:'Spagna-Portogallo',o:'NEU',sv:2,r:[0,2,1],tr:'iron',g:{inf:8,art:2},c:['Spain','Portugal'],s:[[-4,40]],at:[-3.6,40.5]},
  grou:{n:'Romania',o:'NEU',sv:2,r:[4,0,2],tr:'oil',g:{inf:6,art:1},vc:'Bucarest',c:[RO],s:[[26,44.6],[27.3,46.5],[24,44.4]],at:[26,44.6]},
  gbul:{n:'Bulgaria',o:'NEU',sv:2,r:[0,1,2],g:{inf:6,art:1},vc:'Sofia',c:['Bulgaria'],s:[[25,42.7]]},
  ggre:{n:'Grecia-Albania',o:'NEU',sv:2,r:[0,0,2],g:{inf:6,art:1},vc:'Atene',c:[GR,'Albania'],s:[[22,39.5]],at:[21.9,39.4]},
};
export const S={qnrd:['Mare del Nord',[[3,56]]],qman:['Canale della Manica',[[-1.2,50.2]]],qnrv:['Mare di Norvegia',[[2,62.3]]],qatl:['Atlantico del Nord',[[-12,54]]],qbis:['Golfo di Biscaglia',[[-5,46]]],qibe:['Atlantico iberico',[[-11,40]]],qbal:['Mar Baltico',[[18.5,56.6]]],qbot:['Golfo di Finlandia',[[20,60.6],[25,59.9]]],
  qmoc:['Mediterraneo occidentale',[[4,39.5]]],qtir:['Mar Tirreno',[[12,39.8]]],qadr:['Mare Adriatico',[[16,42.8]]],qion:['Mar Ionio',[[18.3,36.2]]],qege:['Mare Egeo',[[25,38.6]]],qmor:['Mediterraneo orientale',[[30,33.8]]],qner:['Mar Nero',[[34,43.3]]]};
export const STRAITS=[['qege','qner',['gcos'],'Dardanelli'],['qbal','qnrd',['gdan'],'Stretti danesi'],['qibe','qmoc',['gegi'],'Gibilterra']];
export const DAMS=[[[-5.6,36.3],[-5.6,35.3]],[[8,57.2],[12.5,57.3]],[[9.5,56.6],[13,55.4]],[[25.8,40.5],[26.6,39.6]],[[28.6,41.4],[29.5,41]],[[12.4,55.7],[13.2,55.5]]];
export const CONVOYS=[['qman','glon',0,2,2],['qatl','gsco',1,2,1],['qbis','gbre',1,1,2],['qmoc','glio',0,1,1],['qtir','gnap',0,1,1],['qmor','gegi',0,1,2],['qbal','gpru',0,1,1],['qnrd','gamb',1,2,1],['qner','gode',1,1,1],['qbot','gpie',0,1,1],['qbal','gsve',0,3,0],['qadr','gist',0,1,1],['qege','gcos',1,0,2]];
export const RELIEF=[['m',6.6,44.6,14,47.2,13,.4],['m',11,44.2,16,39.6,8,.3],['m',19.5,49.1,25,47.6,8,.3],['m',25.3,46.3,22.8,45.2,6,.25],['m',15.8,44.8,20,42.2,8,.35],['m',21,40.4,22.2,38.4,5,.3],['m',41,43.4,47.3,41.6,9,.3],['m',-.8,42.8,2.6,42.4,5,.2],['m',-5,40.4,-3.4,37.2,6,.5],['m',7.5,61.5,11.5,63.4,7,.6],['m',30.5,37.1,36,37.9,7,.4],['m',39,39.8,43.6,38.4,7,.5],['m',-4.8,57.2,-3.4,56.7,4,.3],['m',0,35.6,8.4,35.7,7,.3],['m',22.8,42.7,25.5,42.7,4,.15],['f',24,60.8,29.4,63.4,12,.8],['f',30.5,58,42,58.4,14,1],['f',26,53.2,30.6,52.2,10,.6],['f',13,62,16.5,59.5,8,.8],['f',8.1,48.4,10.4,50.4,6,.4],['f',20.8,53.9,23.2,53.4,4,.3],['f',4.9,49.9,5.8,49.6,3,.15],['d',2,32.6,9,32.2,6,.7],['d',14,29.3,22,28.8,8,.8],['d',28,28.6,31.5,28.2,4,.4],['d',38.6,32.6,42.4,31.8,6,.5]];
export const GRID=[[30,40,50,60],[-20,-10,0,10,20,30,40,50]];
