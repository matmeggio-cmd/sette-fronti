// Figure e icone di quest'epoca. figure: K=>({chiave:p=>[[tracciato,colore,matrice?]…]}); icone 24×24; riq: riquadro [x,y,l,a]
import genti from './fantasy-genti.js';import bestie from './fantasy-bestie.js';import mostri from './fantasy-ali.js';import navi from './fantasy-navi.js';
export default {icone:{},riq:{umano:[-33,-86,64,88],elfo:[-26,-86,66,88],nano:[-24,-66,66,68],orco:[-31,-88,86,90],scheletro:[-28,-82,60,84],balista:[-58,-72,122,74],cannonenano:[-66,-66,120,68],
 cavfan:[-74,-116,130,118],cervo:[-60,-120,120,122],lupo:[-66,-90,130,92],cinghiale:[-58,-108,126,110],troll:[-90,-118,152,120],golem:[-62,-122,124,124],torre:[-50,-156,100,158],
 grifone:[-66,-66,130,104],viverna:[-84,-68,158,112],drago:[-104,-78,204,130],barcone:[-84,-76,170,80],serpente:[-74,-80,142,84],veliero:[-72,-100,146,104],galeone:[-88,-122,180,126]},elmi:{},figure:K=>({...genti(K),...bestie(K),...mostri(K),...navi(K)})};
