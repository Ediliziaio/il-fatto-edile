# Mappa di differenziazione — rete editoriale edilizia (Domus Group)

> **Documento di riferimento unico.** Prima di riposizionare uno di questi siti,
> leggere questa mappa e aggiornarla nello stesso commit. Senza un riferimento
> condiviso, sessioni parallele riassegnano gli stessi territori e ricreano la
> sovrapposizione che la differenziazione deve eliminare — è già successo.

Ultimo aggiornamento: 2026-12-07 (campi riassegnati e confermati dal titolare)

## Perché esiste

Otto siti dello stesso editore trattavano gli stessi temi presentandosi allo
stesso modo (*"News, bonus e guide per l'edilizia italiana"* su quasi tutti).
Google indicizza ciò che aggiunge valore al suo indice: il settimo sito che
ripete gli stessi contenuti non ne aggiunge, quindi viene scansionato e non
indicizzato. La differenziazione serve a dare a ciascun dominio una ragione
d'esistere autonoma.

**Regola:** un territorio, un sito. L'assegnazione si fonda sul contenuto che il
sito **ha già**, non su un'idea a tavolino.

## Assegnazione

Confermata dal titolare il 7 dicembre 2026, insieme a una regola: **nessuna
fusione**. Ogni testata resta un sito a sé e deve farsi indicizzare da sola.
Sostituisce l'assegnazione del 1° settembre 2026 (in cui ilcardine teneva anche
gli impianti, edilizia24ore l'attualità e ilgiornaleedile i comparatori).
Riferimento completo: `PIANO-SEO-INDICIZZAZIONE.md` §4.1 nel repository
principale.

| Sito | Territorio esclusivo |
|---|---|
| **ilgiornaleedile.it** | Fotovoltaico, accumulo e comunità energetiche |
| **gazzettaedile.it** | Impianti della casa: pompe di calore, caldaie, clima |
| **ilcardine.it** | Involucro e riqualificazione energetica: cappotto, APE, case green |
| **corrieredile.it** | Imprese e appalti: gare, subappalti, codice dei contratti |
| **ilfattoedile.it** | Cantiere e sicurezza: ponteggi, D.Lgs. 81, patente a crediti, materiali in opera |
| **edilizia24ore.it** | Bonus e fisco edilizio |
| **rassegnaedile.it** | Mercato e prezzi: materiali, listini, costi, immobiliare |
| **mediaedile.it** | Prodotti e marchi: classifiche, produttori, dati aperti |
| **guidaedile.it** | Guide pratiche per privati: ristrutturare, permessi, sanatorie |
| **guidaserramenti.it** | Serramenti per chi compra: scegliere, prezzi, bonus |
| **infissimedia.it** | Serramenti per il serramentista: posa, ordini, consegne, vendita |

Come si applica:

1. Gli articoli nuovi escono solo nel campo della testata.
2. Quelli fuori campo restano online; i più vicini al campo di un'altra testata
   si riscrivono con l'angolo della propria (sul Giornale Edile una pompa di
   calore si tratta «abbinata al fotovoltaico»).
3. I doppioni dello stesso tema sulla stessa testata si uniscono con un 301
   interno al sito. Mai un 301 da una testata all'altra per un sito intero.

Gli asset già costruiti restano dove sono: l'Osservatorio prezzi (rassegna),
l'Indice produttori (mediaedile), i comparatori (ilgiornaleedile), checklist e
domande (ilfattoedile).

## Distinzioni delicate da presidiare

Alcuni confini sono sottili e vanno tenuti espliciti nei testi, altrimenti
ricollassano:

- **mediaedile vs ilgiornaleedile** — la *classifica* esprime una graduatoria
  redazionale ("i 5 migliori produttori"); il *comparatore* affianca specifiche
  e criteri e lascia scegliere il lettore. Se ilgiornaleedile inizia a
  pubblicare classifiche, la distinzione sparisce.
- **edilizia24ore vs corrieredile vs ilfattoedile** — bonus e fisco
  (24ore), appalti e imprese (corriere), cantiere e sicurezza (ilfatto). Il
  rischio è che tutti e tre scivolino su "news di settore".
- **gazzettaedile vs ilgiornaleedile vs ilcardine** — impianti (gazzetta),
  fotovoltaico (giornale), involucro (cardine): la pompa di calore sta da
  gazzetta; sul giornale si tratta solo abbinata al fotovoltaico, sul cardine
  solo dentro una riqualificazione dell'involucro.
- **guidaserramenti vs infissimedia** — chi compra (guidaserramenti) contro chi
  vende e posa (infissimedia). Una classifica di prodotti per il cliente finale
  sta su guidaserramenti, non su infissimedia.
- **rassegnaedile vs tutti** — i prezzi sono trasversali: gli altri siti possono
  citare costi dentro le loro guide, ma l'**indice aggregato dei prezzi** resta
  di rassegnaedile.

## Cosa serve a ciascun sito, oltre al posizionamento

Il titolo differenziato è necessario ma non sufficiente. Ogni sito dovrebbe
avere **un asset che gli altri non possono replicare** — è ciò che dà a Google
una ragione concreta per indicizzarlo:

- fatto: rassegnaedile (Osservatorio prezzi, 79 voci), mediaedile (Indice
  produttori, 144 marchi), ilgiornaleedile (7 comparatori), ilfattoedile
  (Indice checklist 159 controlli + Indice domande 129 risposte)
- da fare: ilcardine, edilizia24ore, corrieredile

## Avvertenza operativa

Più sessioni hanno lavorato in parallelo su questi repository sovrascrivendosi:
in un caso lo stesso sito dichiarava due identità diverse in file diversi
(`index.html` contro il titolo renderizzato). Prima di modificare, verificare
sempre `git log` e lo stato del working tree.

## Deviazioni corrette

- **2026-09-01 — ilfattoedile.it**: una sessione parallela lo aveva riposizionato
  su *"Imprese, professioni e politiche delle costruzioni"* (title, `SITE`,
  `llms.txt`), invadendo il territorio B2B di corrieredile.it — esattamente la
  collisione che questa mappa avverte di evitare. Riportato al territorio
  assegnato («Cantiere e pratica professionale») in title, meta, `llms.txt`,
  chi-siamo e intro di rubrica, e dotato dell'asset che gli mancava.
