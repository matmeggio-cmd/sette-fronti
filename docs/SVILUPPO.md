# Sette Fronti: note per lo sviluppo

[Torna alla presentazione](../README.md)

Gioco di strategia per iPhone e iPad: sette nazioni, ordini segreti, mappa del mondo dal 1942.
Il gioco è HTML/JavaScript senza dipendenze a runtime (`www/`), dentro un guscio nativo Capacitor (`ios/`). Funziona offline.

## Aprirlo su iPhone
Serve un Mac con Xcode 26 o successivo e Node 22.
1. `npm install`
2. `npm run ios` (copia `www/` e apre Xcode)
3. In *Signing & Capabilities* scegli il tuo team e cambia `com.example.settefronti` con il tuo identificativo (anche in `capacitor.config.json`)
4. Premi Run

Sul computer: `npm run play` e apri l'indirizzo indicato.

## Metterlo sull'iPhone senza Xcode
Versione web installabile, gratuita e senza scadenza.
1. Metti il progetto in un repository GitHub pubblico, poi *Settings > Pages > Source: GitHub Actions*. `.github/workflows/pages.yml` esegue i test e mette online `www/` a ogni modifica del ramo `main`.
2. Apri l'indirizzo in Safari, tocca Condividi, poi «Aggiungi alla schermata Home».

Il flusso usa `tools/sito.mjs`, che completa gli indirizzi dell'anteprima dei link e del contatto nella pagina `privacy.html`. Prova: `node test/sito.mjs`.

Dopo il primo avvio funziona senza internet. Dopo ogni modifica a `www/` esegui `npm run sw`: aggiorna l'elenco dei file e la versione (`npm test` fallisce se manca). La versione nuova subentra quando il gioco viene chiuso e riaperto. Prova automatica: `node test/offline.mjs`.
Rispetto all'app nativa mancano la ricerca dei dispositivi vicini (si usano i codici) e il tabellone via AirPlay dal telefono (serve un secondo dispositivo).

## Struttura
| File | Contenuto |
|---|---|
| `www/js/engine.js` | Regole, senza interfaccia |
| `www/js/data.js` | Nazioni, unità, posture, schieramento iniziale |
| `www/js/ai.js` | Avversario artificiale, livelli di difficoltà |
| `www/js/view.js`, `net.js` | Che cosa può vedere ogni schermo; collegamenti in locale |
| `www/js/war.js`, `scene.js` | Mappa viva (fronti, fumo, convogli, meteo) e scena delle battaglie |
| `www/js/chat.js` | Consultazioni tra alleati e risposte dell'IA |
| `www/js/board.js`, `battleview.js`, `tv.js` | Tabellone per la TV |
| `ios/App/App/Vicini.swift`, `TVBoard.swift`, `GameViewController.swift` | Dispositivi vicini e schermo esterno |
| `www/js/mapview.js`, `ui.js` | Mappa touch e schermate |
| `tools/mapdef.mjs`, `build-map.mjs` | Definizione e generazione della mappa (`npm run map`) |
| `test/` | Regole (`npm test`), partite simulate (`npm run sim`), partita a tocco nel browser (`npm run ui`, richiede playwright), quattro schermi collegati (`node test/multi.mjs`), collegamento nativo simulato (`node test/native.mjs`) |

## Sistema di gioco
Sette fasi per round, ordini simultanei e segreti (9; 6 per Italia e Cina), offerta di petrolio, ferrovie, trasporti, stretti, convogli, bombardamento strategico, stress e zone di morale, medaglie, scambi con i neutrali, patti.
Due combattimenti: **dadi con i numeri** (sei facce, attacco e difesa, più turni) e **dadi colorati** (dodici facce, posture, una battaglia per round).

### Semplificazioni e adattamenti
- I comandi non hanno gettoni numerati: un ordine sposta fino a 8 unità di una categoria.
- I caccia imbarcati decollano da soli verso lo scontro utile più vicino.
- Colpi neri e bianchi e perdite nel combattimento classico sono assegnati automaticamente.
- Le riparazioni si pagano da sole, usando la risorsa più abbondante.
- Quando il patto è attivo e altri sono presenti, l'URSS (o il Giappone) resta fuori dallo scontro.
- Nel combattimento classico non ci sono unità antiaeree né cacciatorpediniere; i bombardieri strategici colpiscono le risorse.
- Convogli solo costieri; Sahara e Himalaya non bloccano il passaggio.
- **Mappa, risorse dei territori e schieramento iniziale sono originali**.

## Equilibrio (40 partite IA contro IA per modalità)
Misure storiche, precedenti alla difesa della capitale: i valori attuali sono in «Puntata iniziale ed equilibrio».

| Combattimento | Vittoria | Asse | Alleati | Nessuno in 30 round |
|---|---|---|---|---|
| Dadi colorati | 9 città | 18 | 22 | 0 |
| Classico | 9 città | 16 | 24 | 0 |
| Dadi colorati | Capitali | 3 | 21 | 16 |
| Classico | Capitali | 10 | 24 | 6 |
| Dadi colorati | 6 round | 31 | 9 | 0 |

Le modalità Capitali e 6 round vanno ancora bilanciate.

## Scene di battaglia

- `www/js/units.js`: le unità illustrate di lato (piani di colore ricavati dalla tinta della nazione, luce da sinistra). `pic(tipo, nazione)` dà l'SVG delle carte di produzione, `shapes` e `paint` servono alla scena.
- `www/js/scene.js`: fondale per clima (campagna, neve, deserto, tropici, mare), città con monumento sull'orizzonte, tre file di unità, colpi, relitti e fumo. Fondale e figure sono dipinti una volta sola e poi copiati. La stessa scena, in bianco e nero, è la foto del giornale.

Nella scelta del prossimo scontro ogni riga porta la mappa sulla regione, e toccare la regione seleziona la riga (`pickFight` in `www/js/ui.js`, prova: `test/scelta.mjs`). Il combattimento predefinito è quello con i dadi a sei facce.

Le perdite non anticipano mai i dadi. Con i dadi numerati le due parti tirano insieme, ma si vede un tiro alla volta: chi attacca resta intero finché non è stata mostrata la risposta, e i difensori colpiti restano in campo, fumanti, finché non hanno risposto (`poi` negli eventi di `runBattle`, `M.r` nella vista). Regole e risultati sono invariati. Prova: `node test/scontro.mjs [cartella] [lingua]`.

## Partite salvate e volti

- **Atterraggio**: gli aerei tornano in un territorio amico entro 2 regioni (B-29: 3). Caccia e bombardieri tattici possono anche posarsi su una portaerei amica con posto (2 per nave, `PONTE` in `engine.js`; chi è a bordo sta in `g.imb`). Chi non trova posto è distrutto. `E.rientro` prevede il risultato degli ordini: l'avviso compare quando si dà l'ordine e di nuovo a «Conferma ordini». L'IA preferisce sempre la terra. Prove: `test/aerei.test.mjs`, `node test/aerei.mjs [cartella] [lingua]`.
- **Carte svelate**: restano 6 secondi (`CARTA` in `ui.js`), a velocità Normale e Rapida, oppure fino a «Continua»; sulla TV 7,6.
- **Salva e carica**: ≡ > Salva partita, e «Carica partita» nel menu principale. Sei posti (`www/js/salva.js`), ognuno copia l'ultimo salvataggio automatico. Prima di sostituire una partita in corso non salvata il gioco chiede. Prova: `node test/salva.mjs [cartella] [lingua]`.
- **Volti**: `www/js/volti.js` disegna ogni comandante con ossatura, occhi, naso, bocca, rughe e capelli propri; `people.js` e `comandanti.js` aggiungono divise e cappelli.

## Caccia ai difetti

- `node test/stress.mjs [partite] [seme]`: mosse casuali ma lecite in tutti gli scenari e le combinazioni di regole, con controlli di coerenza a ogni passo.
- `node test/scimmia.mjs [cartella] [seme] [secondi]`: tocchi casuali sull'interfaccia vera; segnala errori, testi rotti e schermate senza uscita.

## Lingue

Italiano, inglese e spagnolo, da scegliere nel menu o in «Situazione» durante la partita. Senza una scelta vale la lingua del dispositivo; se non è tra le tre, l'inglese.

- Il gioco ragiona, salva e trasmette in italiano: `www/js/i18n.js` traduce solo ciò che appare. Così in una partita locale ognuno può usare la propria lingua.
- I testi stanno in `tools/lingue/testi*.txt`, una riga per frase: italiano ¦ inglese ¦ spagnolo. Nomi di luoghi, nazioni e unità in `tools/lingue/{en,es}.js`. Dopo una modifica: `npm run sw`.
- `test/lingue.test.mjs` fallisce se una frase vista in partita resta senza traduzione; `node test/lingua.mjs` prova il selettore; `LINGUA=es node test/scimmia.mjs` gioca a caso in quella lingua e segnala i testi scoperti.

## Diritti
Testi, grafica, musica, suoni, mappe e schieramenti sono originali. Il gioco è indipendente e non è collegato ad alcun editore. I meccanismi appartengono alla tradizione dei giochi di strategia da tavolo: prima di vendere l'app serve un parere legale, che esamini anche costi delle unità e tabelle di combattimento.
Geografia: Natural Earth (pubblico dominio). Strumenti musicali campionati: banco MuseScore General (MIT, `www/audio/LICENZE.txt`). Codici QR: jsQR (Apache 2.0) e QR Code Generator (MIT), `www/js/qr/LICENZE.txt`. Caratteri: Barlow e Old Standard TT (SIL OFL, `www/fonts/OFL.txt`). Guscio iOS: Capacitor (MIT, `www/fonts/CAPACITOR-LICENSE.txt`).

## Versione 2: scenari, unità e regole aggiuntive

**Scenari** (`www/js/modes.js`): Primavera 1942, Settembre 1939, Fronte orientale, Guerra nel Pacifico, Guerra fredda 1946.
**Moduli attivabili**: unità speciali, vantaggi nazionali, obiettivi nazionali, eventi e meteo, ricerca.

Pedine, coccarde e rilievi sono disegnati da zero (`www/js/art.js`), i suoni sono sintetizzati (`www/js/sound.js`).

### Equilibrio (40 partite IA contro IA)
Misure storiche, precedenti alla difesa della capitale: i valori attuali sono in «Puntata iniziale ed equilibrio».

| Scenario | Dadi colorati | Classico |
|---|---|---|
| 1942, 9 città | Asse 17, Alleati 22, nessuno 1 | Asse 16, Alleati 24 |
| 1942 con tutti i moduli | Asse 24, Alleati 15, nessuno 1 | Asse 15, Alleati 25 |
| 1939 | Asse 18, Alleati 22 | Asse 24, Alleati 16 |
| Fronte orientale | Asse 13, Alleati 27 | Asse 22, Alleati 18 |
| Pacifico | Asse 18, Alleati 22 | Asse 20, Alleati 20 |
| 1946 | Est 14, Ovest 26 | Est 29, Ovest 11 |

Le modalità «Capitali» e «6 round» del 1942 non sono state riequilibrate.

## Carte nazionali
Regola facoltativa `crt` (`carte.js` e `carte2.js` le regole, `mazzo.js` e `mazzo2.js` i disegni), per tutte le 45 nazioni dei nove teatri: 271 carte. Ogni nazione ha un mazzo segreto di 6 carte (7 per l'URSS se c'è il Giappone): due in mano all'inizio, una pescata ogni due round. In pianificazione se ne gioca una coperta con gli ordini; alla fine tutte si scoprono in ordine di turno, su telefoni e TV, e valgono per quel round. Ogni carta si usa una volta.
- Nello stesso teatro nessuna carta ha lo stesso testo di un'altra (`test/carte.test.mjs`). Resistenza: 3 fanterie in un territorio europeo liberato (`g.lib`), altrimenti sabotaggio. Lunga gittata: un sommergibile si sacrifica e affonda la nave migliore, corazzate escluse. Due spiagge, una notte: +2 dadi e un secondo sbarco senza difensori. Trattato di non aggressione: 4 fanterie se il Giappone attacca, altrimenti la carta torna in mano; decade se attacca prima l'URSS (`g.tra`). Vittorie dell'Asse prima e dopo la modifica, 240 partite per caso: Pacifico 50 e 48% con i dadi con i numeri, 45 e 50% con i dadi colorati.
- Con le carte attive partigiani, discorso alla radio e inverno (o gli eventi equivalenti del teatro) escono dagli eventi comuni. Meteo, mercato e vantaggi nazionali restano.
- Mano, mazzo e carta scelta li riceve solo chi comanda la nazione (`view.js`); l'ordine del mazzo non lascia mai chi ospita.
- Se una carta toglie unità già impegnate in un ordine, partono quelle rimaste.
- Senza la regola le partite simulate sono identiche a prima.
- Vittorie dell'Asse con le carte e le regole predefinite, 110 partite per caso (tra parentesi senza carte). Dadi con i numeri: 1939 49% (58), 1942 44% (52), 1943 35% (41), 1946 49% (45), Pacifico 57% (65). Dadi colorati: 1939 54% (55), 1942 54% (44), 1943 41% (63), 1946 51% (49), Fronte orientale 65% (62), Pacifico 45% (55).
- Altri teatri, vittorie della prima alleanza con le carte e le regole predefinite, 110 partite per caso (tra parentesi senza carte). Dadi con i numeri: 1914 55% (29), Corea 37% su 360 partite (35), Guerra fredda 58% (59), Vietnam 55% (50). Dadi colorati: 1914 42% (42), Corea 55% (56), Guerra fredda 44% (52), Vietnam 50% (69).
- I rinforzi segnati `CR` in `guerre.js` valgono solo con le carte attive.

Prove: `test/carte.test.mjs`, `node test/carte.mjs [cartella]`; `CARTE=1` le accende in `test/scimmia.mjs`.

## Ricerca ed eventi
- **Ricerca**: la nazione sceglie il progetto (`setProject`), paga 5 risorse e lancia un d6, un tentativo per round. Riesce con 6; ogni fallimento abbassa di 1 la soglia di quel progetto, fino a 2. I progressi restano anche cambiando progetto. L'IA sceglie in base alle unità che possiede, alle industrie e al petrolio.
- **Eventi**: restano casuali, ma quello del round successivo (`g.nx`) è estratto e annunciato un round prima. I Partigiani non hanno effetto se nessun territorio è occupato. L'IA ne tiene conto dal livello Veterano: avvicina gli aerei prima della nebbia, dirada le incursioni durante la tempesta e le anticipa se è annunciata, offre più petrolio prima dell'oro nero e, nel classico, anticipa o rimanda gli attacchi in URSS in base all'inverno.
  Effetto misurato, IA che usa gli eventi contro IA che li ignora: 52,4% (±2,6) nel classico, 1.377 partite; nessun vantaggio misurabile con i dadi colorati.

## Difficoltà dell'IA
`LEVELS` in `ai.js`. **Recluta** attacca con prudenza eccessiva, perde un terzo degli ordini e ignora eventi e ricerca. **Veterano** è l'IA su cui è tarato l'equilibrio. **Stratega** simula fino a sei piani per round contro la mossa più probabile degli altri e tiene il migliore: non legge gli ordini dei giocatori e non riceve risorse extra.
Il livello vale per gli avversari dei giocatori umani; gli alleati dell'IA restano Veterani.
Vittorie contro il Veterano sulle partite con un vincitore, 40 partite per lato, unità, vantaggi ed eventi:

| | Recluta | Stratega |
|---|---|---|
| 1942, dadi colorati | 1% | 73% |
| 1942, classico | 5% | 69% |
| Fronte orientale, dadi colorati | 28% | 63% |

## Giocare insieme in locale
Un dispositivo ospita la partita ed esegue le regole; gli altri ricevono solo la propria vista e rispondono alle domande (ordini, posture, atterraggi, morale, produzione). Ordini e produzione si decidono tutti insieme. Nessun server, nessun dato fuori dalla rete locale.
- **iPhone e iPad con l'app**: MultipeerConnectivity, cifrato. Trova i dispositivi vicini con Wi-Fi e Bluetooth, anche senza router. Al primo uso iOS chiede l'accesso alla rete locale.
- **Qualsiasi browser sulla stessa rete** (PC, Mac, Android, iPhone, tablet, anche mescolati): WebRTC senza server STUN o TURN, con **due codici**, invito e risposta, uno scambio per ogni dispositivo. Ogni codice si può inquadrare come QR, mandare con un messaggio o copiare. Sul sito l'invito è un link che apre il gioco già pronto a entrare (il codice sta dopo `#`, quindi non raggiunge il server). `www/js/codici.js`: circa 105-120 caratteri, solo lettere e cifre perché le chat rovinano simboli come `~ _ *`, con byte di controllo contro le copie a metà; si riconosce anche dentro un messaggio o spezzato su più righe. `www/js/inquadra.js`: QR e fotocamera, tutto sul dispositivo. Un codice non riuscito viene sostituito da solo dopo 25 secondi. Alcune reti per ospiti bloccano i collegamenti tra dispositivi: in quel caso serve l'hotspot di un telefono.
- **Firefox** si arrendeva se la risposta tardava più di pochi secondi: `insisti` in `net.js` lo tiene in attesa.
- **Dove si invita**: «Invita gli amici» in Nuova partita e in Situazione. A partita iniziata il gioco riparte dall'ultimo salvataggio automatico passando dalla sala d'attesa, dove si assegnano le nazioni.
- **Dentro la cornice di un altro sito** (`rtcOk` in `net.js`) WebRTC e fotocamera sono bloccati: al posto del QR compare una spiegazione. Prova: `node test/inviti.mjs [cartella] [lingua]`.
- Prove: `node test/codici.mjs [cartella] [lingua]` (PC, Android, iPhone e tablet simulati in Chromium, fotocamera finta) e `FIREFOX=/cartella/bin node test/misto.mjs` (Chromium e Firefox veri nei tre abbinamenti). Safari e i telefoni veri non sono mai stati provati.
- **Rientro**: chi si scollega ritrova la domanda in sospeso. Nel frattempo chi ospita può affidare la nazione all'IA o a un altro giocatore da «Collegamenti».
- Chi ospita deve tenere l'app in primo piano: iOS sospende i collegamenti in secondo piano. La partita resta salvata e si può riprendere.

`viewFor` costruisce la vista da un elenco di campi ammessi: un campo nuovo resta segreto finché non lo si aggiunge. Le risposte ricevute sono ricontrollate con le regole (`applyPlan`, `applyOps`). Chi ospita possiede lo stato completo: è un gioco tra amici, non una difesa contro chi altera l'app.

### Serata tra amici
- `www/js/trofei.js`: 31 trofei. Chi ospita tiene i conti in `g.sta` (mai inviato agli altri schermi, vedi `view.js`); `assegna` ne dà da 1 a 3 a giocatore, ognuno con un solo vincitore.
- `www/js/gesti.js`: otto figurine da lanciare a tutti o a un giocatore. Ognuno può nasconderle.
- Pronostici: chi non combatte sceglie chi vince; attesa massima 6 secondi, e chi li ignora due volte viene aspettato solo 2 secondi e mezzo.
- «Tempo per decidere» in sala d'attesa: allo scadere valgono le scelte già fatte. Chi ospita aspetta altri 20 secondi, poi per quel round decide l'IA.
- Rivincita: i collegamenti restano aperti. `Hub.azzera` libera le nazioni; `Hub.welcome` rimanda battaglia in corso e finale a chi rientra.
- Prove: `node test/serata.mjs [cartella]` (tre telefoni e TV, circa 2 minuti), `node test/tv.mjs [cartella]` (tabellone in tre formati), `test/trofei.test.mjs`.
- Prove di resistenza: `node test/tempesta.mjs [seme] [secondi]` (telefoni e TV che cadono, tacciono e rientrano a caso) e `node test/ostile.mjs` (risposte manomesse da un altro dispositivo).

## Mappa viva
Tre strati trasparenti sopra la carta; due si ridisegnano fino a 30 volte al secondo, meno se il dispositivo fatica, mai quando la mappa è coperta. Tutto viene dallo stato pubblico della partita: linee del fronte tra territori ostili (più accese con più truppe), incendi nelle regioni contese, ciminiere nere dopo un bombardamento, mercantili rossi se il convoglio è minacciato, bandiere a mezz'asta dalla zona arancione, neve, tempesta e nebbia secondo l'evento, conquiste che si allargano dal centro.
Ordini anche trascinando: tieni premuto e vai alla destinazione. Viste: politica, minaccia, risorse, città. Si spegne da Situazione > «Mappa animata» e rispetta «Riduci movimento» di iOS. Prova automatica: `node test/live.mjs`.

### Fabbriche
La sagoma accanto alle pedine segna le industrie (`factory` in `mapview.js`), con il numero di unità in arrivo visibile solo a chi le ha ordinate. In produzione `map.prod` accende i territori dove si può costruire: una casella per ogni unità possibile, un’ancora sul mare di varo, che si cambia toccando un altro mare vicino.

### Ferrovie
`tools/rails.mjs` (`npm run rails`) cerca il percorso di ogni tratta sulla griglia dei territori e scrive `raildata.js`; `rail.js` disegna binari, treni e ordini in treno. Se una tratta è aperta lo decide `railReach` nel motore, quindi il disegno non può contraddire le regole. Croce rossa: bombe, partigiani o combattimento; con il morale basso la linea si spegne. Puntini: traghetto ferroviario.

### Giornale e finale
`paper.js` compone la prima pagina di inizio round, `replay.js` riavvolge la guerra a fine partita. Entrambi leggono `g.hist` (proprietari, città chiave e perdite a fine round), che è pubblico. Le partite salvate prima di questa versione non hanno la cronaca: niente replay e niente conquiste sul giornale. Titoli in Old Standard TT (SIL OFL).

### Comandanti
`www/js/people.js` contiene nome storico, grado e ritratto (disegnato in SVG per questo gioco, non ricavato da fotografie) di ogni nazione. I nomi scelti dal giocatore stanno in `g.cfg.names`, li tiene chi ospita e arrivano a tutti gli schermi, ripuliti da `tidy()`. Un invitato può cambiare solo quelli delle nazioni che comanda.

### Dadi
`www/js/dice.js` disegna dadi 3D su canvas. L'esito lo estrae il motore prima del lancio: il gesto decide solo direzione e forza, e il moto è calcolato in modo che ogni dado arrivi rotolando sulla faccia estratta. Tira chi comanda la nazione impegnata, anche da un altro dispositivo (domanda `roll`, 20 secondi poi parte da solo); gli altri rivedono lo stesso lancio. Il pulsante «Lancia» sostituisce il gesto. Prova: `node test/dadi.mjs`.

### Prima battaglia, sfida, patti e prima pagina
- **Prima battaglia** (`www/js/tutorial.js`): al primo avvio il benvenuto propone una lezione con le schermate vere. Parte da sola una volta sola (chiave `settefronti.tut`), si può saltare e resta nel menu. I dadi della lezione sono scelti perché la Libia cada. Non tocca la partita salvata.
- **Sfida del giorno** (`sfide.js`): 15 situazioni storiche a rotazione, tre round, pochi ordini. La data del dispositivo decide situazione, varianti e dadi di partenza, quindi non serve un server. Punti: 500 obiettivo, fino a 200 rapidità (o nessuna zona contesa), fino a 300 efficienza; stelle a 700 e 800. Conta il primo tentativo.
- **Comandanti** (`indole.js`): regola `cmd`. Un'abilità da 2 dadi, uno stile che l'IA segue, battute inventate. Il bilancio con ogni rivale è in `settefronti.rivali`.
- **Patti segreti** (`patti.js`): regola `pat`, solo con più di due nazioni. Tregua di due round nota ai due firmatari; `view.js` non la manda agli altri schermi. Chi tradisce paga stress e medaglie e finisce sul giornale.
- **Prima pagina** (`poster.js`, titolo in `paper.js`): immagine 1080×1350 creata sul dispositivo e condivisa con il menu di iOS.

Prove: `node test/tutorial.mjs [cartella] [lingua]`, `node test/patti.mjs [cartella] [lingua]`, `test/novita.test.mjs`. Le altre prove nel browser saltano il benvenuto con `test/avvio.mjs`.

### Animazioni sulle mappe standard
`effetti.js` disegna scontri, conquiste, scie e crateri: solo grafica, legge ciò che tutti vedono. `azione()` in `ui.js` prepara i dati (armi, verso, perdite) e `fx()` li manda anche agli altri dispositivi e alla TV; `pulito()` controlla ciò che arriva da fuori. `zuffa()` in `sound.js` suona le stesse armi agli stessi tempi: il colpo cade al 30% della durata, sia nel disegno sia nel suono. Il territorio conquistato tiene il vecchio colore fino all'onda (`tiene()` in `mapview.js`). A velocità massima non si disegna lo scontro. Prova: `node test/effetti.mjs`.

### Film d'apertura e passaggi
`intro.js` disegna il film sulla tela della copertina: fronti in fiamme (0 s), sette luci dalle capitali (da 2,8 s, una ogni 0,35 s), lampo a 5,6 s, poi la copertina. I tempi sono quelli del brano `apertura` in `tools/audio/musica.py` (un battito 0,7 s): se cambia uno, cambia l'altro. L'audio parte solo dopo un tocco, quindi al primo avvio c'è una soglia; senza tocco il film parte da solo, muto. `prenotaFilm`, `partiFilm` e `chiudiFilm` in `sound.js` tengono ferma la musica del menu finché serve.
`passaggio.js` fa scivolare le pagine del menu: la vecchia resta 280 ms in un elemento `.via`, senza azioni né identificatori. Le prove che misurano le pagine devono aspettare che `.via` sparisca. Con «Riduci movimento» o «Mappa animata» spenta non si muove nulla. Prove: `node test/intro.mjs`, `test/passaggio.test.mjs`.

### Musica e suoni
Tutto l'audio nasce in `tools/audio` (Python con numpy e scipy, più `fluidsynth`, il pacchetto `musescore-general-soundfont` e `ffmpeg`).

- **Musica** (`musica.py`): composizioni originali scritte nota per nota, suonate con strumenti campionati e messe in una sala simulata. Un tema in re minore torna in tutti i brani. Ogni guerra ha i suoi `calma`, `tensione` e `battaglia`: valzer con fisarmonica e violoncello per la Grande Guerra, flauto di bambù, cetra e chitarre per il Vietnam, tamburi in dodici ottavi e archi freddi per la Corea, basso sintetico e tromba in sordina per la Guerra fredda. Lo script controlla volume, accordi, chiusura dei cicli ed equilibrio dei canali.
- **Effetti e ambienti** (`effetti.py`): sintetizzati. Tre banchi (`fx` interfaccia, `guerra` armi e mezzi, `squilli` orchestra) e nove luoghi da 24 secondi che si chiudono in cerchio. `piccolo()` rinforza i medi, perché gli altoparlanti di un telefono non riproducono i bassi di un cannone.
- **Registrazioni** (`registrati.py`, `campioni/`): fucile, mitragliatrice, cannone, esplosione e pioggia partono da registrazioni CC0, scelte ascoltando il prima e il dopo. Ogni versione prende il posto di quella sintetizzata con la stessa lunghezza e la stessa forza, così gli altri suoni e le posizioni non cambiano. Autori in `campioni/LICENZE.txt`.
- `npm run music` rifà tutto, `npm run suoni` solo effetti e ambienti. Entrambi scrivono `www/js/cues.js` con durate e posizioni. Gli MP3 hanno in testa un impulso che dice al gioco quanto ritardo aggiunge il decodificatore.

`sound.js` è la regia. `calma` e `tensione` girano insieme e la seconda sale con `tension()` in `ui.js`. In battaglia `scene.js` passa a `colpi()` gli stessi spari che disegna: arma, lato, istante, bersaglio. Gli ambienti dipendono da cinque punti dello schermo e dallo zoom. Squilli, esplosioni e atomica abbassano la musica; mentre si scelgono le posture un filtro la allontana. Un limitatore evita la distorsione.
Il suono usa solo dati visibili a tutti. Tra più dispositivi musica e ambienti suonano su uno solo: il tabellone separato, se c'è, altrimenti chi ospita; sugli altri telefoni gli spari sono più bassi. La musica delle quattro guerre aggiunte si scarica la prima volta che le si gioca; senza rete si ripiega su quella comune. Prova: `node test/audio.mjs`.

## Durata, primi passi, agio e salvataggi
### Quanto dura e «Serata breve»
Nessuna partita tra persone è mai stata cronometrata. `node test/durata.mjs [partite] [vc|cap|sera] [scenari]` misura round e battaglie su partite IA contro IA e li moltiplica per un ritmo **ipotizzato** (`PASSO`: da 2 a 4 minuti per scrivere gli ordini, da 40 a 90 secondi per produrre, da 19 a 32 secondi per battaglia). Con l'obiettivo «Città»:

| Scenario | Round mediani | Minuti, partita mediana | Minuti, una su dieci |
|---|---|---|---|
| 1942 | 8 | 59–107 | 139–255 |
| 1943 | 9 | 63–116 | 93–170 |
| 1939 | 10 | 63–116 | 66–121 |
| Guerra fredda | 10 | 62–114 | 66–121 |
| Pacifico | 12 | 60–113 | 61–115 |
| Vietnam | 10 | 50–94 | 53–100 |
| 1946 | 8 | 48–89 | 51–94 |
| Corea | 10 | 47–90 | 50–94 |
| 1914 | 4 | 30–54 | 69–126 |
| Fronte orientale | 6 | 26–51 | 46–88 |

Con «Capitali», 1942 e 1943 superano spesso le 3 ore. Il gioco ora cronometra le partite vere (`g.dur`, pause oltre i 15 minuti escluse): il tempo appare nel finale e la media sotto «Obiettivo».

**Serata breve** (`cfg.victory='sera'`) è un obiettivo in più, valido in ogni scenario; gli altri restano identici. Dopo 4 round contano i territori conquistati e ancora in mano: valore strategico, +3 per una città chiave, +5 per una capitale (`E.punti`). A pari punti vince chi ha perso meno unità. Chi attacca per primo è avvantaggiato, quindi l'altra parte comincia con qualche punto: `SERA.h` in `modes.js`, un valore per scenario e dadi più una correzione per regola aggiuntiva, ricavati da 28.000 partite con `tools/serata.mjs` e `tools/serata.py`. A controllo il primo schieramento vince in genere tra il 40 e il 63% delle volte (estremi 35 e 70, su 110 partite per combinazione). Vale tra IA: tra persone non è misurato.

### Regole un passo alla volta
Solo per chi apre il gioco la prima volta (`www/js/percorso.js`): prima partita con le regole di base sul Fronte orientale, poi a ogni partita finita si aprono comandanti; unità e vantaggi; eventi e obiettivi; patti e carte; ricerca e alto comando; programma atomico. «Mostra subito tutte le regole» spegne il percorso. Chi ha già giocato non nota differenze.

### Agio (`www/js/agio.js`)
- **Testo**: tre misure. Nel CSS ogni grandezza in px è moltiplicata per `--tx`; `.gt` cambia disposizione dove lo spazio è contato.
- **Colori facili da distinguere**: tinte calde e righe diagonali per uno schieramento, fredde per l'altro; segni sui dadi colorati (triangolo giallo, cerchio blu, quadrato verde, rombo rosso); altra scala per la vista Minaccia. Simulando i tre tipi di daltonismo, la distanza minima (ΔE) tra colori nemici passa da 14 a 51. Se la accende chi ospita, vale anche sul tabellone TV.
- **Vibrazione**: su Android dal browser. Su iPhone solo nell'app nativa (metodo `tocco` in `Vicini.swift`, mai compilato né provato): Safari non la concede e lì l'interruttore non compare.

### Salvataggi in un file (`www/js/salva.js`)
Impostazioni > Salvataggi. «Esporta» scrive partita, carriera, trofei e preferenze in un file JSON con somma di controllo; non contiene l'identità del dispositivo. «Importa» mostra il confronto e chiede conferma. Il file è trattato come non fidato: solo voci note, niente HTML, e la partita deve reggere a un giro di regole; se non regge si importa il resto. Il file contiene anche la propria mano di carte: non va dato agli avversari a partita in corso.

Prove: `node test/agio.mjs [cartella] [lingua]`, `test/agio.test.mjs`; `scimmia.mjs` accetta `SERA=1`, `TESTO=1.36`, `CB=1`.

## Consultazioni tra alleati
Messaggi a tutti gli alleati o a uno solo, richieste di attacco o difesa segnate sulla mappa, condivisione dei propri ordini come frecce blu. Un alleato dell'IA risponde e, se può, cambia davvero piano (`N.ask` in `ai.js`); a inizio round propone il suo attacco più grosso. Senza richieste i piani dell'IA sono identici a prima, quindi l'equilibrio non cambia; quanto aiutino le richieste non è stato misurato.
Chi ospita controlla ogni messaggio (`clean`) e lo consegna solo a chi può leggerlo (`sees`); il tabellone non riceve nulla. Sullo stesso dispositivo la chat segue la nazione di turno. I messaggi passano in chiaro dal dispositivo che ospita: l'interfaccia non li mostra all'avversario, ma un'app modificata potrebbe leggerli.

## Tabellone sulla TV
Mostra mappa, ordine di turno, morale, eventi, battaglie e chi sta ancora decidendo. Non riceve mai ordini, offerte, posture prima dello scontro, risorse o produzione.
- **AirPlay o cavo dall'iPhone**: «Duplica schermo» fa comparire il tabellone al posto dello schermo del telefono. Fino a iOS 26 la scena esterna si collega da sola; da iOS 27 va richiesta con `UISceneAccessory`, codice attivo solo compilando con l'SDK 27 (`SDK_IOS27` nel progetto).
- **Computer**: finestra separata da trascinare sulla TV.
- **Altro dispositivo**: «Unisciti a una partita», poi «Il tabellone».

Stato delle verifiche: la parte web è provata con quattro schermi reali nel browser. Il codice Swift ha superato il controllo dei tipi con dichiarazioni sostitutive di UIKit, WebKit, MultipeerConnectivity e Capacitor, ma non è mai stato compilato con Xcode né provato su iPhone o TV.

## Programma atomico

| Regola | Valore |
|---|---|
| Laboratorio iniziale | USA, URSS, Germania; altri 7 risorse |
| Ricerca | 1 risorsa, 10+ su d12, 4 successi, massimo 4 tentativi per round |
| Laboratorio catturato | 2 tiri gratuiti per ogni fase del nemico |
| Reattore | 6 risorse, 2 round; catturato: 2 tiri e metà scorte |
| Acqua pesante | 4 risorse, 1 round; Norvegia e Ucraina |
| Bomba | 2 risorse, 3 uranio, 3 acqua pesante, reattore integro |
| Bersaglio | truppe (4d12, 1–8), fabbrica (6d6, danni divisi per 4) o un impianto |
| Contaminazione | −1 a resa e capacità, permanente |
| Limiti | niente truppe amiche; Alleati solo sulla madrepatria nemica |
| B-29 | 6 risorse, raggio 3, attacco 5 e difesa 2; con «Ricerca» richiede Bombardieri pesanti, altrimenti dal round 3 |
| Fine partita | chi ha miniera, impianto, reattore e ricerca completa conta una città in più (1939 e 1946) |
| Giappone | programma proprio solo nello scenario Pacifico |

Uranio anche in Asia Centrale e, nel Pacifico, sulla costa ovest; +4 stress al bersaglio; programma americano già a metà nel Pacifico; carichi affondati con 1–4 su d12.

## Alto comando e scenario 1943
Quartieri generali, truppe scelte (un solo tipo con limiti per nazione, senza nomi né simboli delle SS), cacciacarri, corvette di scorta, super corazzate, produzione avanzata, guerra totale, industria pesante, fabbriche sotterranee, branchi di lupi, difesa della patria, coscrizione sovietica, mobilitazione sovietica (1939), cantieri del Pacifico, vittoria economica (1942 e 1943).

### Trasporti
`trasporti.js`, categoria `T`: in mare le truppe viaggiano solo su navi `tra`. Una nave porta 2 fanterie, oppure 1 fanteria e 1 mezzo pesante; costa 1 risorsa di ogni tipo, non combatte e senza scorta affonda.
Le navi di partenza sono in `INIZIO`, più quelle che servono a chi inizia già in mare; `salpa` le mette in campo e le aggiunge anche ai salvataggi vecchi (`g.nv`).
Le navi vuote entro 2 mari raggiungono da sole chi si imbarca, senza un ordine. Una nave carica si muove insieme alle truppe. Dopo lo sbarco la nave resta in mare.
L'IA riduce i carichi ai posti disponibili, richiama le navi lontane e in produzione ne compra al massimo 2 a round, quante ne mancano nel piano rifatto in quel momento.
Equilibrio rimisurato dopo questa regola, IA contro IA, 120-240 partite per caso con regole e carte attive: 1943 dadi colorati 51% all'Asse, Pacifico 53-55%, 1946 48% (dadi colorati), 1914 a sei facce 45%, Corea 52-55%. Il 1942 a sei facce con le carte resta sfavorevole all'Asse (31%, era 33%). `RITOCCHI` corregge le navi di partenza secondo i dadi; i punti di partenza della serata breve sono stati ritarati.

### Puntata iniziale ed equilibrio
Rinforzi di partenza scelti per scenario, dadi e regole attive, mostrati nel menu. Definiti in `bid` dentro `modes.js`. Nel 1939 la produzione avanzata dell'Asse è ridotta.
Vittorie dell'Asse sulle partite con un vincitore (nel 1946: del blocco orientale), IA contro IA, 50–200 partite per caso (margine circa 7–14 punti; ultima riga 240–480, margine 5–7). C = dadi colorati, 6 = classico a sei facce.

| Regole attive | 1939 C | 1939 6 | 1942 C | 1942 6 | 1943 C | 1943 6 | 1946 C | 1946 6 | Oriente C | Oriente 6 | Pacifico C | Pacifico 6 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Nessuna | 48% | 60% | 47% | 51% | 43% | 53% | 52% | 56% | 53% | 46% | 59% | 51% |
| Alto comando | 53% | 45% | 48% | 53% | 51% | 46% | 46% | 61% | 61% | 46% | 58% | 50% |
| Unità e vantaggi | 60% | 57% | 43% | 55% | 45% | 45% | 47% | 51% | 53% | 60% | 57% | 58% |
| Tutte tranne l'atomico | 46% | 52% | 56% | 53% | 56% | 47% | 41% | 52% | 43% | 43% | 52% | 47% |

Non ritarati: programma atomico attivo e obiettivi «Capitali», «Economia» e «6 round».

### Difesa della capitale (IA)
`GUARD` in `ai.js`: ogni ordine terrestre in partenza dalla capitale lascia una riserva pari a metà della forza nemica che può raggiungerla (sfondamenti e aerei compresi); se la difesa è inferiore a quella forza, le regioni vicine accorrono prima di attaccare altrove.
Mosca caduta entro il round 4, 1942 con unità speciali e vantaggi, 100 partite: da 81 a 3 con i dadi colorati, da 23 a 12 nel classico.

Riparazione industrie: 9 ferro per togliere 1 bomba, una per round.

## Menu, carriera e materiali per il negozio

- `www/js/copertina.js` è la copertina: sette raggi, uno per nazione, e i sette comandanti. Lo stesso disegno serve per introduzione, menu, icona, avvio e App Store. Al centro c'è l'ultimo comandante scelto.
- `www/js/casa.js` contiene introduzione, menu principale, comandanti, carriera, amici, impara, impostazioni e riconoscimenti.
- `www/js/carriera.js` contiene i nove gradi, le onorificenze (`MED`) e i punti gloria. Tutto resta sul dispositivo.
- `www/js/premi/` contiene medaglie, trofei ed equipaggiamento:
  - `premi.js`: metalli delle medaglie (bronzo, argento, oro: per le battaglie contano le difficoltà vinte), 22 trofei (`TROFEI`) e i premi che aprono (`CORREDO`). I premi aperti si ricavano sempre dalla carriera, non si salvano; si salva solo la scelta (`settefronti.corredo`). Le vittorie registrate prima di questa versione valgono come Veterano;
  - `medaglie.js` e `aspetti.js`: disegni di medaglie, dadi, mimetiche, cornici e sfondi; `pagina.js` e `bacheca.css`: Carriera, Equipaggiamento, astuccio;
  - `addosso.js`: che cosa si vede su questo schermo. Non viaggia mai in rete, la TV resta classica, la mimetica si spegne con i colori facili o i simboli NATO. Un premio cambia solo l'aspetto; il dado a segno è sempre quello rosso classico;
  - chi ospita registra solo le proprie nazioni (`mie` in `ui.js`), ogni ospite le sue. Prove: `test/carriera.test.mjs`, `test/ospite.test.mjs`, `test/serata.mjs`.
- `node tools/icons.mjs` ridisegna icone e schermata di avvio, `node tools/vetrina.mjs it` le schermate per l'App Store, `node tools/filmato.mjs it` il filmato (serve ffmpeg). I risultati stanno in `negozio/`, i testi pronti in `negozio/testi.md`.
- `node test/casa.mjs` percorre tutte le schermate fuori dalla partita.

## Teatri: Vietnam, Corea, Grande Guerra, Guerra fredda
Ogni guerra ha mappa, nazioni, comandanti, insegne, unità, eventi, scoperte, obiettivi e regole proprie. Mappe, valori e testi sono originali.

- `tools/teatri/*.mjs`: definizione delle mappe (dati geografici Natural Earth, pubblico dominio; per la Normandia vedi sotto). `npm run mappe` le rigenera, poi `node tools/rails.mjs vn|kr|gg|gf` ricalcola le ferrovie.
- `www/js/teatri.js`: nazioni, nomi delle unità, eventi, scoperte e vantaggi. `guerre.js`: scenari e obiettivi. `regole.js`: trincee, sentiero di Ho Chi Minh, volontari cinesi, allarme atomico. `comandanti.js`: comandanti e ritratti. `vesti.js`: figure e icone d'epoca.
- `EPOCHE` in `www/js/modes.js`: le epoche del menu (Gioca, epoca, mappa, preparazione). Uno scenario nuovo va aggiunto a una sola epoca, in ordine di data: una prova lo controlla. L'inquadratura della miniatura sta in `QU` in `www/js/casa.js`. Chi arriva da «Comandanti», dalla lezione o alla prima partita va dritto alla preparazione.
- `setScenario(id)` cambia teatro: gli elenchi `IDS`, `ORDER`, `VC` di `data.js` valgono sempre per la mappa in uso.
- Prove: `test/teatri.test.mjs` (dati e regole) e `node test/teatri.mjs [cartella] [lingua]` (nel browser, tabellone compreso).
- Note storiche dei comandanti reali; battute e abilità inventate.

## Normandia 1944: una battaglia sola

Primo scenario che racconta una battaglia invece di una guerra: 35 zone di terra (33 in Normandia, 2 porti inglesi) e 5 mari, con le stesse regole, costi e dadi degli altri.

- Mappa: `tools/teatri/no.mjs` raggruppa i comuni di `tools/teatri/comuni.json.gz` (IGN Admin Express 2018, Licence Ouverte 2.0). `node tools/mappe.mjs no && node tools/rails.mjs no` la rigenera. La costa inglese è un riquadro fuori scala; il suo bordo alto deve restare sopra la mappa, altrimenti nasce una striscia di mare che tocca entrambi i porti (c'è un test).
- Disegno: `www/js/carta.js`, solo per questo teatro. Fiumi e paludi in `mappe/no-terra.js`, ombre leggere delle colline in `img-no.webp` (quote dai Terrain Tiles di Mapzen). La luce dell'alba c'è nel primo round; crateri e fumo nascono dalle battaglie vere (`g.sp.cr`).
- Regole proprie (`regole.js`): sorpresa (4 ordini tedeschi nel round 1), batterie costiere (-4 dadi sbarcando a Cherbourg, Deauville, Le Havre), riserve corazzate (round 2-4), porti artificiali (dal round 3). La Germania non imbarca truppe (`asciutta` in `teatri.js`).
- `tempo:'AX'` nello scenario: con la vittoria a obiettivi, se gli Alleati non finiscono entro il round 10 vince chi difende.
- Equilibrio IA contro IA, vittorie dell'Asse su 200 partite per caso, con 0, 2, 4 e tutte le regole: dadi con i numeri 53, 40, 43, 44% (città) e 52, 46, 48, 49% (obiettivi); dadi colorati 50, 54, 57, 57% e 44, 50, 57, 53%. I rinforzi iniziali (`bid`) dipendono da quante regole sono accese.

## Guerra d'inverno: 1939

Guerra a pacchetto (`www/js/pacchi/inverno/`, id `inverno`, epoca `ww`, senza `era`): 38 territori, 5 mari, 4 nazioni, 24 carte. Unione Sovietica (Fronte di Leningrado, Armate della Carelia) contro Finlandia (Armata dell'Istmo, Gruppo del Nord). Svezia, Norvegia ed Estonia sono sfondo. Confini finlandesi del 1939, Petsamo e Carelia comprese, disegnati in `CONFINE` di `tools/teatri/inverno.mjs`; la lente `LENTE` ingrandisce l'istmo e `taglia` ne fa le zone. Ferrovie vere, 46 tratte; i territori di foresta hanno `isl:2`, senza binari.

- Linea Mannerheim (`LINEA`: Summa, Muolaa, Taipale): +4 dadi a chi la difende. Ogni attacco sovietico con almeno 3 artiglierie ne toglie 1 per sempre (`g.sp.lin`); un settore conquistato è distrutto.
- Colonne nella foresta (`FORESTA`, 7 territori): il gancio `bonus` toglie dalla battaglia le unità sovietiche di terra oltre la quinta. Restano nel territorio, senza dadi e senza perdite, e la Finlandia lancia 2 dadi in più.
- Strade di ghiaccio (`PISTE`, 4 coppie): dal round 4, con i ganci `gallerie` e `largaGalleria`, 4 unità per ordine per tutti. Chi attacca solo da lì lancia 2 dadi in meno.
- Quanto scattano, su 40 partite (d6 a città con tutte le regole / dadi colorati a città / d6 a capitali): una breccia con l'artiglieria 58, 30, 60%; un settore distrutto 90, 100, 95%; una colonna spezzata 83, 85, 70%.
- Ghiaccio: `peso` invoglia i sovietici ad attaccare anche dal ghiaccio, di più se un altro ordine arriva già da terra (`appoggio`), perché allora non si perdono dadi. Almeno un attacco dal ghiaccio nel 78, 67, 82 e 75% di 60 partite (numeri a città e a capitali, colorati a città e a capitali); prima 53, 43, 48 e 45%. Bersagli più frequenti: Kotka, Käkisalmi, Viipuri.
- Vittoria: 12 città chiave i sovietici, 15 i finlandesi; oppure Viipuri, Käkisalmi e Sortavala (i territori ceduti con la pace di Mosca) contro Petrozavodsk e Murmansk. Dopo 9 round i sovietici vincono con almeno 10 città, altrimenti vince la Finlandia, che quindi vince quasi sempre resistendo.
- Equilibrio IA contro IA, vittorie sovietiche su 200 partite per caso, con 0, 2, 2b, 4 e tutte le regole: dadi con i numeri 48, 44, 48, 47, 48% (città) e 47, 53, 57, 46, 46% (capitali); dadi colorati 49, 56, 56, 44, 48% e 47, 49, 47, 43, 55%. Nessuna partita senza vincitore; durata media 7,4–8,8 round. L’evento del gelo toglie 3 dadi ai sovietici: per questo i `bid` guardano `m.ev`.
- Partita in una sera: base 28 (dadi con i numeri) e 21 (colorati), perché i sovietici partono molto avanti. Con 0, 2, 4 e tutte le regole vincono il 53, 49, 46, 49% e il 44, 49, 47, 43% di 200 partite.
- Figure nuove: `sciatore`, `fante_neve` e `controcarro`, usabili dalle guerre moderne. `teatro.neve` dà la neve a ogni battaglia di terra. Le coccarde finlandesi sono bianche e azzurre: la svastica storica degli aerei non compare.
- Prove: `test/regole-inverno.test.mjs`.

## Stalingrado 1942: la sacca

40 zone di terra, nessun mare, 4 comandanti. Le regole valgono solo qui (`th:'st'`); con le altre mappe le partite restano identiche.

- Mappa: `python3 tools/teatri/terreno.py st <cartella quote> <cartella Natural Earth>` legge `st-terreno.json` (fiumi, boschi, linee, semi delle zone, ingrandimento locale della città) e scrive `st-zone.json`, `mappe/st-terra.js` e `img-st.webp`; poi `node tools/mappe.mjs st && node tools/rails.mjs st`. Serve per ogni battaglia nuova. `carta.js` disegna ogni battaglia elencata in `TERRE`.
- Le sigle dei territori non si possono ripetere tra le mappe, quelle delle carte nemmeno: due prove lo controllano.
- Accerchiamento (`regole.js`: `sacca`, `chiuso`, `fame`): i territori dell'Asse senza collegamento via terra con Tacinskaja, Morozovsk o Kotel'nikovo non rendono, non producono e difendono con 1 dado in meno per round, fino a 3. Sulla mappa sono più scuri.
- Ponte aereo (`ponteAereo`), sorpresa nel round 1, colonna di soccorso nei round 4 e 5.
- IA: `pregio` aumenta il valore dei territori che aprono o chiudono la sacca; `presidio` impedisce alla Germania di svuotare la città.
- Con gli obiettivi vince l'Unione Sovietica se prende Kalač, Stalingrado e le Fabbriche entro il round 10, altrimenti l'Asse (`tempo:'AX'`).
- Equilibrio IA contro IA, vittorie dell'Asse con 0, 2, 4 e tutte le regole: dadi con i numeri 50, 56, 55, 58% (città) e 40, 48, 52, 55% (obiettivi), su 200 partite per caso; dadi colorati 44, 49, 44, 54% e 48, 56, 41, 46%, su 100. La sacca si chiude in circa 9 partite su 10.

## Caporetto e il Piave 1917: lo sfondamento e il fiume

44 zone di terra e 2 mari, 4 comandanti, stesse unità della Grande Guerra senza carri, dirigibili e sommergibili. Le regole valgono solo qui (`th:'cp'`).

- Sfondamento (`varco`): nel round 1 la Germania attacca Caporetto, Bainsizza e Gemona con 3 dadi in più.
- Ritirata (`RITIRATA`): nei round 1, 2 e 3 Italia e Terza Armata hanno 2 ordini in più. Non serve un movimento speciale: i treni portano già ovunque in terra amica.
- Linea del Piave (`RIVA`, `guado`): 3 dadi in meno a chi attacca passando il fiume, nei due sensi, finché il suo schieramento non ha un territorio confinante sulla stessa riva.
- Rinforzi inglesi e francesi nei round 4 e 5 a Padova e a Vicenza.
- IA: `peso` corregge la stima degli attacchi con fiume e sfondamento; nei primi 3 round gli italiani in pericolo si sganciano verso il Piave e lasciano una retroguardia.
- Con gli obiettivi vincono gli Imperi centrali se prendono Treviso e Venezia entro il round 10, altrimenti l'Italia (`tempo:'AL'`).
- Equilibrio IA contro IA, vittorie degli Imperi centrali su 200 partite per caso, con 0, 2, 4 e tutte le regole: dadi con i numeri 50, 57, 52, 50% (città) e 50, 55, 51, 50% (obiettivi); dadi colorati 53, 57, 55, 55% e 48, 51, 44, 45%. Udine cade di solito tra il round 2 e il 3, il Piave si raggiunge verso il 4.

## Falkland/Malvine 1982: la flotta, i jet e le isole

31 zone di terra in gioco e 11 mari (il Cile è grigio, fuori dal gioco), 4 comandanti, unità della guerra fredda senza carri armati, corazzate e bombardamento a tappeto. Le regole valgono solo qui (`th:'fa'`). La costa argentina, l'Isola Ascensione e la Georgia del Sud sono riquadri con le coste vere, più vicini del vero (`riquadri` in `fa-terreno.json`): contano le zone di mare, non le distanze disegnate.

- Missili contro le navi (`g.sp.mis`, 4 all'inizio): 4 dadi in più in una battaglia navale con almeno un caccia o cacciabombardiere dell'Aviazione argentina. Se ne consuma uno per battaglia (`dopo`).
- Aerei al limite: i jet argentini tornano sempre sulla costa (`pista`); nelle battaglie di terra a cui partecipano, l'Argentina lancia 2 dadi in meno.
- Rifornimento in volo (`serbatoi`): Aviazione argentina e Flotta britannica volano fino a 3 regioni, altrimenti dalla costa non si raggiungerebbero lo stretto e le acque a nord-est.
- Testa di sbarco (`g.sp.tds`): 4 dadi in più al primo sbarco britannico contro non più di 2 unità di terra.
- Blocco navale (`blocco`): navi britanniche e nessuna argentina davanti a Stanley dimezzano i rifornimenti dell'Argentina.
- Basi lontane (`RETRO`, `fuoriTiro`): non si possono attaccare. Niente ferrovie: `rails.mjs` lascia vuota la rete e `railReach` non dà nulla.
- IA: l'aviazione cerca prima le navi con le truppe a bordo; la flotta sta lontana dalla costa (`aria`) e cerca il blocco; gli sbarchi si aprono su più spiagge.
- Con gli obiettivi il Regno Unito vince se tiene Stanley e Goose Green insieme entro il round 10, altrimenti l'Argentina (`tempo:'AX'`). I rinforzi iniziali possono dipendere dalla vittoria scelta (`vic` passato a `bids`).
- Equilibrio IA contro IA, vittorie dell'Argentina su 350 partite per caso, con 0, 2, 4 e tutte le regole: dadi con i numeri 43, 55, 51, 55% (città) e 48, 51, 51, 53% (obiettivi); dadi colorati 50, 56, 52, 52% e 51, 53, 47, 54%.

## El Alamein 1942: petrolio, mine e una sola porta

34 zone di terra e 2 mari, 4 comandanti, 24 carte. La Depressione di Qattara è disegnata ma non si gioca (`depressione` in `al-terreno.json`, zona `oqat` esclusa in `al.mjs`); il nome e le mine sulla mappa vengono da `scritte` e `mine` in `al-terra.js`. Le regole valgono solo qui (`th:'al'`).

- Poco petrolio (`magra`): nei round pari l'Asse riceve metà del petrolio. Una nazione dell'Asse senza petrolio (`asciutti`) attacca con 2 dadi in meno se usa corazzati.
- Campi minati (`MINE`, `minato`): 9 zone del fronte tolgono 3 dadi a chi attacca con meno di 2 artiglierie. La carta degli sminatori li annulla per gli Alleati in un round (`g.sp.sm`).
- Carri Sherman: 2 corazzati inglesi nei round 3 e 4.
- IA: `verso` e `foga` spingono l'Asse verso Alessandria, `peso` tiene conto delle mine. Sulle altre mappe valgono 0 e 1, quindi non cambia nulla.
- Con gli obiettivi l'Asse vince se prende Alessandria entro il round 10, gli Alleati se prendono El Daba e Fuka; a tempo scaduto vincono gli Alleati (`tempo:'AL'`).
- Equilibrio IA contro IA, vittorie dell'Asse su 200 partite per caso, con 0, 2, 4 e tutte le regole: dadi con i numeri 52, 55, 48, 48% (città) e 44, 51, 53, 53% (obiettivi); dadi colorati 50, 57, 49, 53% e 52, 40, 48, 53%.

## Sicilia 1943: la corsa, lo stretto e il vulcano

42 zone di terra e 11 mari, 4 comandanti, 24 carte. Le regole valgono solo qui (`th:'si'`).

- Corsa a Messina (`corsa`, `PORTE`): il primo alleato che prende Milazzo o Taormina riceve 2 corazzati (`g.sp.por`), il primo a Messina 4 risorse di ogni tipo e 3 medaglie (`g.sp.mes`).
- Lo stretto (`traghetto`, `inSalvo`): dal round `DAL` ogni nazione dell'Asse manda in salvo fino a `POSTI` unità a round da Messina a Villa San Giovanni. Le unità escono dal gioco e si contano in `g.sp.sal`; ogni `QUOTA` la battaglia finisce un round prima (`sconto`, al massimo 2; vedi `lastRound` in `engine.js`). Le navi alleate nello stretto, senza navi dell'Asse, fermano i traghetti.
- Etna e Ponte di Primosole (`ASPRE`, `aspro`): 3 dadi in meno a chi attacca. La carta dei muli li annulla per gli Alleati in un round (`g.sp.via`).
- Tunisi, Malta e la Calabria non si attaccano (`LONTANE`).
- IA: gli Alleati sbarcano su più spiagge, dal round 3 cercano di chiudere lo stretto con la flotta e verso la fine rischiano di più attorno a Messina (`foga`); l'Asse traghetta quando a Messina ha truppe in più, o quando la città è perduta.
- Con gli obiettivi gli Alleati vincono se prendono Messina, l'Asse se la tiene fino alla fine. Con le città chiave l'Asse vince se alla fine ne ha almeno 2 su 7.
- Rinforzi iniziali: `SIC` in `guerre.js` dà un livello per dadi, vittoria e regole accese. Sopra zero arrivano rinforzi all'Asse, sotto zero agli Alleati (`PASSI`).
- Equilibrio IA contro IA, vittorie dell'Asse su 100 partite per caso, con 0, 2, 3, 4 e tutte le regole: dadi con i numeri 54, 52, 52, 56, 52% (città) e 52, 60, 58, 50, 40% (obiettivi); dadi colorati 53, 47, 61, 57, 49% e 51, 53, 60, 47, 56%.

## Fantasy: le Terre di Aurenda

La prima guerra a pacchetto (`www/js/pacchi/fantasy/`, id ed epoca `fantasy`): un mondo inventato con 40 territori e 6 mari, 5 popoli, 30 carte. Corona di Cenere (Orchi, Ombre) contro Patto dell'Alba (Elfi, Nani, Uomini); il Monte Sopito e la città di Mezzaluna sono neutrali e tutti li vogliono. La mappa nasce da `tools/teatri/fantasy-terreno.json` con quote generate da `libera.py`: niente dati geografici veri.

- Drago antico: dal round 4 chi tiene il Monte Sopito brucia 2 unità di terra nemiche a ogni round, nel territorio più difeso entro 2 dal monte. La mappa avverte dove colpirà.
- Notte lunga: round 3, 6 e 9, +2 dadi alla Corona di Cenere in attacco. La carta «Eclissi» la porta in un altro round.
- Foreste antiche: 5 territori elfici danno +3 dadi a chi difende per il Patto; un drago tra gli attaccanti le brucia per sempre (`g.sp.arse`), la carta «Il bosco ricresce» le riporta.
- Vie sotto la montagna: i Nani passano fra 4 miniere, due in casa e due nemiche, con 4 unità per ordine.
- IA: `preda` e `pregio` la mandano sul monte e su Mezzaluna, `peso` le fa contare la foresta, `foga` la spinge di notte, `presidio` tiene il monte e le miniere.
- Vittoria: 9 città chiave su 12, oppure Monte Sopito più Martelfondo (Corona) o Bocca di Brace (Patto); dopo 10 round vince chi ha guadagnato più valore strategico.
- Equilibrio IA contro IA, vittorie della Corona su 200 partite per caso, con 0, 2, 4 e tutte le regole: dadi con i numeri 43, 55, 54, 56% (città) e 50, 55, 57, 52% (capitali); dadi colorati 54, 54, 52, 48% e 53, 52, 49, 49%.
- Partita in una sera: base 4 (comandanti +4, tecnologie ed eventi +1) e 11 (tecnologie e unità −1). Con 0, 2, 2b, 4 e tutte le regole la Corona vince il 53, 51, 53, 52, 49% (dadi con i numeri) e il 55, 50, 55, 55, 49% (colorati) di 200 partite; prima fino al 65%.
- Prove: `test/regole-fantasy.test.mjs`.

## Roma contro Cartagine

La seconda guerra punica dal 218 a.C. (`www/js/pacchi/roma/`, era `antica`): 42 territori e 11 mari, dalla Lusitania alla Macedonia, 5 nazioni, 30 carte. Cartagine, Barca e Galli contro Roma e Scipioni; Lusitania, Celtiberia, Siga e Macedonia sono neutrali. La mappa nasce dalle province di Natural Earth in `tools/teatri/roma.mjs`.

- Alpi, dei Barca all'inizio: `isl:2`, cioè terraferma senza strade. Dal round 2 chi è lassù perde 1 unità ogni 3; chi attacca scendendo lancia +3 dadi. La carta «Fuoco e aceto sulla roccia» ferma la neve per un round.
- Alleati incerti (`g.sp.fid`, da 0 a 3, parte da 2): in Italia e in Sicilia una sconfitta romana con almeno 2 unità toglie 1, una vittoria lo rende. A zero la città del sud meno presidiata passa ad Annibale con 2 fanterie, la guarnigione si ritira e la fiducia torna a 2. Con 4 unità una città non cambia campo.
- Cavalleria numida: chi tiene Cirta ha +2 dadi se ha più cavalleria. Tra IA vale quasi sempre per Cartagine: i Romani prendono Cirta di rado.
- IA: `pregio` e `presidio` per Cirta e le città del sud, `verso` e `peso` la fanno scendere dalle Alpi, `foga` la spinge sulle città italiane.
- Sbarchi: il campo `sbarchi` manda le truppe cartaginesi ferme in Africa a Lilibeo, in Sardegna e a Messana, e dal round 4 i Romani in Africa. Su 100 partite con i dadi con i numeri e 60 con i colorati: Roma sbarca in Africa nel 83–95% delle partite (prima 20–35%) e vi tiene almeno un territorio nel 28–56% (prima 10–27%), ma Cartagine cade solo nello 0–5%. Cartagine sbarca fuori dall’Africa 29–33 unità a partita (prima 15–22); al round 10, a città con i dadi con i numeri, gliene restano in Africa 26 in media (prima 60).
- Quante volte scattano, 40 partite tra IA: neve 55, scontri con discesa dalle Alpi in quasi tutte, sconfitte romane 143 e vittorie 96, città che cambiano campo 19 (una partita su due).
- Vittoria: 12 città chiave su 16, o 10 a Cartagine dopo 10 round; con «capitali» Cartagine vuole Roma oppure due tra Piacenza, Arezzo, Capua, Taranto e Siracusa, i Romani Cartagine oppure Nuova Cartagine, Sagunto e Cirta.
- Equilibrio tra IA, rimisurato con gli sbarchi, vittorie di Cartagine su 200 partite per caso, con 0, 2, 2b, 4 e tutte le regole: dadi con i numeri 51, 55, 51, 57, 49% (città) e 56, 54, 58, 58, 53% (capitali); dadi colorati 49, 55, 46, 53, 52% e 54, 58, 57, 54, 48%. Nessuna partita senza vincitore. Gli sbarchi aiutano Cartagine, soprattutto con i dadi colorati: i `bid` rinforzano Lilibeo, Siracusa e Piacenza. Prima delle due correzioni sette casi erano fuori dalla fascia, dal 30 al 71%.
- Debolezza nota dell’IA: in Africa resta comunque una grossa guarnigione cartaginese, e lo sbarco romano di rado arriva a prendere la capitale.
- Partita in una sera: base 12 (carte +4, eventi −2, vantaggi −1) e 16 (carte e tecnologie +2, comandanti e obiettivi −2). Con 0, 2, 2b, 4 e tutte le regole Cartagine vince il 47, 46, 46, 51, 54% e il 54, 53, 51, 52, 53% di 200 partite.
- Prove: `test/regole-roma.test.mjs`. Le parole dell'era in inglese e spagnolo stanno in `tools/lingue/ere/antica.mjs` e all'inizio di `testi-roma.txt`; valgono anche per le altre guerre antiche.

## Alessandro Magno: l'Asia del 334 a.C.

Pacchetto `www/js/pacchi/alessandro/` (id `alessandro`, era `antica`, epoca `antichita`): 42 territori, 8 mari, 5 nazioni, 30 carte. Macedonia e Lega greca contro Persia, Satrapi e India. La mappa (`tools/teatri/alessandro.mjs`, `FINI=1`) va dalla Macedonia all'Indo con una proiezione propria: i gradi sono più larghi a ovest, così Egeo e Asia Minore restano leggibili. Le strade esistono solo in Macedonia e Grecia e lungo la Via Regia, da Sardi a Susa; altrove `isl:2`. `cl:'des'` serve solo ai fondali: deserto in Egitto e in Asia, verde in Grecia e in Asia Minore.

- Il re in persona: Alessandro è dove la Macedonia ha più cavalleria pesante, da 2 squadroni in su. Una battaglia a round con +3 dadi; se la perde, +2 stress e fermo per tutto il round dopo (`g.sp.fer`, `g.sp.usa`).
- Le capitali: chi strappa al nemico Pella, Sardi, Menfi, Babilonia, Susa, Persepoli o Battra prende 6 denaro una volta sola (`g.sp.tes`); al round dopo passano a lui i territori nemici confinanti con meno di 2 unità, se la capitale è ancora sua (`g.sp.resa`).
- I porti: per ogni porto perduto tra Alicarnasso, Cipro e Tiro la flotta persiana ha 1 dado in meno nei sei mari a ovest; senza porti 2 navi a round tornano a casa.
- IA: nella vittoria a città (`vasta`) la Lega segue `VIA`: Gordio, Cilicia, Tapsaco, Babilonia, poi Susa, Persepoli, Ecbatana e le satrapie dell’est (`mira`, `tappa`), con più valore e meno prudenza sulla strada; i Persiani si radunano a Tapsaco e a Babilonia invece che in Armenia. Con «capitali» e nella serata restano i pesi di prima: lì prendere una capitale chiude la partita. `peso` tiene conto del re, `presidio` tiene truppe nei porti e nelle capitali, `preda` lascia Taxila all’India.
- La marcia, 200 partite a città per caso: Babilonia cade nel 43–55% delle partite con i dadi con i numeri e nel 27–37% con i colorati (prima 5–13 e 0–5%, su 40 partite); almeno una tra Susa, Persepoli ed Ecbatana nel 30–38% e nel 16–30% (prima 0–5%); Menfi nel 40–57%. Fino a Battria e all’India l’IA non arriva quasi mai (0–1%): in 10 round manca il tempo.
- Vittoria: 12 città chiave la Macedonia, 15 la Persia; dopo 10 round la Macedonia vince con almeno 9. Con «capitali»: una tra Menfi, Babilonia, Susa e Persepoli, contro Pella oppure Atene e Mitilene.
- Equilibrio tra IA, vittorie della Macedonia su 200 partite per caso, con 0, 2, 2b, 4 e tutte le regole: dadi con i numeri 46, 47, 55, 47, 47% (città) e 50, 55, 48, 51, 45% (capitali); dadi colorati 53, 46, 51, 51, 58% e 43, 47, 55, 46, 48%. Nessuna partita senza vincitore, durata media 8,9–10 round. Per arrivare fino a Babilonia nella vittoria a città la Lega riceve una puntata più grande: 10–22 unità con i numeri, 41–57 con i colorati.
- Partita in una sera: base 20 (obiettivi +1, carte −1) e 21 (comandanti +1, carte −1), più due puntate che valgono solo lì. Con i dadi colorati un punto sposta fino a 35 partite su 100, perché molte finiscono pari. Con 0, 2, 2b, 4 e tutte le regole, 200 partite: 51, 58, 51, 55, 52% e 53, 55, 56, 55, 46%.
- Prove: `test/regole-alessandro.test.mjs`.

## Atene contro Sparta: la Grecia del 431 a.C.

Pacchetto `www/js/pacchi/grecia/` (id `grecia`, era `antica`, epoca `antichita`): 42 territori, 11 mari, 5 nazioni, 30 carte. Lega del Peloponneso (Sparta, Corinto, Tebe) contro Lega di Delo (Atene, alleati delle isole). La mappa (`tools/teatri/grecia.mjs`, `FINI=1`) va dalla Sicilia orientale alla Propontide; la Sicilia è avvicinata nell'angolo in basso a sinistra. Epidamno è `isl:2`. Neutrali: Argo, Etolia, Epiro, Macedonia, Melo e le tre terre del Gran Re (Dascilio, Sardi, Caria).

- Lunghe Mura (`fuoriTiro`): la Lega del Peloponneso non può attaccare Atene. All'inizio di ogni round si guarda il Golfo Saronico: se ci sono navi nemiche, e non meno di quelle della Lega di Delo, `g.sp.ass` vale 1 e per quel round la città si può attaccare.
- Strada del grano: `GRANO` (Bisanzio, Ellesponto) e `ROTTA` (Propontide, Mare di Tracia, Egeo, Golfo Saronico). Se un anello è rotto Atene riceve 2 stress, altrimenti 3 provviste. `rotto(g)` dice dove.
- Oro del Gran Re: dal round 3 chi ha meno navi da guerra riceve 3 denaro e 1 trireme (`CANTIERI`: dove approda). Chi conquista una terra persiana lo perde per sempre (`g.sp.off`).
- IA: `rotta` manda le flotte nel Golfo Saronico e sulla via del grano, `foga` spinge su Atene solo sotto assedio, `presidio` tiene Atene e gli Stretti, `preda` lascia Melo alla Lega di Delo.
- Quante volte scattano, 40 partite tra IA (dadi con i numeri, città, nessuna regola): assedi 16, round di fame 37 contro 359 di pane, oro 277 volte al Peloponneso e 14 ad Atene.
- Vittoria: 12 città chiave il Peloponneso, 16 la Lega di Delo; dopo 10 round conta chi ha guadagnato di più. Con «capitali»: Atene, oppure due tra Bisanzio, Anfipoli, Corcira e Lesbo; Sparta, oppure due tra Corinto, Tebe, Siracusa e Megara.
- Equilibrio tra IA, vittorie del Peloponneso su 200 partite per caso, con 0, 2, 2b, 4 e tutte le regole: dadi con i numeri 55, 46, 48, 52, 56% (città) e 56, 48, 54, 52, 46% (capitali); dadi colorati 47, 44, 49, 57, 46% e 45, 48, 55, 54, 50%. Nessuna partita senza vincitore, durata media 8,8–9,8 round. I cinque casi più lontani dal 50%, rifatti con 600 partite: tra 45 e 56%. Attenzione: poche fanterie in Eubea o in Attica spostano il risultato di 20 punti; per ritoccare usare la Tessaglia.
- Partita in una sera: base −6 (carte +5, eventi −2, comandanti −1) e −4. Con 0, 2, 2b, 4 e tutte le regole il Peloponneso vince il 53, 56, 46, 53, 54% di 200 partite con i dadi con i numeri; con i colorati, non toccati, il 53, 43, 49, 50, 43%.
- Figure nuove dell'era, utili anche ad altre guerre antiche: `spartano`, `peltasta`, `trirpes`. In `fondali.js` il monumento `monte` ha il portale solo nella scena `giappone`.
- Prove: `test/regole-grecia.test.mjs`.

## Giappone dei samurai: 1600

Pacchetto `www/js/pacchi/samurai/` (id `samurai`, era `medio`, epoca `medioevo`): 40 province e 11 mari, 5 clan, 30 carte. Esercito dell'Ovest (Toyotomi, Mori, Shimazu) contro Esercito dell'Est (Tokugawa, Date). La mappa nasce da `tools/teatri/samurai.mjs` con `FINI=1`: la proiezione segue l'arco del Giappone e lo raddrizza, e una lente allarga la zona fra Omi e Owari. Le province sono semplificate: Ueda è staccata da Shinano, Kaga comprende Noto ed Etchu, Mino comprende Hida.

- Onore e tradimenti: un grande castello preso, o un assalto respinto da un grande castello, vale 1 punto (`g.sp.on`). All'inizio dei round 3, 5, 7 e 9 lo schieramento con meno onore perde il clan incerto con meno truppe, se ha meno di 4 unità di terra e non è in battaglia. Clan incerti: Kobayakawa (Chikuzen), Kikkawa (Izumo), Wakisaka (Awa), Maeda (Kaga), Satake (Hitachi), Kuki (Ise).
- Grandi castelli: in 10 province chi difende ha +4 dadi al primo assalto, +2 al secondo, poi nulla. Un round senza assalti ripara le mura (`g.sp.mura`).
- Strada del Tokaido: da Musashi a Yamashiro fino a 4 unità per ordine avanzano di 2 tappe, se quella in mezzo è amica e libera (`gallerie`).
- IA: `peso` le fa contare le mura, `pregio` la manda sui castelli, `presidio` e `verso` tengono truppe nelle province incerte.
- Vittoria: 11 città chiave su 16, oppure Kiyosu ed Edo (Ovest), Sawayama e Osaka (Est); dopo 10 round vince chi ha guadagnato più valore strategico.
- Equilibrio vittorie dell'Ovest su 200 partite per caso, con 0, 2 (eventi e comandanti), 2 (tecnologie e unità), 4 e tutte le regole: dadi con i numeri 52, 54, 50, 55, 50% (città) e 51, 53, 49, 55, 50% (capitali); dadi colorati 49, 54, 55, 47, 53% e 49, 54, 55, 46, 53%. Nessuna partita senza vincitore. Con le capitali quasi tutte le partite arrivano al round 10. Con i comandanti accesi l'Ovest gioca meglio: per questo in `bid` i rinforzi vanno all'Est.
- Partita in una sera: base 0 (carte e comandanti +2, tecnologie −2) e −4 (unità e comandanti +2, carte −1). Con 0, 2, 2b, 4 e tutte le regole l’Ovest vince il 49, 53, 52, 53, 51% e il 46, 46, 54, 44, 52% di 200 partite; prima due casi erano al 68 e al 65%.
- Prove: `test/regole-samurai.test.mjs`.

## Vichinghi: 865

Pacchetto `www/js/pacchi/vichinghi/` (id `vichinghi`, era `medio`, epoca `medioevo`): 42 territori e 11 mari, 5 popoli, 30 carte. Popoli del Nord (Danesi, Norvegesi) contro Regni d'Occidente (Wessex, Angli, Franchi); 9 territori neutrali. La mappa nasce da `tools/teatri/vichinghi.mjs` con `FINI=1` e una lente sull'Inghilterra; i fiumi si disegnano con `FIUMI`. I confini sono semplificati: la Lotaringia comprende la Renania, la Mercia le Midlands.

- Navi lunghe (`gallerie`): 7 fiumi, ognuno con un mare alla foce. Con almeno 1 nave lunga o nave drago alla foce e nessuna nave nemica, fino a 4 unità vichinghe per ordine partono da una costa amica di quel mare, o da un territorio amico del fiume, e colpiscono lungo il corso. Una palizzata nemica si può assalire, ma oltre non si passa.
- Danegeld (`fine`): a fine round il primo regno lungo un fiume con la foce in mano ai Vichinghi paga 3 denaro alla flotta più forte, se ne ha almeno 6. Nel round dopo quel fiume è chiuso (`g.sp.tre`).
- Burh di Alfredo (`bonus`): dal round 4, in 8 territori del Wessex e degli Angli, +1 dado a chi difende per ogni burh vicino presidiato e non in battaglia, fino a 3.
- IA: `rotta` porta le flotte alle foci, `verso` e `presidio` coprono i territori sui fiumi, `peso` fa contare i burh, `pregio` e `foga` guidano verso le città degli obiettivi, `preda` assegna i neutrali.
- Quante volte scattano, in 10 partite tra IA con i dadi con i numeri: 80 ordini verso territori di fiume non confinanti con la partenza (qualcuno può essere uno sbarco), 41 pagamenti del danegeld.
- Vittoria: 15 città chiave il Nord, 20 i Regni, su 25; oppure York e Londra (Nord), Thetford, Hedeby e Jelling (Regni). Dopo 10 round vince chi ha guadagnato più valore strategico.
- Equilibrio, vittorie del Nord su 200 partite per caso, con 0, 2 (eventi e comandanti), 2 (tecnologie e unità), 4 e tutte le regole: dadi con i numeri 57, 54, 57, 53, 53% (città) e 52, 50, 47, 47, 51% (capitali); dadi colorati 56, 56, 54, 50, 53% e 52, 55, 49, 52, 55%. Nessuna partita senza vincitore; durata media 7,6–9,6 round. Con gli stessi rinforzi i dadi con i numeri favoriscono i Regni: per questo `bid` aiuta soprattutto il Nord. L'esito è sensibile: 1 o 2 unità in Anglia orientale spostano parecchi punti. Rimisurato: con i dadi con i numeri, a città, eventi e comandanti davano il 60% al Nord; due fanterie a Londra lo riportano al 53%.
- Partita in una sera: 700 partite per tipo di dadi, base 29 e 28.
- Insegne: corvo, nave, drago, due croci. Niente rune né elmi con le corna.
- Prove: `test/regole-vichinghi.test.mjs`.

## Napoleone: l'Europa del 1805

Guerra a pacchetto (`www/js/pacchi/napoleone/`, id `napoleone`, era ed epoca `imperi`): 42 territori, 13 mari, 5 nazioni, 30 carte. Francia contro Regno Unito, Austria, Russia e Prussia. La mappa usa le province precise (`FINI=1`); due toppe coprono i comuni troppo piccoli di Londra e della Slovenia.

- L'imperatore: a ogni round, nella prima battaglia di terra con la Guardia francese, +3 dadi alla Francia; se la perde, +2 stress. Con la carta «Le aquile al sole» le battaglie sono 2 (`g.sp.imp`).
- Blocco continentale: 10 porti; ognuno non francese rende 1 risorsa a round al Regno Unito (`oltremare`).
- Guerriglia: dal round 3 un territorio iberico francese con meno di 3 unità di terra è `chiuso` (niente rendite, niente truppe nuove) e chi lo attacca ha +2 dadi.
- Prussia neutrale fino al round 3, prima se cadono Danimarca o Moravia. L'inverno russo è solo un evento e una carta.
- IA: `preda` per i neutrali, `peso` contro la Guardia e verso le rivolte, `presidio` in Spagna. Nelle partite di prova l'imperatore perde 0,6–0,9 volte a partita; Londra, San Pietroburgo e Mosca cadono di rado.
- Vittoria: 20 città chiave la Francia, 30 la Coalizione; oppure Vienna e Berlino contro Alsazia-Renania e Lombardia-Piemonte. Dopo 10 round la Francia vince con almeno 13 città.
- Equilibrio IA contro IA, vittorie della Francia su 200 partite per caso, con 0, 2, 2b, 4 e tutte le regole: dadi con i numeri 55, 55, 55, 55, 53% (città) e 54, 51, 55, 53, 49% (capitali); dadi colorati 50, 50, 54, 54, 46% e 48, 50, 51, 53, 45%. Nessuna partita senza vincitore; durata media 7,7–9,7 round.
- Partita in una sera: base 18 e 3 (obiettivi e tecnologie +2, carte −2, comandanti −4). Con 0, 2, 2b, 4 e tutte le regole la Francia vince il 45, 49, 49, 46, 49% (dadi con i numeri) e il 51, 50, 51, 51, 51% (colorati) di 200 partite; prima, con i colorati, tra il 40 e il 61%.
- Figure proprie: `giubba`, `bianco`, `pavlov`, `moschettiere`, in `imperi-figure.js`, a disposizione delle altre guerre dell'era.
- Prove: `test/regole-napoleone.test.mjs`.

## Guerra civile americana: 1861

Guerra a pacchetto (`www/js/pacchi/secessione/`, id `secessione`, era ed epoca `imperi`): 41 territori, 10 mari (due sono tratti navigabili del Mississippi), 4 nazioni, 24 carte. Unione (Potomac, Ovest) contro Confederazione (Virginia, Tennessee). Le ferrovie ci sono: `strade:false` e un `lessico` che cambia solo il petrolio in denaro. In `tools/teatri/secessione.mjs` la lente `LENTE` ingrandisce la Virginia.

- Tono: la descrizione, le note dei comandanti e le carte dicono che la Confederazione nacque per conservare la schiavitù. Insegne: niente bandiera di battaglia; per la Virginia la prima bandiera del 1861 semplificata.
- Blocco navale: 7 porti (`PORTI`); ognuno confederato e aperto rende 1 denaro e 1 ferro (`oltremare`). Lo chiude una nave da guerra dell'Unione nel mare davanti, se non ci sono navi da guerra nemiche.
- Mississippi: chi ha navi da guerra sul fiume, senza nemici, ha +2 dadi sulle rive; con Memphis, Vicksburg e New Orleans all'Unione i sei territori confederati a ovest sono `chiusi`.
- Kentucky neutrale: chi ne invade una metà consegna l'altra al nemico con 3 fanterie in più; se nessuno lo tocca, al round 4 passa all'Unione. `g.sp.mossa`, dal seme della partita, decide se e quando l'IA lo invade. In due partite su sei è l’Unione a volerlo (dal round 2), in tre la Confederazione, in una nessuno; chi lo vuole attacca con meno prudenza (`foga`).
- Quanto scattano, in 180 partite dell'IA: Kentucky invaso in 102 (15 dall'Unione), unito all'Unione da solo in 73, mai deciso in 5; Confederazione divisa in due in 33; i porti aperti scendono da circa 5 a 2 o 3. Dopo il lavoro sull’IA, 100 partite con i dadi con i numeri: l’Unione entra per prima nel 29% delle partite (prima 11%), la Confederazione nel 48%, nessuno nel 23%.
- Vittoria: 21 città chiave l'Unione, 20 la Confederazione; oppure due città tra Richmond, Atlanta e Vicksburg contro Washington, o Pennsylvania centrale e Kentucky orientale. Dopo 10 round l'Unione vince con almeno 18 città, altrimenti vince la Confederazione.
- Equilibrio IA contro IA, vittorie dell’Unione su 200 partite per caso, con 0, 2, 2b, 4 e tutte le regole: dadi con i numeri 51, 44, 50, 49, 46% (città) e 45, 51, 47, 50, 47% (capitali); dadi colorati 43, 47, 52, 50, 50% e 49, 47, 47, 45, 53%. Nessuna partita senza vincitore; durata media 7,5–9,0 round.
- Partita in una sera: base 13 e 18. Con 0, 2, 4 e tutte le regole l’Unione vince il 52, 50, 50, 51% e il 52, 48, 50, 58% di 200 partite.
- Figure nuove dell'era, usabili da tutti: `batteria` (batteria a cavallo) e `cannone6` (cannone con i serventi in kepì), in `imperi-figure.js`.
- Prove: `test/regole-secessione.test.mjs`.

## Guerra civile russa: 1919

Guerra a pacchetto (`www/js/pacchi/russia/`, id `russia`, epoca `gg`, senza `era`): 42 territori, 8 mari, 37 città chiave, 5 nazioni, 30 carte. Rossi (Armata Rossa di Mosca, Guardie di Pietrogrado) contro Bianchi (Armate del Sud, Armata di Siberia) e Polonia. È il primo pacchetto moderno: le vesti che non ridefinisce sono quelle della Grande Guerra (`vesteDi:'gg'`). Mancano aereo tattico, bombardiere, paracadutisti, portaerei e corazzate.

- Mappa: `tools/teatri/russia.mjs`, confini di oggi (`FINI=1`) riuniti in regioni storiche. La proiezione si stringe a est di 56° e a nord di 60°, così la Siberia non diventa enorme. Le province dei paesi in gioco rimaste fuori stanno in `Resto`, terra morta.
- Tono: la descrizione, le note dei comandanti e le regole ricordano fame, tifo, ostaggi, gas a Tambov e pogrom. Stemmi: stella, stella e ancora, tricolore, croce di sant'Andrea, aquila. Nei titoli del giornale i Bianchi sono «antibolscevichi»: «bandiera bianca» voleva dire resa.
- Treni blindati: quattro linee (`LINEE`). In battaglia, ogni treno amico nella stazione prima o dopo sulla stessa linea dà 1 dado, fino a 3. Non aiuta se la stazione è contesa o la ferrovia è sabotata.
- Rivolte contadine: dal round 2, in ogni schieramento una delle 12 `CAMPAGNE` rimasta vuota diventa neutrale con 2 fanterie. L'IA lascia una guarnigione con il gancio facoltativo `guarnigione(g,n,i)`.
- Cambiare bandiera: tra eserciti russi, chi vince a terra arruola 1 fanteria ogni 3 perse dal nemico, fino a 2. La Polonia è esclusa.
- Territori neutrali: Guljaj-Pole (Machno), Transcaucasia, Estonia e Lettonia.
- Quanto scattano, in 160 partite dell'IA: almeno una rivolta in 149, in media 5,4 a partita; almeno un cambio di bandiera in tutte, in media 8,5 fanterie; a fine round i treni aiutano in media in 5,6 territori; Guljaj-Pole viene occupata in 106.
- Vittoria: 22 città chiave i Rossi, 23 i Bianchi; oppure due città tra Omsk, Ekaterinodar e Varsavia contro Mosca, o Pietrogrado e Caricyn. Durata massima 10 round.
- Equilibrio IA contro IA, vittorie dei Rossi su 200 partite per caso, con 0, 2, 2b, 4 e tutte le regole: dadi con i numeri 46, 43, 46, 50, 47% (città) e 50, 48, 49, 55, 52% (capitali); dadi colorati 44, 45, 52, 56, 49% e 50, 55, 55, 55, 47%. Partite senza vincitore: 0; durata media 5,8–9,7 round. I rinforzi iniziali sono in `bid`. Il caso più sensibile è quello dei dadi colorati a capitali con eventi e comandanti: una fanteria in più o in meno a Mosca sposta circa 14 punti.
- Partita in una sera: base −11 (eventi e tecnologie +2, obiettivi +1, comandanti −3) e −8 (vantaggi +2, obiettivi +5, carte −1); il vantaggio va ai Rossi. Con 0, 2, 2b, 4 e tutte le regole i Rossi vincono il 52, 53, 53, 47, 52% (dadi con i numeri) e il 52, 49, 54, 55, 49% (colorati) di 200 partite; prima, con 4 regole e i dadi colorati, il 66%.
- Figure nuove, usabili da ogni guerra moderna, in `www/js/ere/rivoluzione.js` (non è un'epoca, porta solo disegni): `cavcivile`, `lanciere`, `tacanka`, `trenoblind`, `kronstadt`; copricapi `budenov`, `papacha`, `rogat` da mettere in `el`. In `scene.js` quattro orizzonti da mettere in `lm`: `rus`, `sta`, `gug`, `pol`.
- Prove: `test/regole-russia.test.mjs`.

## Guerra franco-prussiana: 1870

Guerra a pacchetto (`www/js/pacchi/prussia/`, id `prussia`, era ed epoca `imperi`): 40 territori, 5 mari, 4 nazioni, 24 carte. Alleanza tedesca (Prussia, Stati del Sud) contro Francia (Armata del Reno, Armata della Loira). Belgio, Lussemburgo e Svizzera sono neutrali e chiusi: stanno sullo sfondo. Ferrovie vere, 87 tratte. In `tools/teatri/prussia.mjs` la lente `LENTE` ingrandisce la Lorena; `PARTI` taglia i Länder di oggi.

- Fortezze (`FORTI`: Parigi, Metz, Belfort): +4 dadi a chi le difende. Con almeno 3 territori vicini nemici sono assediate: `chiuso`, e 2 unità di terra si arrendono a ogni round. Le ridotte non si arrendono e la fame non cambia il padrone.
- Nodi ferroviari (`NODI`, 6): 1 fanteria nei round pari a chi li tiene, se collegati a una capitale dello schieramento. Nel primo round 2 ordini in meno alle nazioni francesi.
- Repubblica: alla seconda città perduta tra Strasburgo, Metz, Sedan e Parigi (`g.sp.rep`), 3 fanterie a Tours, a Lione e a Lilla se ancora francesi, e fino a 6 stress in meno.
- IA: finché Parigi è francese, `pregio`, `verso` e `foga` portano i tedeschi lungo `STRADA` (Strasburgo, Nancy, Verdun, Sedan, Châlons, Soissons, Langres) e poi sulla `CINTURA` della capitale; il `SUD` (Besançon, Digione, Lione) vale meno fino alla caduta di Parigi. I francesi non ammassano più tutto a Metz e con `guarnigione` tengono una riserva a Châlons, Parigi e Orléans. Nella serata breve restano i pesi di prima.
- Quanto scattano, 200 partite per caso: Parigi assediata nel 56–72% delle partite, in media dal round 8–9 (prima 40–63%), e presa nel 34–47% con i dadi con i numeri e nel 12–37% con i colorati (prima 5–32% e 0–20%, misurate su 60). Metz assediata nell’87–100%. Lione cade nel 22–50% (prima 38–78%).
- Vittoria: 27 città chiave i tedeschi, 23 i francesi; oppure Metz, Strasburgo e una tra Parigi e Orléans contro Francoforte e Colonia. Dopo 10 round i tedeschi vincono con almeno 25 città, altrimenti vince la Francia.
- Equilibrio IA contro IA, vittorie tedesche su 200 partite per caso, con 0, 2, 2b, 4 e tutte le regole: dadi con i numeri 51, 50, 54, 49, 55% (città) e 52, 53, 53, 57, 57% (capitali); dadi colorati 44, 48, 56, 47, 53% e 49, 45, 49, 46, 51%. Nessuna partita senza vincitore; durata media 9,3–9,9 round. I rinforzi `bid` a Strasburgo e nel Baden sono molto sensibili: meglio Châlons, Treviri e Francoforte.
- Partita in una sera: base 19 e 12 (`cmd` +3), ritoccata dopo la regressione su 700 partite. Con 0, 1, 2 e 7 regole i tedeschi vincono il 44–58% di 200 partite. Rimisurata dopo il lavoro sull’IA (0, 2, 4 e tutte): 49, 58, 51, 44% e 44, 57, 47, 56%.
- Figure nuove dell'era, usabili da tutti: `krupp` (cannone d'acciaio con serventi in elmo chiodato) e `bavaro` (fante azzurro con l'elmo a cresta).
- Prove: `test/regole-prussia.test.mjs`.

## Asia 1948

Guerra a pacchetto (`www/js/pacchi/asia48/`, id `asia48`, epoca `gf`, senza `era`: mezzi e figure degli anni Quaranta con `vesteDi:'ww'`): 42 territori, 10 mari, 5 nazioni, 30 carte. Blocco rivoluzionario (Cina comunista, Viet Minh e insorti) contro Blocco occidentale (Cina nazionalista, Francia, Gran Bretagna). Siam e Birmania sono neutrali; Corea, Filippine e India restano sullo sfondo. Ferrovie vere. `tools/teatri/asia48.mjs` usa una conica con tre lenti leggere e taglia le province di oggi con `PARTI`; rigenerare la mappa richiede circa due minuti e mezzo.

- Guarnigioni isolate: un territorio nazionalista di terraferma che non raggiunge più Pechino, Nanchino, Chongqing o Canton passa dopo un round intero alla Cina comunista con metà delle truppe. Lo salvano le truppe alleate oppure il ponte aereo: ogni aereo nazionalista fuori dalle città isolate ne rifornisce una entro 2 regioni.
- Basi nelle campagne: i territori rivoluzionari senza città chiave crescono fino al livello 3. Ogni livello dà 1 dado a chi difende; al livello 3 arriva 1 fanteria nei round pari. Un attacco respinto toglie un livello, la conquista li toglie tutti.
- Moneta e isola: a inizio round la Cina nazionalista perde metà delle risorse. Caduta Nanchino il governo va a Taiwan: 2 di ogni risorsa a round e fronte interno che non scende oltre la zona 3, finché tiene l’isola.
- L’IA comunista aspetta (`cauto`) quando una guarnigione sola sta per cedere al round dopo. Quanto scattano le regole, in media per partita IA contro IA (8 casi da 40 partite: dadi, obiettivo, nessuna o tutte le regole): cambio di parte 0,2–1,3, ponte aereo 0,6–1,4, governo a Taiwan 0,4–0,7. Una guarnigione cambia parte almeno una volta nel 15–55% delle partite.
- Fronte sud: `pregio` e `foga` mandano il Viet Minh su Hanoi, Laos, Annam e Birmania (`SUD`), `verso` tiene le truppe nazionaliste fuori dall’Indocina, e Francia e Gran Bretagna attaccano con un po’ meno prudenza. Il Viet Minh riceve una puntata nel Viet Bac. Hanoi cade nel 41–64% delle partite con i dadi con i numeri e nel 22–47% con i colorati (prima 3–5 e 0–10%, su 40 partite); il Laos nel 17–33 e 12–26%; il Viet Bac nel 14–27 e 8–20%. La Malesia no: Pahang è contesa a ogni partita, ma Kuala Lumpur non cade quasi mai (0–1%).
- Vittoria: 20 città chiave i rivoluzionari, 30 gli occidentali. Dopo 10 round i rivoluzionari vincono con almeno 17, altrimenti vince il Blocco occidentale.
- Equilibrio IA contro IA, vittorie rivoluzionarie su 200 partite per caso, con 0, 2, 2b, 4 e tutte le regole: dadi con i numeri 57, 52, 50, 52, 48% (città) e 55, 51, 49, 46, 46% (capitali); dadi colorati 49, 50, 55, 51, 56% e 51, 45, 56, 54, 52%. Nessuna partita senza vincitore; durata media 9,0–9,8 round.
- Partita in una sera: base 14 (numeri) e 17 (colorati: `cmd` +4, `adv` −4, `tech` −1, `crt` +1), ritoccata a mano su 200 partite per caso. Con 0, 2, 4 e tutte le regole i rivoluzionari vincono il 46, 54, 50, 52% e il 53, 45, 54, 53%.
- Nessuna figura nuova: fanti diversi per elmo e colore. I profili delle città in battaglia (`lm`) sono quelli esistenti di `scene.js`.
- Prove: `test/regole-asia48.test.mjs`.

## Futuro: I mondi del Faro

Guerra a pacchetto `pianeti` (`www/js/pacchi/pianeti/`, era `futuro`, anno 2300): 38 territori su 9 mondi, 6 zone di spazio al posto dei mari, 4 popoli, 24 carte. Patto dell'Eclisse (Consorzio, Murmuri) contro Lega del Faro (Coloni, Nomadi); la Lanterna, stazione intorno a una stella morta, è neutrale e vale una città chiave.

- Mappa: `python3 tools/teatri/pianeti.py` scrive `pianeti-terreno.json`, chiama `terreno.py` e dipinge le superfici in `www/img-pianeti.webp` (`solo-colori` rifà solo quelle). Il resto lo disegna `www/js/spazio.js`: stelle, orbite, anelli, nomi curvi dei mondi, raggio, scudi, portali. Serve la chiave `cielo` in `pianeti-terra.js`, e il gancio `cielo(g)` per lo stato del round.
- Portali: quattro archi, collegati a due a due; la coppia cambia a ogni round con un ciclo di tre. Fino a 8 unità di terra per ordine (`largaGalleria`), anche verso un arco nemico.
- Raggio del Faro: illumina due zone opposte e avanza di una a ogni round. Chi sbarca da lì lancia 3 dadi in meno. La carta «Specchi contro il Faro» lo spegne per un round (`g.sp.buio`).
- Scudi planetari: 4 dadi in meno a chi sbarca su Smeralda o su Ocra, finché il difensore tiene la cupola sulla luna vicina. Portali e capsule lo aggirano; non si somma al raggio.
- In campo, su 40 partite tra IA: circa 5 attacchi dai portali, 5 sbarchi e 2 battaglie sotto il raggio a partita. Lo scudo pesa quasi solo come minaccia: l'IA lo evita e i dadi in meno arrivano in circa una partita su venti.
- Lessico: `lessico.js` traduce mare, porto, sommergibile, treno in spazio, astroporto, nave fantasma, monorotaia, nelle tre lingue.
- Battaglie: `teatro.suoli` dà a ogni mondo cielo, suolo e piante suoi.
- Vittoria: 7 città chiave su 11, oppure Lanterna più Città Marea (Patto) o Fonderia Nove (Lega); al più 10 round. Con 8 città nessuno vinceva prima del tempo; con la Lanterna poco difesa (4 fanterie) finiva spesso al round 2.
- Equilibrio IA contro IA, vittorie del Patto su 200 partite per caso, con 0, 2, 2b, 4 e tutte le regole: dadi con i numeri 49, 53, 50, 49, 53% (città) e 45, 47, 49, 50, 54% (capitali); dadi colorati 48, 51, 54, 47, 47% e 48, 51, 53, 47, 48%. Su altri 200 semi, mai usati per la taratura, i casi rimisurati stanno tra 43 e 54%. Nessuna partita senza vincitore.
- Partita in una sera: 700 partite per tipo di dado, Patto al 50% dopo la correzione. Rimisurata su 200 partite (0, 2, 2b, 4 e tutte le regole): 53, 52, 55, 46, 51% con i numeri e 56, 43, 52, 45, 44% con i colorati, dopo aver corretto l’ultimo caso (era 39%).
- Prove: `test/regole-pianeti.test.mjs`.

## Futuro: L'isola del Brusio

Guerra a pacchetto `zombi` (`www/js/pacchi/zombi/`, era `futuro`, anno 2040): un'invasione di zombi sull'isola inventata di Tramonda. 37 territori (due isolette e l'isola dell'Acquario comprese), 5 mari, 4 nazioni, 24 carte. Grande Brusio (`AX`: Folla, Branco) contro Rete dei Vivi (`AL`: Soccorso, Comunità); Serra Sperimentale e Bivio Rosso sono neutrali. Tono da film per ragazzi: gli infetti si fermano e si curano, niente sangue.

- Mappa: `tools/teatri/zombi.mjs` e `zombi-terreno.json`, disegnata da zero con `terreno.py`. L'isola dell'Acquario è unita da due ponti ai Mercati Generali e al Luna Park (`LINKS`). I simboli nuovi (palazzi, ruota, ponte, diga, ospedale, serra e altri) stanno in `www/js/simboli.js` e valgono per ogni mappa.
- Chi cade si rialza (`dopo`): ogni 3 unità di terra perse dai vivi, barricate escluse, 1 gruppo passa agli infetti rimasti, al massimo 2 per battaglia. Se i vivi eliminano lì almeno 3 infetti e tengono un laboratorio, 1 gruppo guarisce. Con 1 gruppo ogni 2 perdite gli infetti vincevano oltre il 90% delle partite.
- Il rumore (`g.sp.eco[territorio]=round`): con almeno 3 unità rumorose dei vivi (`art`, `arm`, `htk`, `ftr`, `tac`) il territorio rimbomba nel round dopo. Gli infetti ci arrivano da 2 territori, fino a 4 unità (`gallerie`, `largaGalleria`), con 2 dadi in più. I vivi che attaccano senza unità rumorose hanno 2 dadi in più. La carta «Tutti in pantofole» lo spegne per un round (`g.sp.zitti`).
- La cura (`g.sp.prov`, `fine`): Ospedale Grande, Serra Sperimentale e Acquario mettono da parte 1 provetta a round, massimo 2, e ne perdono 1 in mano agli infetti. Con 6 provette, dal round 6, vincono i vivi.
- IA: `pregio` dà valore ai laboratori; gli infetti li cercano finché non sono pieni o se possono svuotarli. Con i dadi con i numeri le partite sono più corte: lì (`cerca`) i vivi corrono ai laboratori con meno prudenza e ci tengono più truppe.
- In campo, 200 partite tra IA: 29-43 battaglie a partita, 9-13 gruppi rialzati, 6-7 guariti, circa 9 territori che rimbombano.
- Unità: i nomi (gruppi, lanciatori, staffette, pesi massimi…) valgono per vivi e infetti; le figure cambiano con `fig`. Le Comunità hanno il trattore (`trattore` in `ere/futuro-infetti.js`).
- Vittoria: 10 città chiave su 13 il Brusio, 11 la Rete; oppure Bivio Rosso, Mercati Generali e Diga del Lago (Brusio), Bivio Rosso, Stazione Grande e Segheria (Rete); oppure la cura; al più 10 round.
- Equilibrio IA contro IA, vittorie del Brusio su 200 partite per caso, con 0, 2, 2b, 4 e tutte le regole: dadi con i numeri 56, 53, 46, 50, 50% (città) e 58, 55, 47, 55, 53% (capitali); dadi colorati 49, 52, 51, 47, 54% e 51, 53, 52, 48, 53%. Nessuna partita senza vincitore; durata media 5,9–6,9 round con i numeri, 7,8–8,3 con i colori.
- Vittorie con la cura, stessi casi: 15, 17, 17, 20, 21% e 12, 9, 12, 15, 15%; dadi colorati 17, 19, 18, 17, 16% e 14, 15, 12, 12, 14%. Prima di portare la soglia della Rete da 10 a 11 città erano 8, 8, 8, 6, 15% e 10, 10, 12, 7, 15% con i numeri: spesso i vivi vincevano per città con tutte le provette già pronte.
- È una guerra sensibile: con i dadi colorati e 4 regole, un gruppo in più nella Torbiera porta il Brusio dal 44 al 72%. I rinforzi di `bid` vanno cambiati uno alla volta e rimisurati.
- Partita in una sera: 700 partite per tipo di dado, base -1 e -5; con i colorati resta solo la correzione per gli eventi. Con 0, 2, 4 e tutte le regole il Brusio vince il 54, 45, 52, 46% (numeri) e il 51, 46, 47, 53% (colorati) di 200 partite. Finisce prima del round 6, quindi senza cura.
- Prove: `test/regole-zombi.test.mjs`.

## Guerra delle due rose: 1455

Guerra a pacchetto (`www/js/pacchi/rose/`, id `rose`, era `medio`, epoca `medioevo`): 37 territori (36 contee e terre vicine più il Lothian scozzese) e 8 mari, 5 casate, 30 carte. Casa di Lancaster (Lancaster, Tudor, Percy) contro Casa di York (York, Gloucester). È pensata più corta delle altre: 8 round al massimo. La mappa nasce da `tools/teatri/rose.mjs` con `FINI=1`, da province vere, con una lente sul Sud-Est; il Richmondshire è staccato dallo Yorkshire e Calais dal Pas-de-Calais. Lancaster è lo schieramento `AX` e York `AL`: così i colori dei pannelli (rosso e blu) seguono le casate.

- Il re prigioniero (`g.sp.re`, all'inizio nell'Oxfordshire): dal round 2 segue l'esercito più numeroso tra il suo territorio e quelli amici vicini, contando solo i territori di confine. Chi lo tiene riceve 2 denaro e 2 provviste e lancia 2 dadi in più dove si trova.
- Incoronazione (`fine`, `g.sp.cor`, in ogni modalità): si conta dal round 3 e servono 4 round di fila, quindi mai prima della fine del round 6. York: re e Londra. Lancaster: re e Londra, oppure re, Shropshire e Northamptonshire, i due castelli degli York. Con la sola Londra Lancaster non ci arrivava quasi mai. L'IA cerca i territori che le mancano (`cerca`) e, quando il nemico ha tutto, attacca quei territori o il re con più rischio (`posta`, `foga`).
- Warwick, creatore di re: sta con chi non ha il re e dal round 2 sbarca 2 reparti di fanti a round, 3 se il suo schieramento tiene Calais: nel Kent per York, nel Devon per Lancaster. Porto nemico o sotto attacco: nessuno sbarco. La carta «In ginocchio ad Angers» lo lega a Lancaster per 2 round (`g.sp.pat`).
- Nobili alla finestra: Stanley (Cheshire), Grey (Bedfordshire) e Mowbray (Norfolk) sono neutrali; passano a chi vince una battaglia confinante contro almeno 4 unità di terra. Se attaccati, passano al nemico. Il Lothian resta neutrale e fermo.
- IA: `pregio`, `peso` e `verso` la mandano verso il re e Londra; `presidio` tiene truppe a Londra e nel porto di Warwick.
- In campo, su 60 partite tra IA per tipo di dadi: il re è catturato 0,6 volte a partita (0,4 con i dadi colorati), i nobili che scelgono sono 2,2 e 1,3, Warwick sbarca 16 e 19 reparti.
- Vittoria: 15 città chiave su 19 Lancaster, 12 York; oppure Londra e Ludlow (Lancaster), Coventry e York (York); oppure l'incoronazione; dopo 8 round vince chi ha guadagnato più valore strategico.
- Equilibrio, vittorie di Lancaster su 200 partite per caso, con 0, 2 (eventi e comandanti), 2 (tecnologie e unità), 4 e tutte le regole: dadi con i numeri 51, 55, 45, 55, 53% (città) e 50, 54, 46, 55, 57% (capitali); dadi colorati 53, 54, 55, 48, 53% e 53, 55, 55, 48, 53%. Incoronazioni (Lancaster+York), negli stessi casi: 8+14, 11+15, 8+14, 11+14, 6+17% e 11+19, 11+19, 12+19, 13+16, 14+21%; 5+11, 6+9, 9+11, 6+14, 8+8% e 6+13, 6+11, 9+12, 6+15, 9+14%. Nessuna partita senza vincitore; durata media 6,3–7,9 round. È una guerra sensibile: un reparto in più nel Northamptonshire fa partire l'assalto al re al primo round e sposta fino a 15 punti. Per questo `bid` rinforza York lontano da lì (Suffolk, Herefordshire, Cumberland).
- Partita in una sera: base 3 (vantaggi +4, eventi −4, tecnologie −5, carte −1) e −5. Con 0, 2, 2b, 4 e tutte le regole Lancaster vince il 49, 49, 48, 51, 51% (dadi con i numeri, prima fino al 33%) e il 49, 42, 49, 50, 55% (colorati) di 200 partite. Finisce prima del round 6, quindi senza incoronazioni.
- Prove: `test/regole-rose.test.mjs`.

## Scelte di «Nuova partita»

`scelte.js`, chiave `settefronti.scelte`: si salva a ogni tocco, non solo quando la guerra comincia. Mappa, difficoltà, dadi, regole aggiuntive, passaggio del dispositivo e tempo per decidere valgono per tutte le mappe; nazioni e obiettivo si ricordano mappa per mappa. `ul` è l'ultima mappa aperta, anche tattica, e riempie «L'ultima scelta». Una partita ripresa usa le scelte con cui era nata. Una battaglia tattica parte dalla difficoltà del menu finché non se ne sceglie una lì. I valori sconosciuti si scartano (`pulite`), perché possono arrivare da un file importato.

## Battaglie tattiche a esagoni: Berlino 1945, Ardenne 1944, Gallipoli 1915, Jutland 1916, Midway 1942, Kippur 1973, Arnhem 1944 e Iwo Jima 1945

Si scelgono come le altre, da «Gioca», nella loro epoca (`TATTICHE` e `t` di `EPOCHE` in `modes.js`). La pagina è una sola: `tattica.html` è Berlino, `tattica.html#ardenne` sono le Ardenne, `tattica.html#gallipoli` è Gallipoli, `tattica.html#midway` è Midway, `tattica.html#kippur` è Kippur, `tattica.html#jutland` è lo Jutland, `tattica.html#iwojima` è Iwo Jima, `tattica.html#arnhem` è Arnhem, con `:riprendi` si torna alla battaglia in corso. Carriera, onorificenze, «Carica partita», copia di sicurezza, lingua, suoni e aspetto sono quelli del gioco. Salvataggi: `settefronti.berlino.1`, `settefronti.ardenne.1`, `settefronti.gallipoli.1` e `settefronti.midway.1`.

- Le partite tattiche contano nella carriera ma non fanno avanzare la guida «una regola alla volta» (`tb` in `carriera.js`).
- `esagoni.js` griglia; `campo.js` fiumi e strade da coordinate vere; `berlino.js`, `ardenne.js` e `gallipoli.js` mappa, reparti, riserve e regole di una battaglia; `scena.js` sceglie quella della pagina; `regole.js` motore senza interfaccia (`motore(B)`); `ia.js` avversario (`pensatore(E)`); `citta.js`, `monti.js` e `coste.js` il fondo delle tre mappe; `vista.js` ciò che si muove; `storie.js` le parole di ogni battaglia; `gioco.js` schermate e guida.
- **Riserve**: niente arriva da solo. Ogni giorno entrano rifornimenti (`RISERVE`: base, più una parte dei punti tenuti); chi gioca sceglie il reparto e la casella d'arrivo, libera, rifornita e non accanto a un nemico. Il reparto agisce dal giorno dopo. Il computer compra con le stesse regole.
- Berlino: si vince da sovietici con il Reichstag e almeno 8 punti su 12 alla fine di un proprio turno, entro dieci giorni.
- Ardenne: i tedeschi vincono con un ponte sulla Mosa ancora rifornito. Primo giorno: 3 dadi in più a chi attacca e solo 4 reparti americani in movimento. Nebbia fino al 22 dicembre, poi 2 incursioni americane al giorno. Si muovono 3 corazzati tedeschi al giorno, uno in più per ogni deposito preso. Le zone vuote rimaste chiuse dietro il fronte passano a chi le circonda. Il rilievo `img-ar-ril.webp` viene da quote vere.
- Gallipoli: dieci turni dal 25 aprile al 21 agosto 1915 (`A_TURNI`: a schermo si dice «turno», non «giorno»). Gli Alleati vincono con Kilitbahir, oppure con Chunuk Bair e Achi Baba insieme. `SPIAGGE`: le riserve alleate sbarcano solo sulle spiagge tenute, una per spiaggia e per turno; da agosto anche a Suvla, dove si sbarca pure se la spiaggia è ancora nemica. `SALITA`: un dado in meno a chi attacca le alture dal basso, artiglieria esclusa. `SCAVA`: gli Ottomani fermi scavano due trincee a turno. `NAVI`: due bombardamenti a turno, uno dal quarto, solo entro due caselle dalla costa ovest (`TIRO`). `CHIAVI`: posizioni che il computer non lascia vuote. Mare e riva asiatica hanno `x:1` nel terreno: nessuno ci entra e il padrone è `M`. Il rilievo `img-ga-ril.webp` viene da quote vere.
- Midway: otto turni dal 4 al 6 giugno 1942, tutta in mare. Ha un motore e un avversario suoi, con la stessa interfaccia degli altri: `mare.js` (`marina(B)`) e `iamare.js` (`ammiraglio(E)`), scelti da `B.oceano`; mappa e reparti in `midway.js`, fondo in `oceano.js`. Il Giappone vince se conquista Midway o affonda le tre portaerei americane. **Ricognitori** (`VOLI`: 2 al Giappone, 3 agli Stati Uniti): si tocca una zona entro 5 caselle da chi li lancia, scoprono il mare entro 2 (`g.oc`). `g.av` sono gli ultimi avvistamenti, segnati sulla mappa e usati anche dal computer, che non legge mai le navi che non vede (c'è una prova). **Ponte pieno** (`u.pi`): 4 dadi in più a chi attacca una portaerei che ha già lanciato, fino al suo turno dopo. **Scorta**: un dado in meno per ogni nave accanto, fino a 2. Nubi: 2 dadi in meno, viste solo da accanto. **Midway** scende al minimo a 1: la prendono solo le truppe da sbarco. Riserve: navi dal bordo e squadriglie (+3) su portaerei e base; niente portaerei nuove. Vittorie giapponesi, IA contro IA: Veterano contro Veterano 47% su 600 partite, Recluta contro Veterano 3%, Veterano contro Recluta 77%, Stratega contro Veterano 60%, Veterano contro Stratega 37%. Qui lo Stratega ha solo pesi diversi (`PIANO`), non prova i piani nella mente.
- Kippur: dieci turni dal 6 al 24 ottobre 1973 (`A_TURNI`), con due mappe nella stessa griglia: Sinai a ovest, Golan a est, in mezzo la colonna `COL`, dove non si passa. `FRONTE(i)` dice su quale fronte sta una casella; tra i due fronti la distanza vale 99. Egitto e Siria vincono con i passi di Mitla e Gidi insieme, oppure con un ponte sul Giordano, se riforniti. **Cambio di fronte** (`CAMBIO`, `INGRESSI`): il reparto esce dalla mappa, sta in `g.vi` e rientra all'inizio del turno israeliano dopo (evento `giunto`). **Ombrello** (`OMBRELLO`): `arriva(i,g)` è falso entro 3 caselle da una batteria `mis`. **Sorpresa** (`PRONTI`): 4 reparti israeliani nel primo turno. `PIANI`: qui lo Stratega segue un piano fisso per lato, che nelle prove rende più dei piani simulati. Comandanti inventati. Fondo in `deserto.js`, rilievo in `img-ki-ril.webp`. Computer contro computer, vittorie degli attaccanti: Veterano contro Veterano 47%, Recluta contro Veterano 5%, Veterano contro Recluta 62%, Stratega contro Veterano 65%, Veterano contro Stratega 25%.
- Jutland: dieci turni fra il 31 maggio e il 1° giugno 1916 (`A_TURNI`), tutta in mare. Motore e avversario suoi, con la stessa interfaccia degli altri: `flotta.js` (`flotta(B)`) e `iaflotta.js` (`squadra(E)`), scelti da `B.flotta`; mappa, navi e riserve in `jutland.js`, fondo in `marenord.js` (coste da Natural Earth, pubblico dominio), sagome delle navi in `navi16.js`. I tedeschi vincono con `SERVE` punti (20): corazzata 3, incrociatore da battaglia 2 (`VALE`), sia per le grandi navi britanniche affondate sia per quelle tedesche rientrate (`g.ca`). Altrimenti, o se non resta in mare nessuna grande nave tedesca, vincono i britannici.
  - **Linea di fila** (`assi`, `fianco`, `diPunta`, `linee`): tre o più grandi navi su una riga dritta di caselle lanciano 2 dadi in più contro chi sta di lato. Chi le attacca di punta ne lancia 2 in più e riceve una risposta più debole di 2: è il taglio della T.
  - **Visibilità** (`VISTA`, `CIELO_`, `g.me`, `g.md`): aria chiara 4 caselle, foschia 3, nebbia 2; poi tramonto 3, tre turni di notte 1, alba 2. Di notte 3 dadi in meno ai cannoni e 3 in più ai siluri. Il tempo del turno dopo si legge in alto.
  - **Mine e ritorno a casa**: una fascia di mine chiude le acque tedesche, con due canali dragati (Horns Rev e foce dell’Ems). Chi entra in una mina si ferma e lancia 5 dadi. I britannici possono comprare fino a `MINE` campi (`g.mi`) vicino alle loro navi leggere.
  - Altri numeri: `CORAZZA` 4 dadi in meno ai cannoni contro le grandi navi, 1 in meno per casella oltre la seconda, fumo dei cacciatorpediniere, munizioni esposte degli incrociatori da battaglia britannici. Jellicoe: 1 dado in più in linea (`doti`). Scheer: le grandi navi non si fermano accanto al nemico (`VIRA`). Dirigibile ovunque, idrovolante entro 6 caselle da un incrociatore (`VOLI`).
  - Vittorie tedesche, computer contro computer, su semi non usati per la messa a punto: Veterano contro Veterano 50% su 300 partite, Recluta contro Veterano 9% e Veterano contro Recluta 100% su 100, Stratega contro Veterano 71% e Veterano contro Stratega 30% su 200, Stratega contro Stratega 57% su 60. Lo Stratega ha pesi diversi (`PIANO`) e concentra il fuoco (`co`), non prova i piani nella mente. Prove in `test/tattica-jutland.test.mjs`.
- Arnhem: dieci turni dal 17 al 26 settembre 1944. Gli Alleati vincono con un ponte sul Reno intero e la riva nord collegata al bordo sud. Dati in `arnhem.js`, avversario in `iaponti.js` (`geniere(E,B)`, scelto da `B.PONTI`), fondo, ponti vivi, mulini, paracadute e alianti in `olanda.js`, pannelli dei lanci, dei ponti e giornale in `lanci.js`. Tutte le regole nuove di `regole.js` stanno dietro `PO=B.PONTI`. **Lanci** (`DALCIELO`, `VOLI`): 6 il primo giorno, poi 2 se è sereno; chi gioca compra il reparto e sceglie la zona (`zone`), `rischio` dà i dadi della contraerea e il vento, `atterra` decide. Chi scende attacca subito, muove dal giorno dopo, ha scorte per 4 giorni (`u.sc`). **Ponti** (`PONTI`, `g.rp` rotti, `g.br` cariche già provate): `brilla` una volta sola per ponte, 4+ o 6 se sull'altra riva c'è un alleato; `getta` li rifà in un giorno (`u.ba`, evento `bailey`). **Strada** (`VIA`, `MEZZI`): nei polder (`pa`) e sui fiumi i mezzi passano solo su strada e ponti interi; la rete dei rifornimenti si ferma ai fiumi senza ponte. **Sorpresa**: 4 reparti tedeschi il primo turno. Vittorie alleate, computer contro computer: Veterano contro Veterano 47% su 500 partite, Recluta contro Veterano 11% su 400, Veterano contro Recluta 98% su 150, Stratega contro Veterano 65% su 200, Veterano contro Stratega 24% su 200. Qui lo Stratega ha solo pesi diversi (`PESI`, `ACQ`), non prova i piani nella mente.
- Livelli: la Recluta valuta male e attacca poco, il Veterano è il livello su cui è fatto l'equilibrio, lo Stratega confronta più piani provandoli nella mente. Non vede i reparti nascosti e non conosce i dadi veri.
- Vittorie di chi attacca, IA contro IA. Berlino: Veterano contro Veterano 53%. Ardenne: Veterano contro Veterano 48%, Recluta contro Veterano 3%, Stratega contro Veterano 75%, Veterano contro Stratega 17% (gli ultimi due su 12 partite). Gallipoli: Veterano contro Veterano 48% su 120 partite, Recluta contro Veterano 12%, Veterano contro Recluta 97%. Non dicono quanto sia difficile per una persona.
- Testi in `testi.js`, italiano ¦ inglese ¦ spagnolo. Nel codice si scrive L`Vale ${n} punti` e la riga è `Vale {0} punti`; `npm test` controlla che nessuna manchi.
- `node test/tattica.mjs [cartella] [R|D] [it|en|es] [livello]` parte dal menu, compra riserve e gioca una partita intera; con `BAT=ardenne`, `BAT=gallipoli`, `BAT=midway`, `BAT=kippur`, `BAT=jutland`, `BAT=iwojima` o `BAT=arnhem` gioca le altre.
- Iwo Jima: dodici turni dal 19 febbraio al 26 marzo 1945 (`A_TURNI`), isola intera in `iwojima.js`, fondo, mare animato, mezzi anfibi e ingressi in `cenere.js`. I marines vincono con `SERVE` (17) punti su 21 alla fine di un loro turno; la guarnigione vince se resiste fino alla fine o se i marines perdono `TROPPE` (145) di forza. **Cenere** (`sab` nel terreno): un corazzato che parte dalla cenere fa una casella. **Gallerie** (`GALLERIE`, `TALPE`, `PASSAGGI`): `sbocchi(g,u)` dà le uscite, `sbuca(g,id,i)` sposta il fante, due passaggi a turno (`g.gp`). Genieri (`gen`) e corazzati americani che finiscono il turno su un ingresso lo chiudono per sempre (`g.ch`, evento `chiusa`); da un ingresso chiuso non passano nemmeno i rifornimenti. **Casematte** (`bun`, movimento 0): non si muovono e non si ritirano; se dovrebbero ritirarsi perdono altri 2 punti. **Colpi contati** (`COLPI`: 10, restano in `g.co`). **`OLTRANZA`**: quel lato non si arrende mai. Riserve: gli americani sbarcano sulle `SPIAGGE` tenute, una per spiaggia e per turno; i giapponesi hanno pochi rifornimenti ed escono vicino agli ingressi. Computer contro computer, vittorie dei marines: Veterano contro Veterano 53% su 400 partite, poi su 200 partite ciascuna Recluta contro Veterano 4%, Veterano contro Recluta 69%, Stratega contro Veterano 72%, Veterano contro Stratega 28%. `test/tattica-iwojima.test.mjs` prova queste regole.

## Striscia in fondo su iPhone
Dalla schermata Home iOS può accorciare la pagina dell'altezza della barra dell'ora. `www/js/fondo.js` misura la differenza (`--g`): sfondi e mappa la coprono, i pulsanti restano sopra. Ogni nuovo elemento `position:fixed` che tocca il fondo deve usare `bottom:calc(0px - var(--g,0px))`. Prova: `node test/fondo.mjs`.

## Bordi delle mappe
Fuori dalla mappa `www/js/cornice.js` disegna il paesaggio riflesso, sfocato e sfumato nel colore di sfondo. Si rifà solo quando cambia il disegno della mappa. Le mappe del mondo che si ripetono e il globo non ne hanno bisogno.

## Stile da comando e campo di battaglia
Pannelli scuri con filetti d'ottone: ultima sezione di `www/style.css`, e il tema scuro di `www/tattica.html` per le battaglie a esagoni. Un pannello con sfondo sfumato ha anche un `background-color` pieno: `fondo.js` lo legge per colorare la striscia dell'iPhone.
La battaglia usa tutto lo schermo: `campo()` in `battleview.js` mette scena, ritratti, barre delle forze e dadi; `s.hud` in `scene.js` adatta le proporzioni. La TV (`#tvb`) tiene la disposizione a riquadri. Con «riduci movimento» il tremolio dei colpi non c'è.

## Rilievo, miniature, notizie e momenti importanti
- `www/js/rilievo.js` calcola una volta per mappa le ombre dei monti (`rilievo`) e le macchie del mare (`mare`), partendo dai segni del terreno già presenti: nessun dato in più da scrivere per una mappa nuova.
- `mini()` in `mapview.js` disegna fanteria, artiglieria e carri con le figure di `units.js`, tenute in memoria. Navi e aerei usano il simbolo; con lo stile NATO lo usano tutti.
- `toast(t)` mostra subito una risposta a chi tocca, `toast(t,1)` e `tell(t)` mettono la notizia in fila: un avviso alla volta.
- `momento(i,n)` annuncia la caduta di una capitale o di una città chiave. Non compare nel tutorial, a velocità massima o con le animazioni spente, e non blocca i tocchi.

## Pannelli
- `show(html,basso)` in `ui.js`: con `basso` il pannello parte ridotto a testata, linguette e pulsanti. Le linguette nascono dai titoli `h3`; `data-b` è il nome corto, `data-n` il numero nel bollino rosso.
- Sugli schermi larghi (`LAT`, stessa condizione in `style.css`) il pannello sta a sinistra, non si riduce mai e `map.ox` sposta l'inquadratura.
- Il campo di battaglia si accorcia secondo il numero di righe (`--rg`), così gli elenchi restano interi.

## Tastiera, scosse, avvio
- Frecce, `+`, `−` ed `Esc` valgono solo quando la mappa è scoperta; `map.tasti(dx,dy)` la fa scorrere finché si tiene premuto. Nelle battaglie a esagoni ci pensa `tattica/gioco.js`.
- `peso(n)` in `battleview.js` decide la forza della scossa (1-2, 3-5, da 6 perdite in su) e la grandezza del numero sul campo. L'interruttore è `cfg.scos`, salvato con l'aspetto; vale anche per gli esagoni (`Vista.salda`).
- `map.attesa` evita di disegnare la mappa prima che ci sia una partita da mostrare: all'avvio è un disegno intero in meno.
- Prova: `node test/tasti.mjs`.

## Che cosa si carica quando
Fino al menu si scaricano motore, interfaccia, mappa del mondo e, di ogni guerra, solo i dati del menu. Il resto passa da `www/js/carica.js`.

| Quando | Che cosa |
|---|---|
| Avvio | codice, `mapdata.js`, `pacchi/<id>/{index,nazioni,guerra}.js` (`PACCHI`), `ere/<era>.js`, `lang/<lingua>.js` se non è italiano |
| Dopo il menu | `anteprime.js` (mappe semplificate e ritratti per scegliere la guerra), poi il service worker con tutto il codice, le mappe e le immagini |
| Quando si apre una guerra | mappa e rilievo (`mappe/<id>.js`, `-terra.js`), anche per le guerre vecchie con una mappa propria; per i pacchetti comandanti, carte, scene, regole, `lang/<lingua>-<id>.js` e, la prima volta, le figure delle epoche (`ere/figure.js`) |
| Al primo ascolto | musica e rumori delle altre epoche; poi restano in memoria. Senza rete e mai ascoltati: la guerra si gioca senza la loro musica |

- **Regola**: prima di `setScenario`, `newGame`, `migrate` o di mostrare un volto si aspetta `apri(scenario)` di `modes.js` (o `carica(teatro)`). Se manca, `teatro()` dà l'errore «Guerra non ancora caricata». In `ui.js` si usa `pronti(…)`: dopo un quarto di secondo mostra «Carico la guerra…», se la rete manca offre «Riprova».
- **Tabelle**: chi ne ha una da riempire (carte, volti, indole, figure, lingue) si iscrive con `quando(f)`; `f` riceve anche le guerre già arrivate. Non si legge `PACCHI[k].chi` o `.carte` al momento dell'importazione.
- **Strade coperte**: nuova partita, «Continua», partite salvate, file importato (`SV.scenariNelFile` prima di `SV.leggi`, che altrimenti scarterebbe la partita), comandanti, rivincita, sala. In rete ospite e TV passano da `inFila`: i messaggi aspettano la guerra e poi si applicano nello stesso ordine; finché non arriva si riprova da soli.
- **Versioni**: `versione.js` è scritto da `tools/sw.mjs`. Prima di aprire una guerra la pagina lo rilegge: se il sito è cambiato si ricarica una volta, così non si mescolano file vecchi e nuovi. Con il service worker attivo i file vengono tutti dalla stessa memoria e non succede mai.
- **File generati** da `npm run -s sw`: `pacchi.js`, `lang/*`, `anteprime.js`, `versione.js`, `sw.js`. Non si correggono a mano.
- **Prove**: `test/pigra.test.mjs` (ogni guerra da sola è identica a tutte insieme; nulla di pesante all'avvio) e `node test/avvio-freddo.mjs [cartella] [parti]` (15 guerre a freddo, salvataggi, file, rete con mappa in ritardo, guasti, versione nuova, lingue, comandanti, medagliere, senza rete). `test/avvio.mjs` è l'aiuto comune delle altre prove. Le prove senza browser importano `test/tutto.mjs` per prima cosa.

## Avviso di versione nuova

`pwa.js` segue il service worker: quando una versione nuova è scaricata e aspetta, il menu mostra in alto «C'è una versione nuova» con «Aggiorna ora» e «Più tardi». Compare solo nel menu, mai durante una partita. «Aggiorna ora» manda `subentra` al service worker, che subentra solo se il gioco è aperto in una finestra sola; altrimenti risponde `altre` e il menu chiede di chiudere le altre. Al ritorno nell'app il controllo si ripete, al massimo ogni mezz'ora. Chi ha una versione più vecchia dell'avviso non può vederlo: per quella volta chiude il gioco del tutto e lo riapre. Prova: `node test/nuova.mjs [cartella] [lingua] [p=320x568]`.
