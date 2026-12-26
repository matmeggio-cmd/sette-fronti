// Corea, giugno 1950.
export const id='kr',W=1300,H=1400,PREC=.01;
const K=118,X0=121.6,Y1=43.6,c=Math.cos(38*Math.PI/180);
export const proj=(o,l)=>[(o-X0)*K*c,(Y1-l)*K];
export const DEAD=['China','Russia','Japan'];
export const T={
  knpy:{n:'Pyongyang',o:'KRN',sv:4,r:[1,3,4],ind:1,cap:1,vc:'Pyongyang',cl:'nor',c:['North Korea'],s:[[126,39.2]],at:[126.3,39.2]},
  ksin:{n:'Sinuiju',o:'KRN',sv:2,r:[1,1,1],vc:'Sinuiju',cl:'nor',c:['North Korea'],s:[[125.2,40.1]],at:[125.35,40.15]},
  kkan:{n:'Kanggye',o:'KRN',sv:1,r:[0,1,1],cl:'nor',c:['North Korea'],s:[[126.4,40.9]]},
  khye:{n:'Hyesan',o:'KRN',sv:1,r:[0,1,0],cl:'nor',c:['North Korea'],s:[[127.9,41.3]]},
  kchj:{n:'Chongjin',o:'KRN',sv:2,r:[1,2,1],ind:1,vc:'Chongjin',cl:'nor',c:['North Korea'],s:[[129.7,41.9]],at:[129.5,41.8]},
  kham:{n:'Hungnam',o:'KRN',sv:2,r:[0,2,1],vc:'Hungnam',cl:'nor',c:['North Korea'],s:[[127.6,40.1]],at:[127.4,40.15]},
  kwon:{n:'Wonsan',o:'KRN',sv:1,r:[1,0,1],cl:'nor',c:['North Korea'],s:[[127.3,38.8]],at:[127.3,38.85]},
  khae:{n:'Haeju',o:'KRN',sv:1,r:[0,1,2],cl:'nor',c:['North Korea'],s:[[125.8,38.2],[126.4,38.6]],at:[125.8,38.3]},
  kseo:{n:'Seoul',o:'KRS',sv:4,r:[1,1,4],ind:1,vc:'Seoul',c:['South Korea'],s:[[127,37.5]],at:[127.15,37.45]},
  kchu:{n:'Chuncheon',o:'KRS',sv:1,r:[0,1,1],cl:'nor',c:['South Korea'],s:[[128.2,37.5]],at:[128.35,37.65]},
  ktae:{n:'Taejon',o:'KRS',sv:2,r:[0,1,2],vc:'Taejon',c:['South Korea'],s:[[126.8,36.6],[127.7,36.8],[127.4,36.4]],at:[127.25,36.55]},
  kjeo:{n:'Jeolla',o:'KRS',sv:1,r:[0,0,3],vc:'Gwangju',c:['South Korea'],s:[[127,35.6],[126.9,35]],at:[126.95,35.25]},
  ktgu:{n:'Taegu',o:'KRS',sv:2,r:[0,1,2],vc:'Taegu',c:['South Korea'],s:[[128.7,36.2]],at:[128.7,36.3]},
  kpus:{n:'Busan',o:'KRS',sv:4,r:[2,1,3],ind:1,cap:1,vc:'Busan',c:['South Korea'],s:[[128.6,35.2]],at:[128.4,35.35]},
  kche:{n:'Jeju',o:'KRS',sv:1,r:[0,0,1],c:['South Korea'],s:[[126.6,33.4]],at:[126.55,33.38]},
  kant:{n:'Shenyang',o:'KRC',sv:3,r:[1,3,3],ind:1,cap:1,vc:'Shenyang',mob:1,cl:'nor',c:['China'],s:[[123.5,41.3]],pv:{China:['Liaoning']},at:[123.9,41.2]},
  kjil:{n:'Jilin',o:'KRC',sv:2,r:[1,1,3],mob:1,cl:'nor',c:['China'],s:[[126,43.2]],pv:{China:['Jilin']},at:[126.8,42.75]},
  kkyu:{n:'Kyushu',o:'KRA',sv:4,r:[2,3,3],ind:1,cap:1,c:['Japan'],s:[[130.7,33]],pv:{Japan:['Fukuoka','Saga','Nagasaki','Kumamoto','Ōita','Miyazaki','Kagoshima']},at:[130.75,33.25]},
  kkur:{n:'Kure',o:'KRB',sv:2,r:[1,2,2],ind:1,cap:1,c:['Japan'],s:[[132,34.5]],pv:{Japan:['Yamaguchi','Hiroshima','Shimane','Tottori','Okayama']},at:[131.9,34.5]},
};
export const S={kgia:['Mar Giallo',[[123.6,38.2]]],kinc:['Mare di Inchon',[[125.4,36.9]]],kmcs:['Mar Cinese Orientale',[[124,34]]],kstr:['Stretto di Corea',[[128.4,34.1]]],kjas:['Mare del Giappone',[[131,36.8]]],kjan:['Mare di Hungnam',[[129.6,39.6]]]};
export const CONVOYS=[['kgia','ksin',1,1,1],['kjan','kchj',1,1,1],['kstr','kpus',1,2,2],['kinc','kseo',0,1,1],['kstr','kkyu',2,1,1]],STRAITS=[];
export const RELIEF=[['m',128.9,41.8,127.3,40.6,12,.35],['m',126.8,41.1,126.1,40.3,7,.3],['m',127.6,39.4,128.9,37.2,11,.2],['m',128.6,37,127.7,35.4,8,.2],['m',126.2,42.2,128.2,42.6,7,.3],['m',130.9,32.9,131.2,32.6,3,.15],['m',132.6,34.8,131.9,34.6,3,.12],['f',124.4,41.3,125.2,40.9,6,.25],['f',127.8,41.7,128.4,41.2,6,.25],['f',126.3,40.6,127,40,6,.2],['f',128.3,37.9,128.7,37.3,5,.15],['f',124.4,42.3,125.6,42.9,7,.3],['r',126.5,35.9,126.7,35,5,.15],['r',125.6,38.6,125.9,38.4,3,.12]];
export const GRID=[[34,36,38,40,42],[122,124,126,128,130,132]];
export const LINE=[[124.6,38],[128.6,38]]; // 38° parallelo
