// Futuro: guerra tra pianeti e città assediate dagli infetti.
import disegni from './futuro-figure.js';
const V=(n,s,p,h,f)=>[n,s,p,h,f];
export default {
 vesti:{inf:V('Fanteria spaziale','squadra di fanteria spaziale','squadre di fanteria spaziale','','spaziale'),
  art:V('Cannoni al plasma','cannone al plasma','cannoni al plasma','','plasma'),
  mec:V('Droni da terra','drone da terra','droni da terra','percorrono 2 territori, se il primo è amico','drone'),
  arm:V('Carri antigravità','carro antigravità','carri antigravità','','antigrav'),
  htk:V('Mech','mech','mech','lenti, ma quasi inarrestabili','mech'),
  mar:V('Incursori','squadra di incursori','squadre di incursori','2 dadi in più quando sbarcano','spaziale'),
  par:V('Capsule da sbarco','capsula da sbarco','capsule da sbarco','si lanciano fino a 2 regioni di distanza, con 1 dado in più','capsula'),
  bun:V('Scudi di energia','scudo di energia','scudi di energia','non si muovono, ma sono molto forti in difesa','scudo'),
  ftr:V('Caccia stellari','caccia stellare','caccia stellari','','stellare'),cf:V('Caccia stellari imbarcati','caccia stellare imbarcato','caccia stellari imbarcati','','stellare'),
  tac:V('Cacciabombardieri stellari','cacciabombardiere stellare','cacciabombardieri stellari','i più efficaci contro terra e navi','stellarebis'),bmb:V('Bombardieri orbitali','bombardiere orbitale','bombardieri orbitali','','orbitale'),
  tra:V('Navette','navetta','navette','ognuna porta 2 fanterie, oppure 1 fanteria e 1 mezzo pesante','navetta'),
  ss:V('Navi fantasma','nave fantasma','navi fantasma','','fantasma'),dd:V('Corvette stellari','corvetta stellare','corvette stellari','impediscono alle navi fantasma di nascondersi','corvettas'),
  cr:V('Incrociatori stellari','incrociatore stellare','incrociatori stellari','','incrociatores'),cv:V('Navi portacaccia','nave portacaccia','navi portacaccia','','portacaccia'),bb:V('Corazzate stellari','corazzata stellare','corazzate stellari','','corazzatas')},
 base:{spaziale:'inf',alieno:'inf',plasma:'art',drone:'mec',antigrav:'arm',mech:'htk',capsula:'par',scudo:'bun',stellare:'ftr',stellarebis:'tac',orbitale:'bmb',navetta:'tra',fantasma:'ss',corvettas:'dd',incrociatores:'cr',portacaccia:'cv',corazzatas:'bb',
  infetto:'inf',corridore:'mec',bruto:'htk',sputatore:'art',mostro:'arm',stormo:'ftr',superstite:'inf',barricata:'bun',furgone:'mec',trattore:'arm'},
 lessico:{it:{petrolio:'plasma',ferrovia:'navetta',ferrovie:'navette'},en:{oil:'plasma',railway:'shuttle',railways:'shuttles',railroad:'shuttle',railroads:'shuttles'},es:{'petróleo':'plasma',ferrocarril:'enlace',ferrocarriles:'enlaces'}},
 epoche:{futuro:{n:'Futuro',y:'Domani e oltre',d:'Pianeti in guerra e città assediate.',c:'#1f6f7a'}},
 ...disegni};
