// L'aspetto e il suono di ogni epoca, in un posto solo: scena di battaglia, arma di ogni figura, icone di risorse, strade e fabbriche.
// Le guerre moderne non hanno epoca: qui restituiscono sempre vuoto e tutto resta com'era.
import {U,MAP,teatroDi,veste,NAT} from './data.js';import {TEATRI} from './teatri.js';import {PACCHI} from './pacchi.js';import {ERE} from './ere.js';
// quello che un'epoca dà se il pacchetto non dice altro. mare: vela, remi, stelle; suoni: banchi audio/suoni_*.mp3; musica: brani calma_, tensione_, battaglia_
const EPOCA={antica:{musica:'antica',suoni:['ferro'],scena:'mediterraneo',armi:'antica',mare:'remi',risorsa:'moneta',strada:'carro',fabbrica:'fucina'},
  medio:{musica:'medio',suoni:['ferro','polvere'],scena:'castelli',armi:'medio',mare:'remi',risorsa:'moneta',strada:'carro',fabbrica:'fucina'},
  imperi:{musica:'imperi',suoni:['polvere','ferro'],scena:'campagna',armi:'imperi',mare:'vela',risorsa:'moneta',strada:'carro',fabbrica:'opificio'},
  fantasy:{musica:'fantasy',suoni:['ferro','fantasy'],scena:'incanto',armi:'fantasy',mare:'vela',risorsa:'mana',strada:'carro',fabbrica:'fucina'},
  futuro:{musica:'futuro',suoni:['futuro'],scena:'spazio',armi:'futuro',mare:'stelle',risorsa:'plasma',strada:'navetta',fabbrica:'cupola'}};
// scene che si portano dietro altro
const SCENA={giappone:{musica:'giappone'},citta:{musica:'zombi',suoni:['zombi'],armi:'zombi',mare:'motore'}};
export const SCENE=['mediterraneo','oriente','castelli','nordico','giappone','campagna','incanto','spazio','citta'];
// parola a schermo -> disegno: così l'icona dice sempre quello che dice il testo
const PAROLE={petrolio:{denaro:'moneta',oro:'moneta',argento:'moneta',mana:'mana',plasma:'plasma',petrolio:'petrolio'},ferrovia:{strada:'carro',navetta:'navetta',ferrovia:'treno'},fabbrica:{fucina:'fucina',officina:'opificio',fabbrica:'fabbrica'}};
const memo={};
// tutto ciò che distingue la guerra k; null per le guerre moderne
export function stile(k=MAP.th){const q=PACCHI[k]||{},t=TEATRI[k]||{},e=t.era,b=EPOCA[e];if(!b)return null;const sc=q.scena||t.scena,ch=k+'|'+e+'|'+sc+'|'+t.strade;if(memo[ch])return memo[ch];
  const scena=SCENE.includes(sc)?sc:b.scena,o={era:e,...b,scena,...SCENA[scena]},L=q.lessico?.it;
  // un pacchetto con parole sue: ciò che non traduce resta moderno (una ferrovia vera resta un treno)
  if(L){o.risorsa=PAROLE.petrolio[L.petrolio||'petrolio']||b.risorsa;o.strada=PAROLE.ferrovia[L.ferrovia||'ferrovia']||b.strada;if(L.fabbrica||scena==='citta')o.fabbrica=PAROLE.fabbrica[L.fabbrica||'fabbrica']||b.fabbrica}
  else if(scena==='citta')Object.assign(o,{risorsa:'petrolio',strada:'treno',fabbrica:'fabbrica'});
  if(t.strade!==undefined)o.strada=t.strade?'carro':o.strada==='carro'?'treno':o.strada;o.monumenti=q.monumenti||t.monumenti||{};o.suoli=q.suoli||t.suoli;return memo[ch]=Object.assign(o,q.icone||t.icone||{})}
// strade e carri al posto di binari e treni
export const strade=()=>stile()?.strada==='carro';
// ---------- armi: come colpisce ogni figura ----------
// lancia, spada, mazza, zanne: si va addosso. freccia, dardo, pietra, acido: volano in parabola. moschetto, archibugio, mitraglia, cannone, bombarda: polvere da sparo.
// magia, fuoco, raggio, plasma. '' : arma moderna, come nelle altre guerre
const L=(a,s)=>Object.fromEntries(s.split(' ').map(k=>[k,a]));
export const ARMI={...L('lancia','oplita spartano legionario falangita cavleg cavpes carrofal elefante picchiere cavmed cavaliere cavcor sassone cavnor ashigaru ulano cavfan cervo'),
  ...L('spada','gallo armigero ariete vichingo huscarl cavjap samurai guardiajp ussaro cavkepi corazziere umano nano orco scheletro'),
  ...L('freccia','persiano marinaio peltasta mura oneraria trireme trirpes arcolungo arciere castello palizzata cocca galea drakkar snekkja knarr kobaya elfo barcone'),...L('dardo','balista veliero'),
  ...L('pietra','catapulta quinquereme ammiraglia trabucco'),...L('archibugio','archibugiere castellojp sekibune'),...L('bombarda','bombarda cannonejp caravella atakebune cannonenano'),
  ...L('moschetto','fuciliere giubba bianco pavlov moschettiere kepi prussiano bavaro guardia'),...L('mitraglia','mitragliera'),...L('cannone','cannone cannone6 krupp batteria ridotta brigantino fregata vascello treponti piroscafo monitor corazzata6 vaporetto'),
  ...L('mazza','troll golem bruto'),...L('zanne','lupo cinghiale grifone serpente infetto corridore mostro stormo'),...L('magia','torre galeone'),...L('fuoco','drago viverna'),
  ...L('raggio','spaziale alieno drone capsula scudo stellare navetta corvettas portacaccia'),...L('plasma','plasma antigrav mech stellarebis orbitale fantasma incrociatores corazzatas'),...L('acido','sputatore'),...L('','superstite barricata furgone trattore')};
// figura nuova o senza arma scritta: decide il tipo di unità
const TIPO={antica:{inf:'lancia',sce:'spada',par:'freccia',mar:'freccia',mec:'lancia',arm:'lancia',htk:'lancia',tdk:'lancia',gen:'spada',art:'pietra',bun:'freccia',N:'freccia',A:'freccia'},
  medio:{inf:'lancia',sce:'spada',par:'freccia',mar:'spada',mec:'lancia',arm:'lancia',htk:'spada',tdk:'lancia',gen:'spada',art:'pietra',bun:'freccia',N:'freccia',A:'freccia'},
  imperi:{inf:'moschetto',sce:'moschetto',par:'moschetto',mar:'moschetto',mec:'spada',arm:'spada',htk:'moschetto',tdk:'cannone',gen:'spada',art:'cannone',bun:'cannone',N:'cannone',A:'moschetto'},
  fantasy:{inf:'spada',sce:'freccia',par:'freccia',mar:'spada',mec:'lancia',arm:'zanne',htk:'mazza',tdk:'dardo',gen:'magia',art:'dardo',bun:'magia',N:'dardo',ss:'zanne',cr:'magia',ftr:'zanne',tac:'fuoco',bmb:'fuoco',b29:'fuoco',A:'zanne'},
  futuro:{inf:'raggio',art:'plasma',arm:'plasma',htk:'plasma',N:'raggio',cr:'plasma',bb:'plasma',ss:'plasma',A:'raggio',bmb:'plasma',b29:'plasma',tac:'plasma',L:'raggio'},zombi:{}};
export const figura=(t,n)=>NAT[n]?.fig?.[t]||veste(t,n?teatroDi(n):MAP.th);
export function arma(t,n){const s=stile();if(!s||!U[t])return'';const f=figura(t,n);if(f in ARMI)return ARMI[f];const q=TIPO[s.armi]||{};return q[t]??q[U[t].k]??''}
// chi va addosso al nemico invece di tirare da lontano
export const MISCHIA=new Set(['lancia','spada','mazza','zanne']);export const POLVERE=new Set(['moschetto','archibugio','mitraglia','cannone','bombarda']);
// chi colpito resta sul campo come relitto; uomini e animali invece cadono
const MACCHINE=new Set('catapulta mura carrofal trabucco bombarda ariete castello palizzata cannonejp castellojp cannone cannone6 krupp mitragliera ridotta balista cannonenano torre golem plasma drone antigrav mech capsula scudo barricata furgone trattore'.split(' '));
export const macchina=(t,n)=>{const s=stile();return!s||(MACCHINE.has(figura(t,n))||!(figura(t,n) in ARMI)&&/^(art|bun)$/.test(t))};
export const animale=f=>/^(elefante|grifone|viverna|drago|stormo|serpente|lupo|cinghiale|troll|mostro)$/.test(f);
export const cavallo=f=>/^(cav(?!jap)|carrofal|ulano|ussaro|corazziere|cervo)/.test(f);
// quanto vola un colpo, in secondi: lo seguono insieme il disegno e il suono
export const VOLO={pietra:.62,freccia:.52,dardo:.42,magia:.55,fuoco:.5,raggio:.3,acido:.6,moschetto:.36,archibugio:.38,mitraglia:.36},volo=w=>VOLO[w]||.42;
// ---------- icone 24×24 ----------
export const RISORSA={petrolio:'M12 4C15 8.500 17 11 17 14A5 5 0 0 1 7 14C7 11 9 8.500 12 4Z',
  moneta:'M12 3.500C16.500 3.500 19.500 5 19.500 7C19.500 9 16.500 10.500 12 10.500C7.500 10.500 4.500 9 4.500 7C4.500 5 7.500 3.500 12 3.500ZM4.500 9.5C6 11.5 9 12.3 12 12.3C15 12.3 18 11.5 19.500 9.5V12.2C18.500 14.5 15.500 15.5 12 15.5C8.500 15.5 5.500 14.5 4.500 12.2ZM4.500 14C6 16 9 16.8 12 16.8C15 16.8 18 16 19.500 14V16.7C18.500 19 15.500 20 12 20C8.500 20 5.500 19 4.500 16.7Z',
  mana:'M12 3.500L17 9L12 20.500L7 9ZM12 6.200L9.400 9H14.600ZM9.700 10.400L11.500 15V10.400ZM12.500 10.400V15L14.300 10.400Z',
  plasma:'M12 4A8 8 0 1 0 12 20A8 8 0 1 0 12 4ZM12 6A6 6 0 1 1 12 18A6 6 0 1 1 12 6ZM13.500 6.800L8.500 12.700H11.200L10.200 17.200L15.500 11H12.600Z'};
export const VIA={treno:'M4 17V8H11V5H15V8H17V4H20V8H21V17H19.500A2.500 2.500 0 0 1 14.500 17H9.500A2.500 2.500 0 0 1 4.500 17Z',
  carro:'M3.500 10.800C2 5 4.500 3.200 7 3.800C10 4.800 13 4.800 16 3.800C18.500 3.200 21 5 19.500 10.800ZM8 6.200V9.600H9V6.200ZM14 6.200V9.600H15V6.200ZM2.500 11.800H20.500L23.500 14V15.200L19.800 14.200H3.200ZM3.8 17.400A3.2 3.2 0 1 0 10.2 17.400A3.2 3.2 0 1 0 3.8 17.400ZM5.5 17.400A1.5 1.5 0 1 0 8.5 17.400A1.5 1.5 0 1 0 5.5 17.400ZM13.3 17.400A3.2 3.2 0 1 0 19.7 17.400A3.2 3.2 0 1 0 13.3 17.400ZM15.0 17.400A1.5 1.5 0 1 0 18.0 17.400A1.5 1.5 0 1 0 15.0 17.400Z',
  navetta:'M1.500 13C3 9 7.500 7 13 7C17.500 7 21 9.500 22.500 13L18.500 15H5.500ZM12.500 8.500V11.500H18C17 9.700 15 8.600 12.500 8.500ZM4.500 17H9.500V18.800H4.500ZM13 17H18V18.800H13Z'};
export const FABBRICA={fabbrica:'M2 21V11L8 14.500V11L14 14.500V3H19V21ZM5.500 17H7.500V19H5.500ZM10 17H12V19H10ZM14.500 17H16.500V19H14.500Z',
  fucina:'M2 7H15V5.500H22V8C21 10.500 17 11.500 15.500 12.500V15L19 17.500V20.500H5V17.500L8.500 15V12.500C5 12 2.500 10 2 7Z',
  opificio:'M2 21V11L10 6L15 9V2.500H19V21ZM4.500 13V15.500H7V13ZM9 13V15.500H11.500V13ZM8 17V21H12V17ZM15.500 13V15.500H17.500V13Z',
  cupola:'M1.500 20C1.500 10 6 6 11 5.500V2.500H13V5.500C18 6 22.500 10 22.500 20ZM5 17.500H8V14.500H5.800ZM10 17.500H14V11.500H10ZM16 17.500H19L18.200 14.500H16Z'};
export const icona=k=>{const s=stile();return k==='oil'?RISORSA[s?.risorsa]||RISORSA.petrolio:k==='via'?VIA[s?.strada]||VIA.treno:FABBRICA[s?.fabbrica]||FABBRICA.fabbrica};
