// Indocina, 1965. Province odierne raggruppate per il seme più vicino (lon, lat).
export const id='vn',W=1260,H=1500,PREC=.01;
const K=88,X0=99.2,Y1=23.7;const m=l=>Math.log(Math.tan(Math.PI/4+l*Math.PI/360))*180/Math.PI;
export const proj=(o,l)=>[(o-X0)*K,(m(Y1)-m(l))*K];
export const DEAD=['China','Myanmar','Malaysia'];
export const T={
  vhan:{n:'Hanoi',o:'VNN',sv:4,r:[1,2,4],ind:1,cap:1,vc:'Hanoi',cl:'tro',c:['Vietnam'],s:[[105.8,20.9],[106.1,20.2]],at:[105.75,20.85]},
  vhai:{n:'Haiphong',o:'VNN',sv:2,r:[2,1,1],ind:1,vc:'Haiphong',cl:'tro',c:['Vietnam'],s:[[107.2,21.1],[106.8,20.8]],at:[107.1,21.25]},
  vdbp:{n:'Dien Bien Phu',o:'VNN',sv:1,r:[0,0,1],cl:'tro',c:['Vietnam'],s:[[103.2,21.8],[104.1,21.3]],at:[103.7,21.35]},
  vbac:{n:'Viet Bac',o:'VNN',sv:1,r:[0,2,1],cl:'tro',c:['Vietnam'],s:[[105.2,22.4],[106.4,22.2]],at:[105.3,22.3]},
  vthh:{n:'Thanh Hoa-Vinh',o:'VNN',sv:2,r:[0,1,2],vc:'Vinh',cl:'tro',c:['Vietnam'],s:[[105.3,19.6],[105.2,18.9]],at:[105.1,19.25]},
  vdhg:{n:'Dong Hoi',o:'VNN',sv:1,r:[0,0,1],cl:'tro',c:['Vietnam'],s:[[106.2,17.7]]},
  vhue:{n:'Hue',o:'VNS',sv:2,r:[0,0,2],vc:'Hue',cl:'tro',c:['Vietnam'],s:[[107.1,16.7],[107.6,16.3]],at:[107.25,16.45]},
  vdan:{n:'Da Nang',o:'VNA',w:'VNS',sv:3,r:[1,0,2],ind:1,cap:1,vc:'Da Nang',cl:'tro',c:['Vietnam'],s:[[108.1,15.7],[108.7,15.1]],at:[108.2,15.4]},
  vkon:{n:'Altipiani centrali',o:'VNS',sv:2,r:[0,1,1],vc:'Pleiku',cl:'tro',c:['Vietnam'],s:[[107.9,14.4]],at:[108.1,14.05]},
  vqui:{n:'Qui Nhon',o:'VNK',w:'VNS',sv:2,r:[1,0,1],ind:1,cap:1,cl:'tro',c:['Vietnam'],s:[[109.1,13.8]],at:[109,13.75]},
  vbmt:{n:'Ban Me Thuot',o:'VNS',sv:1,r:[0,0,2],cl:'tro',c:['Vietnam'],s:[[108.1,12.4],[108,11.9]],at:[108.15,12.4]},
  vcam:{n:'Cam Ranh',o:'VNA',w:'VNS',sv:2,r:[2,0,1],ind:1,cl:'tro',c:['Vietnam'],s:[[109.1,12.2],[108.6,11.4]],at:[108.75,11.6]},
  vtay:{n:'Triangolo di Ferro',o:'VNC',w:'VNS',sv:1,r:[0,1,2],cap:1,mob:1,cl:'tro',c:['Vietnam'],s:[[106.7,11.7],[106.2,11.4],[106.65,11.2]],at:[106.75,11.75]},
  vsai:{n:'Saigon',o:'VNS',sv:4,r:[1,2,4],ind:1,cap:1,vc:'Saigon',cl:'tro',c:['Vietnam'],s:[[106.8,10.7],[107.2,10.7],[106.6,10.9]],at:[107.1,10.85]},
  vmek:{n:'Delta del Mekong',o:'VNS',sv:2,r:[0,0,5],vc:'Can Tho',mob:1,cl:'tro',c:['Vietnam'],s:[[105.5,10],[106.2,10.1],[105.2,9.3]],at:[105.6,9.85]},
  llpr:{n:'Luang Prabang',o:'NEU',w:'NEU',sv:1,r:[0,0,1],g:{inf:3},cl:'tro',c:['Laos'],s:[[101.8,20.6],[102.4,20.1],[101.4,19]],at:[102,20.4]},
  lgia:{n:'Piana delle Giare',o:'VNN',w:'NEU',sv:1,r:[0,0,1],cl:'tro',c:['Laos'],s:[[103.8,20]],at:[103.6,19.7]},
  lvie:{n:'Vientiane',o:'NEU',w:'NEU',sv:1,r:[0,0,1],tr:'mat',g:{inf:4,art:1},vc:'Vientiane',cl:'tro',c:['Laos'],s:[[102.6,18.4],[104,18.4]],at:[102.9,18.55]},
  lpan:{n:'Tchepone',o:'VNN',w:'NEU',sv:1,r:[0,0,0],cl:'tro',c:['Laos'],s:[[105.4,17],[105.7,16.5]],at:[105.6,16.75]},
  lbol:{n:'Altopiano dei Bolovens',o:'VNN',w:'NEU',sv:1,r:[0,0,1],cl:'tro',c:['Laos'],s:[[106.4,15.2]],at:[106.4,15.15]},
  cstu:{n:'Ratanakiri',o:'VNC',w:'NEU',sv:1,r:[0,0,0],mob:1,cl:'tro',c:['Cambodia'],s:[[106.6,13.6],[106.9,12.9]],at:[106.7,13.4]},
  ccon:{n:'Santuari cambogiani',o:'VNC',w:'NEU',sv:1,r:[0,0,1],mob:1,cl:'tro',c:['Cambodia'],s:[[106,12.3],[105.7,11.6]],at:[105.8,12.2]},
  cphn:{n:'Phnom Penh',o:'NEU',w:'NEU',sv:2,r:[0,0,3],tr:'mat',g:{inf:5,art:1},vc:'Phnom Penh',cl:'tro',c:['Cambodia'],s:[[104.9,11.5],[104.3,11.2],[104.9,12.5]],at:[104.75,11.75]},
  cbat:{n:'Battambang',o:'NEU',w:'NEU',sv:1,r:[0,0,2],g:{inf:3},cl:'tro',c:['Cambodia'],s:[[103.2,13],[104.3,13.8]],at:[103.8,13.35]},
  tudo:{n:'Udon',o:'VNA',w:'VNA',sv:1,r:[0,0,1],cl:'tro',c:['Thailand'],s:[[103,17.3],[104.2,16.6]],at:[103.4,17.15]},
  tkor:{n:'Korat',o:'VNA',w:'VNA',sv:1,r:[0,0,2],cl:'tro',c:['Thailand'],s:[[102.4,15.1],[104.4,15.2],[101.7,16.3]],at:[102.9,15.2]},
  tban:{n:'Bangkok',o:'VNA',w:'VNA',sv:2,r:[1,1,2],cl:'tro',c:['Thailand'],s:[[100.6,14],[101.6,13.2],[100.3,15.5]],at:[100.95,14.3]},
  tchm:{n:'Thailandia del Nord',o:'VNA',w:'VNA',sv:1,r:[0,1,1],cl:'tro',c:['Thailand'],s:[[99.8,18.4],[100.3,17.1],[99.4,16.7]],at:[100.15,17.9]},
  tsud:{n:'Istmo di Kra',o:'VNA',w:'VNA',sv:1,r:[0,1,1],cl:'tro',c:['Thailand'],s:[[99.4,10],[99.5,12.3],[99.8,8]],at:[99.65,9.1]},
};
export const S={
  sgto:['Golfo del Tonchino',[[107.6,19.9]]],syan:['Mare di Yankee Station',[[107.9,18],[108.6,17.8]]],sdan:['Mare di Da Nang',[[109.3,16.2]]],spar:['Mare delle Paracel',[[111.6,17.2]]],
  scam:['Mare di Cam Ranh',[[110.3,13]]],scin:['Mar Cinese Meridionale',[[112.2,14.2],[112.4,11]]],smek:['Bocche del Mekong',[[107.8,9.4]]],sgsi:['Golfo del Siam',[[102.3,10.6]]]};
export const CONVOYS=[['sgto','vhai',2,2,2],['sdan','vdan',1,1,1],['scam','vcam',2,1,1],['smek','vsai',0,1,2],['sgsi','tban',0,1,1]],STRAITS=[];
export const RELIEF=[['m',103,22.3,104.3,21.6,8,.25],['m',101.6,20.9,103.9,18.9,12,.35],['m',105,18.5,107.4,15.6,12,.2],['m',107.7,15.3,108.4,13.3,8,.25],['m',108.4,12.3,108.3,11.6,4,.2],['m',98.9,19,99.3,15.2,9,.25],['f',101.5,21.4,102.7,18.6,10,.5],['f',106,15.6,106.7,13,14,.45],['f',105.2,14.1,106.3,11.9,12,.4],['f',107.3,14.6,108.4,11.8,10,.3],['f',104.3,20.4,105.4,18.8,8,.25],['f',103.2,12.4,103.7,11.4,6,.25],['f',105.2,22.6,106.4,22.1,7,.25],['r',104.7,10.2,106.4,9.6,9,.25],['r',105.8,20.6,106.3,20.3,5,.15],['r',100.2,15.2,100.6,14.2,6,.25],['r',103.6,13.1,104.2,12.8,4,.2]];
export const GRID=[[8,12,16,20,24],[100,104,108,112]];
export const LINE=[[105.7,18.2],[105.9,17.3],[106.1,16.5],[106.9,15.9],[106.9,15],[107.2,14.3],[107.1,13.3],[106.9,12.4],[106.2,11.8]]; // Sentiero di Ho Chi Minh
