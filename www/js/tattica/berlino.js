// Berlino, fra il 23 aprile e il 2 maggio 1945. Fiume, canale, strade e luoghi stanno alle coordinate vere;
// il fiume è poi appoggiato ai bordi degli esagoni, così si vede con precisione quali passaggi blocca.
import {campo} from './campo.js';
const LON=[13.225,13.5],LAT=[52.575,52.4465];
const SPREA=[[13.51,52.486],[13.475,52.492],[13.46,52.497],[13.445,52.5015],[13.43,52.509],[13.415,52.5135],[13.40,52.518],[13.388,52.5225],[13.376,52.5215],[13.368,52.5225],[13.358,52.519],[13.347,52.519],[13.335,52.523],[13.32,52.523],[13.31,52.527],[13.30,52.526],[13.285,52.531],[13.265,52.533],[13.24,52.535],[13.215,52.537]];
const CANALE=[[13.452,52.4985],[13.425,52.4955],[13.405,52.4975],[13.385,52.499],[13.368,52.505],[13.35,52.506],[13.335,52.510],[13.322,52.517],[13.318,52.523]];
const VIE=[[[13.22,52.509],[13.26,52.5095],[13.30,52.512],[13.323,52.5135],[13.35,52.5145],[13.377,52.5163],[13.40,52.5185],[13.413,52.5219],[13.44,52.5175],[13.475,52.514],[13.51,52.512]],
 [[13.413,52.5219],[13.413,52.540],[13.412,52.578]],[[13.413,52.5219],[13.44,52.537],[13.47,52.556],[13.50,52.572]],
 [[13.389,52.5165],[13.379,52.535],[13.36,52.55],[13.335,52.575]],[[13.389,52.5165],[13.39,52.50],[13.387,52.485],[13.386,52.44]],
 [[13.376,52.509],[13.362,52.497],[13.35,52.483],[13.325,52.46],[13.31,52.445]],[[13.418,52.500],[13.435,52.481],[13.46,52.46],[13.48,52.445]],[[13.418,52.500],[13.413,52.5219]],
 [[13.435,52.481],[13.47,52.488],[13.51,52.475]],[[13.335,52.505],[13.313,52.49],[13.285,52.47],[13.26,52.445]],[[13.335,52.505],[13.35,52.5145]],[[13.30,52.512],[13.295,52.53],[13.285,52.555],[13.27,52.578]]];
export const {G,P,H,HS,FIUMI,lato,ACQUA,STRADE,PERCORSI}=campo({C:17,R:11,LON,LAT,fiumi:[SPREA,CANALE],vie:VIE});
// ---------- terreni ----------
export const TERRA={campo:{n:'Terreno aperto',d:0},case:{n:'Periferia',d:1},citta:{n:'Isolati',d:2,l:1},parco:{n:'Parco',d:1,l:1},forte:{n:'Fortezza',d:4,l:1}};
export const T=Array.from({length:G.n},(_,i)=>{const x=G.X[i],y=G.Y[i],e=Math.hypot((x-900)/470,(y-560)/390);return e<1?'citta':e<1.75?'case':'campo'});
for(const i of HS('7,4 8,5 0,8 0,9 1,8 1,9 2,9 1,7 0,7 3,2 4,1 14,7 13,6 10,8'))T[i]='parco';for(const i of HS('11,8 11,9'))T[i]='campo';
for(const i of HS('9,4 9,5 7,5 10,2 12,4'))T[i]='forte';
// i punti che decidono la battaglia
export const PUNTI=[['Reichstag',H(9,4),3],['Cancelleria',H(9,5),2],['Alexanderplatz',H(11,4),1],['Stazione di Slesia',H(12,5),1,'Slesia'],['Humboldthain',H(10,2),1],['Tempelhof',H(11,8),1],['Zoo',H(7,5),2],['Charlottenburg',H(4,4),1]].map(([n,i,v,c])=>({n,i,v,...c&&{c}}));
// torri della contraerea: finché reggono, gli aerei vicini lanciano meno dadi
export const TORRI=HS('10,2 12,4 7,5');
export const LUOGHI=[['Moabit',H(7,3)],['Siemensstadt',H(2,2)],['Weissensee',H(14,1)],['Friedrichshain',H(12,4)],['Neukölln',H(13,7)],['Schöneberg',H(8,8)],['Wilmersdorf',H(5,7)],['Grunewald',H(1,8)],['Stadio Olimpico',H(0,4)],['Lichtenberg',H(16,5)],['Wedding',H(7,1)],['Tiergarten',H(8,5)],['Kreuzberg',H(11,6)],['Treptow',H(14,7)],['Pankow',H(11,1)]];
// ---------- reparti: [lato, tipo, casella, forza, trincee, nome] ----------
export const SCHIERA=[
 ['R','fuc',H(16,3),8,0,'5ª Armata d’assalto'],['R','ass',H(15,4),8,0,'9° Corpo'],['R','car',H(16,4),8,0,'11° Corpo corazzato'],['R','art',H(16,2),7,0,'Artiglieria di Berzarin'],
 ['R','fuc',H(14,1),8,0,'3ª Armata d’assalto'],['R','ass',H(13,0),8,0,'79° Corpo'],['R','car',H(12,0),7,0,'2ª Armata corazzata'],['R','raz',H(15,1),6,0,'Katjuša del nord'],['R','esp',H(10,0),5,0,'Esploratori del nord'],
 ['R','fuc',H(15,8),8,0,'8ª Armata della Guardia'],['R','ass',H(14,8),8,0,'4° Corpo della Guardia'],['R','car',H(13,10),8,0,'1ª Armata corazzata'],['R','art',H(15,9),7,0,'Artiglieria di Čujkov'],
 ['R','car',H(8,10),7,0,'3ª Armata corazzata'],
 ['D','fan',H(13,3),10,2,'Divisione Müncheberg'],['D','vol',H(14,4),8,1,'Volkssturm di Lichtenberg'],['D','fan',H(12,4),9,2,'Presidio di Friedrichshain'],['D','vol',H(11,1),8,1,'Volkssturm di Pankow'],['D','fan',H(10,2),9,3,'Presidio di Humboldthain'],
 ['D','fan',H(13,7),9,1,'Divisione Neukölln'],['D','par',H(11,8),10,2,'9ª Paracadutisti'],['D','car',H(12,6),9,0,'Panzer di Weidling'],['D','vol',H(8,8),8,1,'Volkssturm di Schöneberg'],
 ['D','art',H(8,5),9,1,'Batterie del Tiergarten'],['D','fan',H(9,4),10,3,'Presidio del Reichstag'],['D','fan',H(9,5),9,3,'Presidio della Cancelleria'],['D','fan',H(7,5),9,3,'Presidio dello Zoo'],['D','vol',H(5,3),8,1,'Volkssturm di Charlottenburg'],['D','fan',H(11,4),9,2,'Presidio di Alexanderplatz']];
export const TURNI=10,GIORNI=['23 aprile','24 aprile','25 aprile','26 aprile','27 aprile','28 aprile','29 aprile','30 aprile','1 maggio','2 maggio'];
// da dove arrivano i rifornimenti
export const FONTI={R:HS('16,0 16,1 16,2 16,3 16,4 16,8 16,9 16,10 14,0 12,0 10,0 8,0 6,0 4,0 14,10 12,10 10,10 8,10 6,10 4,10'),D:HS('9,5 0,5')};
// figure e colori dei due lati
export const ZC={R:'USSR',D:'GER'},ORLO={R:'#6d1c15',D:'#2d3a4d'},VELO={R:'#d63a1f26',D:'#2f6fb014'};
// si vince con il Reichstag e almeno 8 punti
export const SERVE=8;
// riserve: [costo, forza, nome]. I sovietici arrivano dai margini, i tedeschi escono dalle case attorno ai punti che tengono
export const RISERVE={
 R:{base:3,inizio:4,punti:.2,max:12,dove:()=>FONTI.R,tipi:{fuc:[4,8,'fucilieri'],ass:[5,8,'gruppi d’assalto'],car:[6,8,'corazzati'],esp:[4,6,'esploratori'],art:[6,7,'artiglieria'],raz:[6,6,'lanciarazzi']}},
 D:{base:2,punti:.25,max:12,dove:g=>[...new Set(PUNTI.filter(p=>g.own[p.i]==='D').flatMap(p=>[p.i,...G.V[p.i]]))].filter(i=>i>=0&&T[i]!=='campo'),tipi:{vol:[3,7,'Volkssturm'],fan:[5,8,'granatieri'],par:[6,8,'paracadutisti'],car:[7,7,'corazzati'],art:[6,7,'artiglieria']}}};
// abilità dei comandanti
export const doti=({u,e,t,L},A,D)=>{if(L&&u.s==='R')A.push(['Žukov: fuoco di massa',2]);if(e.s==='D'&&(t==='citta'||t==='forte')&&!L)D.push(['Weidling: casa per casa',1])};
export const PARTE={R:'AL',D:'AX'},STELLA='#c42d22';
