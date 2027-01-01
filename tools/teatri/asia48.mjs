// Cina e Sud-est asiatico, 1948. Proiezione conica conforme; province odierne (Natural Earth), spezzate lungo i fronti dell’autunno 1948.
import fs from 'node:fs';import {gunzipSync} from 'node:zlib';import CL from 'clipper-lib';
export const id='asia48',W=1472,H=1952,FINI=1,MIN=45;
const rad=Math.PI/180,a=12*rad,b=42*rad,n=Math.log(Math.cos(a)/Math.cos(b))/Math.log(Math.tan(Math.PI/4+b/2)/Math.tan(Math.PI/4+a/2)),F=Math.cos(a)*Math.tan(Math.PI/4+a/2)**n/n,rho=l=>F/Math.tan(Math.PI/4+l*rad/2)**n,L0=111,K=2130,Y0=rho(49.6);
const base=(o,l)=>{const r=rho(l),t=n*(o-L0)*rad;return[K*r*Math.sin(t)+730,K*(r*Math.cos(t)-Y0)+110]};
// due lenti leggere: la pianura del Nord e il delta del Fiume Rosso sono piccoli e ci si combatte sempre
const LENTI=[[116.3,37,300,.42],[105.9,20.3,150,.34],[102.6,3.9,120,.25]].map(([o,l,r,k])=>[...base(o,l),r,k]);
export const proj=(o,l)=>{let [x,y]=base(o,l),X=x,Y=y;for(const [cx,cy,r,k] of LENTI){const dx=x-cx,dy=y-cy,q=k*Math.exp(-2*(dx*dx+dy*dy)/r/r);X+=dx*q;Y+=dy*q}return[X,Y]};
const PF=JSON.parse(gunzipSync(fs.readFileSync(new URL('./province-fini.json.gz',import.meta.url))));
const Z=1e5,I=r=>{const o=[];for(let i=0;i<r.length;i+=2)o.push({X:Math.round(r[i]*Z),Y:Math.round(r[i+1]*Z)});return o},O=p=>p.flatMap(q=>[+(q.X/Z).toFixed(3),+(q.Y/Z).toFixed(3)]);
const op=(t,A,B)=>{const c=new CL.Clipper();c.AddPaths(A,CL.PolyType.ptSubject,true);c.AddPaths(B,CL.PolyType.ptClip,true);const s=new CL.Paths();c.Execute(t,s,CL.PolyFillType.pftEvenOdd,CL.PolyFillType.pftNonZero);return s},meno=(A,B)=>op(CL.ClipType.ctDifference,A,B),tra=(A,B)=>op(CL.ClipType.ctIntersection,A,B);
// ogni provincia: parti [nome, poligono in gradi]; quello che resta prende il nome della provincia
const PARTI={
 'Inner Mongol':[['nord',[114,47.3,118.5,47.3,119.8,46.5,127,46.2,127,54,114,54]],['est',[114.6,41,114.1,43,114.9,45,114.6,48,127.5,48,127.5,41]],['alxa',[96,36,106.6,36,106.9,39.6,106.2,43.5,96,43.5]]],
 Jilin:[['changchun',[123.7,44.1,124.2,43.55,125.0,43.25,126.0,43.35,126.65,43.9,126.6,44.6,126.0,45.0,125,45.1,124.1,44.75]]],
 Liaoning:[['ovest',[118,38,121.95,38.5,121.85,41.2,122.3,42,122.6,43,122,44,118,44]]],
 Hebei:[['nordest',[116.7,40.55,118.2,40.35,119.1,40.35,120.3,40.6,120.3,43,115.9,43,116,41.4]],['nordovest',[113,39.3,114.6,39.65,115.4,40.1,115.95,40.6,116.05,43,113,43]],['nord',[114.4,39.9,115.2,38.95,116.2,38.75,117.2,38.5,118.3,38.4,120.5,39,120.5,43,114.4,43]]],
 Shanxi:[['sud',[109.8,36.75,111.6,36.9,112.8,36.85,114.6,37,114.8,34,109.8,34]]],
 Shaanxi:[['nord',[105,35.75,108,35.55,109.4,35.5,111.6,35.7,112,40,105,40]]],
 Gansu:[['ovest',[92,32,101.6,36.8,101.3,43,92,43]]],
 Sichuan:[['ovest',[97,25.5,101.6,25.8,102,28.5,102.3,30.5,102.4,34.6,97,34.6]]],
 Shandong:[['est',[118.25,38.6,118.15,37.2,118.35,36.3,118.5,35.5,118.6,34,123,34,123,38.6]]],
 Jiangsu:[['nord',[116,33.15,118,33.05,119.3,33.25,121.5,33.5,121.5,35.6,116,35.6]],['est',[119.75,33.25,119.85,32.3,119.75,31.8,119.6,31,122.5,30.8,122.5,33.6,120.5,33.6]]],
 Anhui:[['nord',[114.5,33.05,116.5,32.75,118,32.95,118.8,33.2,118.8,35,114.5,35]],['dabie',[115,33.1,116.6,32.75,117.05,31.9,116.7,31.1,116.4,30.45,115,29.9]]],
 Hubei:[['dabie',[114.35,32.3,114.5,31.35,114.95,30.85,115.55,30.45,116,29.95,116.6,30,116.6,32.3]]],
 Henan:[['dabie',[113.9,31,113.9,32.35,114.6,32.65,115.6,32.6,116.5,33,116.5,31]]],
 Guangdong:[['hongkong',[113.35,22.15,113.5,22.6,113.75,22.85,113.7,23.1,114.05,23.05,114.35,23.25,114.6,23.05,114.95,23.05,115,22.75,115.2,22.55,115.1,22,114,21.7]]]};
// i tagli seguono una linea mossa, non dritta
let sm=5;const rn=()=>{sm=(sm*16807)%2147483647;return sm/2147483647-.5},mossa=(r,k=4,f=.3)=>{let L=[];for(let i=0;i<r.length;i+=2)L.push([r[i],r[i+1]]);for(let q=0;q<k;q++)L=L.flatMap((p,i)=>{const b=L[(i+1)%L.length],dx=b[0]-p[0],dy=b[1]-p[1];if(Math.hypot(dx,dy)<.12)return[p];const w=rn()*f;return[p,[(p[0]+b[0])/2-dy*w,(p[1]+b[1])/2+dx*w*.7]]});return L.flat()};
const pezzi=(nome,A)=>{const p=A.filter(q=>Math.abs(CL.Clipper.Area(q))>Z*Z*.0008);if(!p.length)return null;const f=p.filter(q=>CL.Clipper.Orientation(q)),h=p.filter(q=>!CL.Clipper.Orientation(q));return[nome,f.map(q=>[O(q),...h.filter(x=>CL.Clipper.PointInPolygon(x[0],q)).map(O)])]};
export const PV={China:PF.China.flatMap(([nome,P])=>{if(!PARTI[nome])return[[nome,P]];let A=P.flat().map(I);const o=[];for(const [k,q] of PARTI[nome]){const c=[I(mossa(q))];o.push(pezzi(nome+' '+k,tra(A,c)));A=meno(A,c)}o.push(pezzi(nome,A));return o.filter(Boolean)}).concat(PF['Hong Kong S.A.R.'].map(([k,P])=>['HK '+k,P]))};
// fuori dal gioco: la Cina dei deserti e degli altopiani
const VUOTI=/^(Xinjiang|Xizang|Qinghai|Inner Mongol alxa|Gansu ovest|Sichuan ovest)$/;PV.Altopiani=PV.China.filter(p=>VUOTI.test(p[0]));PV.China=PV.China.filter(p=>!VUOTI.test(p[0]));
PV.Borneo=PF.Malaysia.filter(p=>/Sabah|Sarawak|Labuan/.test(p[0]));PV.Malaya=PF.Malaysia.filter(p=>!/Sabah|Sarawak|Labuan/.test(p[0]));
export const DEAD=['Altopiani','Mongolia','Russia','North Korea','South Korea','Japan','India','Bangladesh','Bhutan','Nepal','Indonesia','Philippines'];
const Ci=(...l)=>({c:[],s:[],pv:{China:l}}),Vn=(...l)=>({c:[],s:[],pv:{Vietnam:l}}),HK=PF['Hong Kong S.A.R.'].map(p=>'HK '+p[0]);
const NV=['Hà Giang','Cao Bằng','Lào Cai','Lai Chau','Điện Biên','Son La','Lạng Sơn','Tuyên Quang','Yên Bái','Đông Bắc','Thái Nguyên','Bắc Giang'],NG=['Thanh Hóa','Nghệ An','Ha Tinh'],DE=['Quảng Ninh','Ninh Bình','Nam Định','Thái Bình','Hải Phòng','Hòa Bình','Vĩnh Phúc','Phú Thọ','Ha Noi','Đồng Bằng Sông Hồng','Bắc Ninh','Hải Dương','Hà Nam'],AN=['Quảng Bình','Quảng Trị','Thừa Thiên - Huế','Quàng Nam','Đà Nẵng','Quảng Ngãi','Bình Định','Phú Yên','Kon Tum','Gia Lai','Đắk Lắk','Khánh Hòa','Đắk Nông'];
const SUD=PF.Vietnam.map(p=>p[0]).filter(k=>![...NV,...NG,...DE,...AN].includes(k)),YO=['Bago','Kayin','Kayah','Mon','Tanintharyi'];
export const T={
 ashar:{n:'Harbin',o:'MPL',sv:4,lm:'rus',r:[2,3,4],ind:1,cap:1,vc:'Harbin',cl:'nor',...Ci('Heilongjiang','Inner Mongol nord'),at:[127.3,46.6]},
 asjil:{n:'Jilin',o:'MPL',sv:2,lm:'sta',r:[1,3,3],ind:1,cl:'nor',...Ci('Jilin'),at:[128.2,43.3]},
 aschg:{n:'Changchun',o:'MNA',sv:2,lm:'pag',r:[0,1,1],vc:'Changchun',cl:'nor',...Ci('Jilin changchun'),at:[125.2,44.2]},
 asshe:{n:'Shenyang',o:'MNA',sv:3,lm:'sta',r:[1,3,1],ind:1,vc:'Shenyang',cl:'nor',...Ci('Liaoning'),at:[123.4,41.4]},
 asjin:{n:'Jinzhou',o:'MNA',sv:2,lm:'pag',r:[1,0,0],vc:'Jinzhou',cl:'nor',...Ci('Liaoning ovest'),at:[120.9,41.3]},
 asreh:{n:'Jehol',o:'MPL',sv:1,r:[1,1,3],cl:'nor',...Ci('Inner Mongol est','Hebei nordest'),at:[118.9,43.6]},
 assui:{n:'Suiyuan',o:'MNA',sv:1,r:[0,1,1],...Ci('Inner Mongol','Hebei nordovest'),at:[111.2,41.1]},
 asbei:{n:'Pechino',o:'MNA',sv:4,lm:'pag',r:[1,2,2],ind:1,vc:'Pechino',...Ci('Beijing','Tianjin','Hebei nord'),at:[116.7,39.7]},
 asshi:{n:'Shijiazhuang',o:'MPL',sv:2,lm:'pag',r:[1,2,3],ind:1,vc:'Shijiazhuang',...Ci('Hebei','Shanxi sud'),at:[114.9,37.6]},
 astai:{n:'Taiyuan',o:'MNA',sv:2,lm:'pag',r:[0,2,0],ind:1,vc:'Taiyuan',...Ci('Shanxi'),at:[112.4,38.3]},
 asyan:{n:'Yan’an',o:'MPL',sv:2,lm:'pag',r:[1,1,2],vc:'Yan’an',...Ci('Shaanxi nord'),at:[109.4,37]},
 asjia:{n:'Jinan',o:'MNA',sv:2,lm:'pag',r:[0,1,1],vc:'Jinan',...Ci('Shandong'),at:[116.9,36.3]},
 asyim:{n:'Shandong orientale',o:'MPL',sv:2,lm:'pag',r:[1,1,3],ind:1,...Ci('Shandong est'),at:[120,36.7]},
 asxuz:{n:'Xuzhou',o:'MNA',sv:2,lm:'pag',r:[0,1,1],vc:'Xuzhou',...Ci('Jiangsu nord','Anhui nord'),at:[117.6,33.8]},
 askai:{n:'Kaifeng',o:'MNA',sv:2,lm:'pag',r:[0,0,2],vc:'Kaifeng',...Ci('Henan'),at:[113.4,33.9]},
 asdab:{n:'Monti Dabie',o:'MPL',sv:1,r:[0,1,1],...Ci('Anhui dabie','Hubei dabie','Henan dabie'),at:[115.5,31.5]},
 asxia:{n:'Xi’an',o:'MNA',sv:2,lm:'pag',r:[0,1,1],ind:1,vc:'Xi’an',...Ci('Shaanxi'),at:[108.5,33.7]},
 aslan:{n:'Lanzhou',o:'MNA',sv:1,lm:'pag',r:[1,0,1],vc:'Lanzhou',...Ci('Gansu','Ningxia'),at:[104.3,35.9]},
 asnan:{n:'Nanchino',o:'MNA',sv:5,lm:'pag',r:[2,1,2],ind:1,cap:1,vc:'Nanchino',...Ci('Jiangsu','Anhui'),at:[118.2,31.5]},
 assha:{n:'Shanghai',o:'MNA',sv:4,lm:'sta',r:[2,2,2],ind:1,vc:'Shanghai',...Ci('Shanghai','Jiangsu est','Zhejiang'),at:[120.2,29.4]},
 aswuh:{n:'Wuhan',o:'MNA',sv:3,lm:'sta',r:[0,2,1],ind:1,vc:'Wuhan',...Ci('Hubei'),at:[112.2,31]},
 ascsh:{n:'Changsha',o:'MNA',sv:2,lm:'pag',r:[0,1,2],vc:'Changsha',...Ci('Hunan','Jiangxi'),at:[113.3,27.8]},
 asfuz:{n:'Fujian',o:'MNA',sv:1,r:[0,0,1],...Ci('Fujian'),at:[118,26.1]},
 ascan:{n:'Canton',o:'MNA',sv:3,lm:'pag',r:[1,1,2],ind:1,vc:'Canton',...Ci('Guangdong','Guangdong hongkong est'),at:[113.6,24]},
 ashkg:{n:'Hong Kong',o:'MUK',sv:2,lm:'cup',r:[1,1,0],ind:1,vc:'Hong Kong',...Ci('Guangdong hongkong',...HK),at:[114.2,22.6]},
 asgui:{n:'Guangxi e Guizhou',o:'MNA',sv:1,r:[0,1,1],cl:'tro',...Ci('Guangxi','Guizhou'),at:[108,24.6]},
 aschq:{n:'Chongqing',o:'MNA',sv:3,lm:'pag',r:[1,2,3],ind:1,vc:'Chongqing',...Ci('Chongqing','Sichuan'),at:[105.9,30.3]},
 askun:{n:'Yunnan',o:'MNA',sv:2,lm:'pag',r:[0,1,1],vc:'Kunming',cl:'tro',...Ci('Yunnan'),at:[101.9,24.7]},
 ashai:{n:'Hainan',o:'MNA',sv:1,r:[0,1,0],isl:1,cl:'tro',...Ci('Hainan'),at:[109.8,19.2]},
 astwn:{n:'Taiwan',o:'MNA',sv:3,lm:'pag',r:[1,1,2],ind:1,vc:'Taipei',isl:1,cl:'tro',c:['Taiwan'],s:[[121,23.8]],at:[121,23.9]},
 asvib:{n:'Viet Bac',o:'MVM',sv:3,lm:'pag',r:[0,2,4],ind:1,cap:1,mob:1,vc:'Thai Nguyen',cl:'tro',...Vn(...NV),at:[104.7,22.1]},
 asngh:{n:'Nghe An',o:'MVM',sv:2,r:[0,1,3],mob:1,cl:'tro',...Vn(...NG),at:[105.1,19.4]},
 ashan:{n:'Hanoi',o:'MFR',sv:4,lm:'cup',r:[0,2,2],ind:1,vc:'Hanoi',cl:'tro',...Vn(...DE),at:[106,20.9]},
 asann:{n:'Annam',o:'MFR',sv:2,lm:'pag',r:[0,0,1],vc:'Hue',cl:'tro',...Vn(...AN),at:[108.1,14.2]},
 assai:{n:'Saigon',o:'MFR',sv:4,lm:'gug',r:[1,1,3],ind:1,cap:1,vc:'Saigon',cl:'tro',...Vn(...SUD),at:[106.7,11]},
 aslao:{n:'Laos e Cambogia',o:'MFR',sv:1,r:[0,0,1],cl:'tro',c:['Laos','Cambodia'],s:[[103.5,16]],at:[105,13.2]},
 assia:{n:'Siam',o:'NEU',w:'NEU',sv:2,lm:'pag',r:[0,0,3],tr:'mat',g:{inf:7,art:2,ftr:1},vc:'Bangkok',cl:'tro',c:['Thailand'],s:[[101,15]],at:[101.2,15.3]},
 asbir:{n:'Birmania',o:'NEU',w:'NEU',sv:2,lm:'pag',r:[1,0,2],tr:'oil',g:{inf:5,art:1},vc:'Rangoon',cl:'tro',c:['Myanmar'],s:[],pv:{Myanmar:['Rakhine','Chin','Kachin','Sagaing','Shan','Ayeyarwady','Yangon','Magway','Mandalay']},at:[96,21.9]},
 asyom:{n:'Monti di Pegu',o:'MVM',sv:1,r:[0,1,2],mob:1,cl:'tro',c:['Myanmar'],s:[],pv:{Myanmar:YO},at:[96.8,18.3]},
 asmal:{n:'Malesia',o:'MUK',sv:4,lm:'cup',r:[1,2,1],ind:1,cap:1,vc:'Singapore',cl:'tro',c:['Malaya','Singapore'],s:[],pv:{Malaya:['Perlis','Kedah','Pulau Pinang','Perak','Selangor','Kuala Lumpur','Negeri Sembilan','Melaka','Johor'],Singapore:PF.Singapore.map(p=>p[0])},at:[101.5,3.5]},
 aspah:{n:'Pahang',o:'MVM',sv:1,r:[0,1,2],mob:1,cl:'tro',c:['Malaya'],s:[],pv:{Malaya:['Pahang','Kelantan','Terengganu']},at:[102.6,4.2]},
 asbor:{n:'Borneo britannico',o:'MUK',sv:2,lm:'pag',r:[2,0,1],ind:1,vc:'Brunei',isl:1,cl:'tro',c:['Borneo','Brunei'],s:[[114.5,4]],at:[114.2,3.2]}};
export const S={azboh:['Golfo di Bohai',[[119.6,38.9]]],azgia:['Mar Giallo',[[123,35.5]]],azcin:['Mar Cinese Orientale',[[124.5,29.5]]],azfor:['Stretto di Taiwan',[[119.2,24.1],[118.4,22.9]]],azfil:['Mare delle Filippine',[[124.8,20.5],[126,24]]],azhon:['Mare di Hong Kong',[[115.5,20.5],[117,19]]],azton:['Golfo del Tonchino',[[107.6,19.6]]],azmer:['Mar Cinese Meridionale',[[111.5,11.5]]],azsia:['Golfo del Siam',[[102,10]]],azmac:['Mare delle Andamane',[[98.6,5.5]]]};
export const DAMS=[[[128.7,35.3],[129.9,33.2]],[[130.6,33.7],[131.2,34.2]]];
export const LINKS=[],NOLINK=[['assui','aslan']];
export const CONVOYS=[['azboh','asbei',0,1,1],['azcin','assha',1,1,1],['azhon','ascan',1,0,1],['azhon','ashkg',1,1,0],['azfor','astwn',0,1,1],['azton','ashan',0,1,1],['azmer','assai',1,0,2],['azmac','asmal',0,2,1],['azmer','asbor',2,0,0]];
// dalla foce alla sorgente: Yangtze, Fiume Giallo, Fiume delle Perle, Mekong, Fiume Rosso, Irrawaddy, Chao Phraya, Songhua, Liao
export const FIUMI=[
 [3.2,[[121.9,31.6],[120.2,32],[118.8,32.2],[117.2,30.8],[115.8,29.8],[114.3,30.6],[113.2,29.5],[111.6,30.3],[110,31],[107.5,29.7],[106.5,29.5],[104.6,28.7],[102.9,27.2]]],
 [3,[[119,37.7],[117.2,36.8],[115.6,35.6],[113.8,34.9],[111.2,34.8],[110.3,34.7],[110.5,36.5],[110.9,38.6],[111.3,39.9],[109.5,40.5],[107,40.5],[106.5,39],[105.6,37.6],[103.9,36.1],[102.6,35.8]]],
 [2.2,[[113.4,22.8],[112.6,23.1],[111.3,23.5],[109.6,23],[107.4,22.9]]],
 [2.6,[[106.6,9.9],[105.2,11.3],[105,12],[106,13.6],[105.7,15.1],[104.8,16.6],[104.3,17.6],[102.5,17.9],[101.8,19.5],[100.3,20.3],[100.9,22],[99.4,25.3],[98.8,27.6]]],
 [2.2,[[106.5,20.25],[106.2,20.7],[105.8,21.1],[105.2,21.3],[104.9,21.8],[104.2,22.1],[103.9,22.6],[103.2,22.9],[102.7,23.5]]],
 [2.4,[[95.2,16],[95.3,18.6],[94.7,20.5],[96,22],[96.1,24],[97.3,25.6]]],
 [1.8,[[100.5,13.6],[100.3,15.3],[99.9,17.2],[99.2,18.8]]],
 [2.4,[[132.2,47.6],[130.3,46.6],[128,45.9],[125.6,45.5],[124.6,45.3]]],
 [1.8,[[122,40.9],[122.9,41.9],[123.4,43]]]];
export const RELIEF=[['m',120.6,50.5,119.9,45,9,.5],['m',127.4,42.2,129.6,43.6,6,.4],['m',113,39.5,113.6,36.2,8,.35],['m',111.6,38.7,111.3,36.8,5,.25],['m',106.6,33.9,110.4,33.9,8,.3],['m',108.9,32,109.4,30,7,.5],['m',103.2,32.8,103.2,28.8,8,.3],['m',100.4,27,100.2,24.3,8,.4],['m',105.4,26.6,108.8,26.4,7,.5],['m',110.3,25.7,114.3,25,8,.3],['m',116.6,27.6,117.8,26.2,5,.3],['m',115.1,31.4,116,31.2,4,.2],['m',118,36.2,118.1,36,2,.1],
 ['m',103.4,22.5,105.4,22.6,6,.25],['m',103,20.8,104.8,18.6,7,.3],['m',105.6,17.7,107.5,15.2,7,.2],['m',98.3,19.6,98.9,15.6,8,.25],['m',97.4,26.8,98.4,22.5,8,.4],['m',93.6,23.6,94.2,19.4,8,.25],['m',121.1,24.5,120.9,23,4,.1],['m',102,5.2,102.1,3.8,4,.15],['m',115,4.6,116.4,5.8,5,.3],['m',105.4,38.8,106,36,4,.3],
 ['f',127.5,49.5,130,47.5,11,.8],['f',109.4,24.2,106.6,24.9,7,.4],['f',113.6,27.3,115.6,26.5,8,.5],['f',104.5,14,106.4,12.4,10,.5],['f',101.4,17.5,102.8,15.3,8,.5],['f',95.6,18.6,96.4,17.6,5,.25],['f',102.5,5,102.9,3.4,7,.25],['f',112,2.5,115,4,9,.4],['f',108.1,13.6,108.3,12.2,6,.3],['f',101,23.4,102.4,22.9,5,.3]];
export const GRID=[[0,10,20,30,40,50],[90,100,110,120,130]];
