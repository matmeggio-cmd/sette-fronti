// Le parole che cambiano da una battaglia all'altra. Il resto dell'interfaccia sta in gioco.js
import {B,E,id} from './scena.js';import {L,N} from './lingua.js';
const {PUNTI,G,TURNI}=E,{GIORNI}=B,fine=()=>N(GIORNI[TURNI-1]);
const RISERVE=()=>L`<b>Le riserve le scegli tu.</b> Ogni giorno arrivano rifornimenti, di più se tieni molti punti. Tocca Riserve, scegli il reparto e la casella dove farlo arrivare: agisce dal giorno dopo.`;
const COMUNI=()=>[L`<b>Ogni giorno</b> ciascun reparto può muovere una volta e attaccare una volta. L’ordine lo scegli tu.`,RISERVE(),L`<b>Prima di attaccare</b> vedi dadi e perdite probabili. Un dado colpisce se fa il numero indicato o meno, e ogni colpo toglie 1 di forza.`,L`<b>Riparo e trincee</b> tolgono dadi a chi attacca. Un reparto che resta fermo scava, fino a 3 trincee, e recupera forza.`,L`<b>I fiumi</b> si passano dai ponti. Senza ponte serve tutto il movimento, e l’attacco perde 3 dadi.`,L`<b>I nemici vicini fermano.</b> Chi arriva accanto a un nemico non prosegue.`,L`<b>Tagliare fuori</b> un reparto dai suoi (segno !) gli toglie 3 dadi e 1 di forza al giorno. Se è debole e non può ritirarsi, si arrende.`,L`<b>L’artiglieria</b> spara da lontano senza risposta e difende da sola gli amici vicini.`,L`<b>Vedi solo</b> i nemici vicini ai tuoi reparti. Gli esploratori vedono più lontano.`];
// quanto manca alla Mosa, dai reparti tedeschi riforniti
const mosa=g=>{const F=E.rifornite(g,'R'),P=PUNTI.filter(p=>p.m);return Math.min(...E.di(g,'R').filter(u=>F.has(u.x)).flatMap(u=>P.map(p=>G.dist(u.x,p.i))),19)};
export const STORIA={
berlino:{
  titolo:()=>L`Berlino 1945`,mappa:()=>L`Mappa di Berlino a esagoni`,sotto:()=>L`Dieci giorni, una città, casa per casa. Scegli da che parte stare.`,
  lato:s=>s==='R'?L`Attacca: molti reparti, artiglieria e aerei`:L`Difende: fortezze, trincee e poca gente`,chi:s=>s==='R'?L`sovietici`:L`tedeschi`,
  barra:g=>{const r=E.valore(g,'R');return{k:r/E.SERVE,a:L`Punti: ${r} su ${E.SERVE}`,t:g.own[PUNTI[0].i]==='R'?L`Sovietici <b>${r}</b> su ${E.SERVE}, Reichstag preso`:L`Sovietici <b>${r}</b> su ${E.SERVE}`}},
  guida:()=>L`La barra in alto segna i punti sovietici: con ${E.SERVE} e il Reichstag vincono loro. Tutte le regole sono nel menu ≡.`,
  tempo:m=>m==='fumo'?L`Fumo`:L`Sereno`,domani:m=>m==='fumo'?L`Domani: fumo`:L`Domani: sereno`,noaerei:()=>L`Aerei: fumo`,alba:(m,q)=>m==='fumo'?L`${q}: fumo sulla città, gli aerei non volano e si vede meno`:L`${q}: cielo sereno`,
  esito:g=>g.fine.v==='R'?L`L’Armata Rossa ha preso il Reichstag e ${E.valore(g,'R')} punti su ${E.TOTALE} il ${N(GIORNI[g.fine.t-1])}.`:L`La guarnigione ha resistito fino al ${fine()}. Punti sovietici: ${E.valore(g,'R')}. Ne servivano ${E.SERVE} con il Reichstag.`,
  perdite:g=>L`Forza perduta: sovietici <b>${g.persi.R}</b>, tedeschi <b>${g.persi.D}</b>.`,
  obiettivo:()=>L`I sovietici vincono se alla fine di un loro turno tengono il <b>Reichstag</b> e almeno <b>${E.SERVE} punti su ${E.TOTALE}</b>, entro il ${fine()}. Altrimenti vincono i tedeschi.`,
  regole:()=>[...COMUNI(),L`<b>Gli aerei</b> sovietici attaccano una volta al giorno, se è sereno. Le torri della contraerea li indeboliscono.`],
  vale:p=>p.v===1?L`Vale 1 punto.`:L`Vale ${p.v} punti.`,ordini:()=>'',fermo:()=>''},
ardenne:{
  titolo:()=>L`Ardenne 1944`,mappa:()=>L`Mappa delle Ardenne a esagoni`,sotto:()=>L`Neve, nebbia e una corsa verso la Mosa. Scegli da che parte stare.`,
  lato:s=>s==='R'?L`Attacca di sorpresa, ma ha poco carburante`:L`Resiste, riceve riserve e aspetta il sereno`,chi:s=>s==='R'?L`tedeschi`:L`americani`,
  barra:g=>{const k=E.presa(g)?0:mosa(g);return{k:1-k/16,a:L`Distanza dei tedeschi dalla Mosa: ${k}`,t:k?k===1?L`Tedeschi a <b>1</b> casella dalla Mosa`:L`Tedeschi a <b>${k}</b> caselle dalla Mosa`:L`Tedeschi <b>sulla Mosa</b>`}},
  guida:()=>L`La barra in alto dice quanto manca ai tedeschi per arrivare alla Mosa. Tutte le regole sono nel menu ≡.`,
  tempo:m=>m==='fumo'?L`Nebbia`:L`Sereno`,domani:m=>m==='fumo'?L`Domani: nebbia`:L`Domani: sereno`,noaerei:()=>L`Aerei: nebbia`,alba:(m,q)=>m==='fumo'?L`${q}: nebbia, gli aerei non volano e si vede meno`:L`${q}: cielo sereno, gli aerei americani volano`,
  esito:g=>g.fine.v==='R'?L`I tedeschi hanno preso un ponte sulla Mosa il ${N(GIORNI[g.fine.t-1])}.`:L`Gli americani hanno difeso la Mosa fino al ${fine()}.`,
  perdite:g=>L`Forza perduta: tedeschi <b>${g.persi.R}</b>, americani <b>${g.persi.D}</b>.`,
  obiettivo:()=>L`I tedeschi vincono se alla fine di un loro turno tengono un ponte sulla <b>Mosa</b> (Namur, Dinant, Huy o Givet) ancora collegato alle loro strade, entro il ${fine()}. Altrimenti vincono gli americani.`,
  regole:()=>[...COMUNI(),L`<b>Attacco a sorpresa.</b> Il ${N(GIORNI[0])} i tedeschi attaccano con 3 dadi in più e solo ${B.PRONTI} reparti americani possono muovere.`,L`<b>Nebbia</b> fino al 22 dicembre: gli aerei non volano e si vede meno. Dal 23 gli aerei americani attaccano due volte al giorno.`,L`<b>Poco carburante.</b> Ogni giorno possono muovere solo ${B.CARB} corazzati tedeschi, uno in più per ogni deposito preso: Stavelot e Spa. Attaccare non consuma carburante.`],
  vale:p=>[p.v===1?L`Vale 1 punto.`:L`Vale ${p.v} punti.`,L`Più punti tieni, più rifornimenti ricevi.`,p.m?L`Ponte sulla Mosa.`:'',p.d?L`Deposito: un corazzato tedesco in più può muovere ogni giorno.`:''].filter(Boolean).join(' '),
  ordini:(g,k)=>g.q==='R'?k===1?L`Carburante per 1 corazzato.`:L`Carburante per ${k} corazzati.`:k===1?L`Sorpresa: può muovere ancora 1 reparto.`:L`Sorpresa: possono muovere ancora ${k} reparti.`,
  fermo:u=>u.s==='R'?L`Niente carburante per muovere oggi.`:L`Colto di sorpresa: oggi non muove.`}
}[id==='gallipoli'?'ardenne':id]; // i testi di Gallipoli arrivano dopo l'approvazione della mappa
