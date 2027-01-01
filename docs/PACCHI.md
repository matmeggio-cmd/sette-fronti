# Guerre a pacchetto

Una guerra nuova è una cartella `www/js/pacchi/<id>/` con solo dati e piccole funzioni. **Non importa niente dal motore**: riceve quello che le serve come argomento. `npm run -s sw` la trova da sola (`www/js/pacchi.js` è generato). L'`id` è insieme teatro, mappa e scenario.

Le regole, i costi, i dadi e le guerre esistenti non cambiano mai. Un pacchetto aggiunge soltanto.

## `index.js`: `export default {…}`

| campo | che cos'è | esempio da guardare |
|---|---|---|
| `id, era, epoca, data` | `era`: antica, medio, imperi, fantasy, futuro, oppure assente per le guerre moderne (allora indicare `vesteDi:'gg'`, `'cp'`, `'gf'`… per i nomi delle unità). `epoca`: antichita, medioevo, imperi, gg, ww, gf, futuro, fantasy. `data`: anno per l'ordine nel menu (negativo a.C.) | |
| `mappa` | `import mappa from '../../mappe/<id>.js'`, generata da `tools/teatri/<id>.mjs` | `tools/teatri/gg.mjs` (da province vere), `al.mjs` (zone proprie) |
| `carta` | facoltativo: `import carta from '../../mappe/<id>-terra.js'`, per mappe con ombre dalle quote (`terreno.py`) e `img-<id>.webp` | `al` |
| `naz` | `{SIG:{n,a,c,th,cap,el,ag,no,mx,max,mil,asciutta,fig:{inf:'oplita'}}}`; `fig` cambia la figura di un'unità per una sola nazione | `NAZ` in `teatri.js` |
| `arti`, `nel` | articolo di ogni territorio di terra (`{la:'aaaaa bbbbb',…}`) e territori per cui si dice «nel/nella» invece di «in». `arti:{in:'…'}`: regioni senza articolo per cui si dice «in» e non «a» (in Satsuma) | `ARTI`, `NEL` |
| `schieramenti` | articolo dei nomi dei due schieramenti, `{Lega:'la'}`, se nuovi | `PARTI` in `data.js` |
| `vesti` | cambi ai nomi delle unità dell'era, `[nome, singolare, plurale, suggerimento, figura]` | `VESTI` |
| `teatro` | `{n,ord,no:[unità che non esistono],dal,inv,ev,tech,col,terra,senzaStrade}`; facoltativo `neve:1`, ogni battaglia di terra nei territori freddi si combatte sulla neve | `TEATRI` |
| `doti` | doti delle nazioni | `DOTI` |
| `insegne` | insegna di ogni nazione, dati o `({O,star,ROUND})=>({…})`, quadrato di 24 unità con centro in 12,12 (`O(r)` è già centrato) | `ROUND` in `art.js` |
| `scen(H)` | restituisce `{scen, obj}`: voce di `SCEN` (con `d,t,nat,sides,names,peace,vc,max,goal,tempo,bid,focus,zoom,own,cap,capT,inc,sp,set`, e `du` 0–4 per la durata) e obiettivi segreti per nazione | `guerre.js` |
| `sera` | `{d6:[n,{mod:±}],dcol:[…]}` vantaggio della partita in una sera | `SERA` in `modes.js` |
| `chi`, `carattere(kit)`, `ritratti(kit)` | comandante: nome, grado, nota; abilità, stile e battute; disegno 100×100. `kit` dei ritratti contiene `volto`, `baf`, `lati`, `occh`, `bust`, `rib`, `cap`… | `comandanti.js`, `volti.js` |
| `carte(K)` | sei carte per nazione con `P('SIG',{chiave:{…}})`. Il tipo di carta va variato: non sei bonus di dadi | `carte2.js` |
| `scene(K)` | un disegno 160×104 per ogni carta: `{chiave:n=>svg}` | `mazzo2.js` |
| `regole(kit)` | i ganci qui sotto. `{}` se non servono | |
| `quadro` | `[x,y,larghezza]` del riquadro nella miniatura del menu | `QU` in `casa.js` |
| `musica`, `lessico` | facoltativi: codice della musica e parole a schermo, se diversi dall'era | `js/ere/*.js` |

### Leggero e pesante

All'avvio si scaricano soltanto `index.js`, `nazioni.js` e `guerra.js` di ogni guerra: servono al menu. Mappa, `carta`, `comandanti.js`, `carte.js`, `scene.js` e `regole.js` arrivano quando la guerra si apre (vedi docs/SVILUPPO.md, «Che cosa si carica quando»). Perciò:

- `index.js` resta nella forma degli altri: importazioni in cima e un solo `export default {…}` con `mappa, carta, ...comandanti, carte, scene, regole` per nome. `tools/pacchi.mjs` lo legge come testo per dividere le due parti, e si ferma se non lo capisce.
- `nazioni.js` e `guerra.js` non importano le parti pesanti né disegni: ogni KB lì pesa sull'avvio di tutti.
- I testi di `testi-<id>.txt` vanno in un file di lingua caricato con la guerra. Ci pensa `tools/lingue.mjs`; quelli visibili nel menu e le frasi con segnaposto restano nel file comune. Una parola composta dal codice e usata da più guerre si scrive in `testi-comuni.txt`.
- Ogni prova nuova comincia con `import './tutto.mjs';` prima delle altre importazioni del gioco, altrimenti `setScenario` dice «Guerra non ancora caricata». `GUERRA=<id>` carica soltanto quella.

### Ganci di `regole` (tutti facoltativi)

`inizio(g)` stato iniziale dentro `g.sp`; `ordini(g,n)` ordini in più o in meno; `round(g)` a inizio round; `bonus(g,b,give,h)` dadi in battaglia, `give(lato,dadi,motivo)`; `dopo(g,b)` fine battaglia; `preso(g,i,nuovo,vecchio)`; `fine(g)` → `{w,why}` o niente; `chiuso(g,i)` territorio isolato (se il pacco ha una nota per quel territorio, è la nota a spiegarlo); `fuoriTiro(g,n,i)` dove non si può andare; `pista`, `volo`, `magra`, `oltremare`, `freddo`; `gallerie(g,n,i)` → territori lontani dove le truppe di terra possono sbucare da `i` (anche nemici), `largaGalleria` unità al massimo per ordine (4). L'IA li usa da sola; `preda(g,n,i)` → vero se l'IA può invadere il territorio neutrale `i`. **Senza questo gancio l'IA non attacca mai un neutrale**.
IA: `pregio(g,i)` valore del territorio, `peso(g,n,i)` difesa in più, `presidio(n,i)`, `guarnigione(g,n,i)` unità da lasciare nelle retrovie, `verso(g,n,i)` direzione, `foga(g,n,i)` prudenza (1 normale), `cauto(g,n,i)`, `rotta(g,n,mare)` flotta. `sbarchi(g,n)`, facoltativo, per le guerre divise dal mare: senza, l'IA si imbarca solo dove il mare è libero. Restituisce `null` o `{da,mete,max,resta,riserva,rischio,navi,flotta,pari}`: porti di partenza, territori da raggiungere con il loro valore, imbarchi per round, forza minima da lasciare e quota della minaccia da coprire, rapporto massimo tra navi nemiche e proprie, navi da guerra comprate per round, tetto della flotta e quota della flotta nemica da pareggiare.
Mappe nello spazio: se `<id>-terra.js` ha la chiave `cielo`, `js/spazio.js` disegna stelle, orbite, anelli e nomi dei mondi; il gancio `cielo(g)` → `{luce:[zone], portali:[[a,b]], scudi:[mondi]}` ne dà lo stato. Esempio in `pianeti`.
Schermo: `note(g,i)` → `[[titolo,testo]]` nella scheda del territorio; `stato(g)` → idem in «Situazione».
Ogni regola speciale si racconta in `sp`, si vede nella scheda del territorio, compare tra i motivi dei dadi ed è capita dall'IA. Due o tre regole forti, non di più. Lo stato sta in `g.sp`, è JSON e passa in rete. Accanto a `sp` ci va `breve`: una frase corta per ogni regola, nello stesso ordine. È la prima cosa che si legge; il testo di `sp` si apre con «Regola completa».

### Mondi inventati: mappa e disegni

`tools/teatri/terreno.py <id>` da solo (senza quote vere) disegna una mappa libera quando `<id>-terreno.json` ha la chiave `finta`: contorni a grandi linee, golfi, catene di monti, coni e conche in punti della mappa; `libera.py` ci mette coste frastagliate, creste e colline a partire dal `seme`. Spiegazione dei campi in cima a `libera.py`, esempio in `fantasy-terreno.json`. Altri campi: `mosso` e `onda` (confini meno dritti), `fiumi` con `c` alto (30) per farli diventare confine, `finta.cime` (quota da cui si disegna una vetta), `finta.selva` (zone coperte di bosco).
In `disegno`: `macchie` `[x,y,raggio,colore,forza]` per cenere, neve o sabbia, e `simboli` `[tipo,x,y,scala]`: tipi in `www/js/simboli.js` (monte, miniera, drago, faro, rovina, tomba, teschio, tenda, cristallo, pietre, veliero, mostro); se ne possono aggiungere.

### Aspetto e suoni dell’epoca

Tutto parte da `teatro.era`: `www/js/epoca.js` decide sfondo, armi, suoni, musica e icone. Senza `era` la guerra resta moderna e non cambia niente. Il pacco può correggere, sempre in `teatro` o accanto a `era`:

| Campo | Valori | Se manca |
|---|---|---|
| `scena` | `mediterraneo`, `oriente` (deserto e palme), `castelli`, `nordico` (abeti, monti e palizzate), `giappone`, `campagna` (Ottocento), `incanto`, `spazio`, `citta` (città abbandonata) | antica → mediterraneo, medio → castelli, imperi → campagna, fantasy → incanto, futuro → spazio |
| `musica` | `antica medio giappone imperi fantasy futuro zombi`, oltre a `ww gg vn kr gf` | quella dell’era; `scena:'giappone'` porta `giappone`, `scena:'citta'` porta `zombi` con i suoni degli infetti |
| `icone` | `{risorsa, strada, fabbrica}`: `moneta mana plasma petrolio`, `carro navetta treno`, `fucina opificio cupola fabbrica` | moneta, carro e fucina (antica, medio); moneta, carro e opificio (imperi); mana, carro e fucina (fantasy); plasma, navetta e cupola (futuro); petrolio, treno e fabbrica (scena `citta`) |
| `strade` | `true` strade e carri, `false` binari e treni (per le guerre imperi con la ferrovia) | come `icone.strada` |
| `monumenti` | `{territorio: disegno}` dietro la battaglia | uno generico della scena |
| `suoli` | solo scena `spazio`: `[{dove:'sigle dei territori', cielo:[alto,basso], terra:[[scuro,chiaro]×3], strada, v:[chiaro,scuro], alberi}]`, un suolo per ogni mondo | terra rossa con cristalli |

Disegni per `monumenti`: vedi `MONUMENTI` in `js/fondali.js` (tempio, acropoli, mura, faro, colonne, ziggurat, piramide, castello, cattedrale, mulino, sala, palizzata, pagoda, castellojp, monte, torii, palazzo, campanile, arco, elfi, orchi, nani, albero, cupola, antenna, razzo, alieni, rovina, ospedale…). Nella scena `spazio` le zone di mare sono spazio aperto: niente onde, astronavi con i motori accesi.
L’arma di ogni figura sta in `ARMI` (`js/epoca.js`): una figura nuova va aggiunta lì, altrimenti spara come il suo tipo di unità nell’era. I disegni delle armi sono in `js/armi.js`.
Musica: `tools/audio/musica_ere.py` (tre brani per codice, `python3 musica.py <brano>`). Suoni: `tools/audio/effetti_ere.py` (`npm run suoni:ere`), banche `suoni_ferro polvere fantasy futuro zombi`, scaricate solo quando servono.

## Sigle

Tutte uniche nel gioco intero (c'è una prova). Territori: cinque lettere minuscole con il prefisso della guerra. Nazioni: tre maiuscole. Carte: chiave minuscola con il prefisso.

| guerra | id | territori e carte | nazioni | epoca, data |
|---|---|---|---|---|
| Roma contro Cartagine | roma | `rc` | `Q..` | antichita, -218 |
| Alessandro Magno | alessandro | `ae` | `X..` | antichita, -334 |
| Atene contro Sparta | grecia | `gc` | `Y..` | antichita, -431 |
| Giappone dei samurai | samurai | `sj` | `J` + due, non JAP | medioevo, 1600 |
| Vichinghi | vichinghi | `vk` | `B` + due | medioevo, 865 |
| Guerra delle due rose | rose | `rs` | `E` + due | medioevo, 1455 |
| Napoleone | napoleone | `np` | `Z..` | imperi, 1805 |
| Guerra civile americana | secessione | `cw` | `T` + due | imperi, 1861 |
| Guerra franco-prussiana | prussia | `fp` | `D` + due | imperi, 1870 |
| Guerra civile russa | russia | `rv` | `L` + due | gg, 1919 |
| Guerra d'inverno | inverno | `wf` | `A` + due | ww, 1939.9 |
| Asia 1948 | asia48 | `as` | `M` + due | gf, 1948 |
| Fantasy | fantasy | `fy` | `F` + due, non quelle delle Falkland | fantasy, 1 |
| Guerra tra pianeti | pianeti | `pi` | `R` + due | futuro, 2300 |
| Invasione di zombi | zombi | `zb` | `V` + due, non quelle del Vietnam | futuro, 2040 |

## Lingue

Nomi: `tools/lingue/pacchi/<id>.mjs`, `export default {en:{nat,reg,vc,side,veste},es:{…}}` con le stesse forme di `tools/lingue/en.js` ed `es.js`. Frasi: `tools/lingue/testi-<id>.txt`, righe `it ¦ en ¦ es`. Con un popolo al plurale («gli Elfi conquistano») le frasi comuni scelgono da sole il verbo: nelle traduzioni `[captures|capture]`, prima il singolare. Il nome tradotto deve cominciare con `the`, `los` o `las`. Le parole dell'era: `tools/lingue/ere/<era>.mjs` con `{en:{veste:{unità:[…]}},es:{…}}`.
Il codice usa sempre le parole del motore (petrolio, ferrovia, fabbrica): a schermo le cambia il `lessico`. Nei testi propri si scrive già la parola giusta. Dove il petrolio è denaro, accanto a un numero si contano le monete: «1 moneta», «2 monete» (`js/ere/monete.js`).

Ogni guerra nuova vuole anche la sua medaglia: una riga in `MED` (`carriera.js`), la guerra in `SC` (`premi/premi.js`), simbolo e forma in `premi/medaglie.js`.

Un territorio di terraferma dove non passano strade (un valico) si segna con `isl:2` in `tools/teatri/<id>.mjs`: `1` resta per le isole.

## Fatto quando

1. `V=1 node tools/mappe.mjs <id>`: nessuna isolata, nessun centro fuori, adiacenze guardate una per una; poi `node tools/rails.mjs <id>`; la mappa è stata **vista** a schermo intero e da telefono.
2. Dai 26 ai 45 territori di terra, 2–5 nazioni, almeno due modi diversi di vincere per ciascun lato, terreno e distanze che danno scelte vere.
3. `SOLO=<id> node --test test/pacchi.test.mjs` passa; `node --test test/pigra.test.mjs` e `GUERRA=<id> node tools/frasi-mancanti.mjs <id> en` (e `es`) confermano che non manca nulla quando la guerra si carica da sola; le prove di teatri, carte e lingue passano; `test/regole-<id>.test.mjs` prova ogni regola speciale.
4. Equilibrio IA contro IA con `node test/sim.mjs 200 <dcol|d6> <vc|cap> <id> <regole>`: tra 42 e 58% per lato con zero, due, quattro e tutte le regole, dadi `d6` e `dcol`, vittoria `vc` e `cap`; `nessuno` sotto il 5%. Si corregge con schieramento, ordini, rendite e `bid`, mai con le regole generali.
5. `SOLO=<id> node test/teatri.mjs <cartella>` senza errori in it-IT, en-GB ed es-ES, e le immagini **guardate**: niente testi tagliati, figure giuste, nomi leggibili.
6. Testi originali e storicamente esatti, brevi e semplici. Nessun simbolo nazista. Nessun nome, mappa, testo o numero preso da altri giochi, nessun mondo di proprietà altrui.

## Consigli dal pilota

La prima guerra a pacchetto è `fantasy` («Terre di Aurenda»): copia la sua cartella e cambia i contenuti.

**Ordine che ha funzionato.** Mappa, `nazioni.js`, `guerra.js`, `regole.js`, carte senza disegni; poi subito l'equilibrio; solo dopo disegni, ritratti e lingue. Cambiare un nome a lavoro finito obbliga a ritoccare quattro file.

**Comandi.**
- Mappa inventata: `python3 tools/teatri/terreno.py <id>`, `V=1 node tools/mappe.mjs <id>`, `node tools/rails.mjs <id>`, `npm run -s sw`.
- Fotografie: `node tools/prova-pacco.mjs <id> <cartella> [tavole,mappa,partita] [lingua] [round] [nazione]`. `tavole` mostra ritratti, carte, insegne e unità; `mappa` la mappa intera e tre ingrandimenti; `partita` gioca davvero con dadi e carte a 390×760 e 1300×800 e fotografa ogni schermata nuova. Sono tre lavori separati: insieme superano i due minuti.
- Frasi da tradurre: `node tools/frasi-mancanti.mjs <id> [en|es] [parola]` gioca 10 partite e stampa ciò che manca; con una parola mostra le traduzioni che la contengono, da rileggere.
- Partita in una sera: `node tools/serata.mjs <id> d6 700 1 > dati.txt` (e `dcol`), poi `python3 tools/serata.py dati.txt`: «base» e correzioni vanno in `sera` così come sono.

**Trappole trovate.**
- L'IA ignora i territori neutrali se manca il gancio `preda`: la regola del drago, legata a un monte neutrale, non scattava mai. Conta quante volte ogni regola scatta in 40 partite, prima di crederla utile.
- `goal` vuol dire «città che servono all'attaccante a tempo scaduto». In una guerra senza un vero attaccante va tolto, altrimenti chi parte con più città vince aspettando. Senza `goal` e senza `tempo` vince chi ha guadagnato più valore strategico.
- La soglia `vc` va messa 3 o 4 città sopra quelle di partenza: con 2 le partite finiscono al round 3.
- Prima si pareggia con lo schieramento, poi si rifinisce con `bid` e le sue condizioni (`quante(m)`, `m.vic`, `m.cmd`). Una sola fanteria al fronte sposta di 3–6 punti; 100 partite hanno un errore di circa 5 punti, quindi conferma sempre con 200.
- Insegne: quadrato di 24 con il centro in 12,12. Con il centro in 0 si vede solo un cerchio.
- Due carte della stessa guerra non possono avere lo stesso effetto (`carte.test.mjs`).
- Una figura può servire due unità dello stesso genere (`fig:{inf:'orco',mar:'orco'}`).
- `g.landed` e `g.done` nascono in `turnOrder` e `launchCarriers`: nelle prove delle regole chiamali prima di `runBattle`.
- Nei conflitti di unione `www/sw.js`, `www/js/pacchi.js` e `www/js/lang/` non si risolvono a mano: `npm run -s sw` li rifà.


Misura dell'equilibrio: `node tools/equilibrio.mjs <id> 200 "" 2` stampa tutti i casi; con un filtro, per esempio `"dcol-vc|tutte"`, solo quelli.

Mappe da province vere: nel file `tools/teatri/<id>.mjs` si scrive `FINI=1` tra le costanti esportate. Usa `province-fini.json.gz` (precisione 0,01°, tutti i paesi del mondo): senza, coste e confini escono a scalini.

Fiumi: `FIUMI=[[larghezza,[[lon,lat],…]],…]` tra le costanti del teatro disegna corsi d’acqua morbidi, ritagliati sulla terra. È facoltativo: senza, la mappa resta com’è. Esempio in `tools/teatri/vichinghi.mjs`.
