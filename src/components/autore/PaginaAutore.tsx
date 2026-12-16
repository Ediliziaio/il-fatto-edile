import type { CSSProperties } from "react";
import ModuloAutore from "./ModuloAutore";
import "./modulo-autore.css";

interface Sezione {
  titolo: string;
  testo?: string[];
  elenco?: string[];
  /** true: l'elenco è una sequenza di passaggi. */
  passaggi?: boolean;
}

/** Candidature degli autori: i testi sono di questa testata, il modulo arriva al CRM. */
export const DESCRIZIONE = "Coordinatori, RSPP, direttori di cantiere: scrivi di sicurezza e organizzazione dei lavori su Il Fatto Edile. Come candidarsi come autore.";

const INTRO = "Il Fatto Edile traduce obblighi e buone pratiche in cose da controllare in cantiere. Chi quei controlli li fa ogni giorno può scriverne con noi.";

const PRIMA: Sezione[] = [
  {
    titolo: "Candidati se",
    elenco: [
      "sei coordinatore della sicurezza, RSPP, direttore dei lavori o capocantiere;",
      "ti occupi di formazione, ponteggi, macchine o opere provvisionali;",
      "sei giornalista e segui lavoro, infortuni e costruzioni;",
      "hai gestito un problema di cantiere che può servire ad altri."
    ]
  },
  {
    titolo: "Il taglio dei nostri articoli",
    testo: [
      "Pratico e verificabile. Un buon pezzo dice che cosa fare, in quale ordine, chi ne risponde e quale documento lo prova. Vanno bene liste di controllo, casi reali resi anonimi, confronti tra procedure.",
      "Lavoriamo su sicurezza e D.Lgs. 81/2008, ponteggi, organizzazione del cantiere, BIM e materiali in opera."
    ]
  }
];

const DOPO: Sezione[] = [
  {
    titolo: "Passo per passo",
    elenco: [
      "Invio della candidatura con una proposta precisa.",
      "Lettura in redazione e risposta via email se il tema ci interessa.",
      "Accordo su scaletta, riferimenti di legge e consegna.",
      "Revisione del testo e pubblicazione a tuo nome."
    ],
    passaggi: true
  },
  {
    titolo: "Che cosa chiediamo a chi firma",
    testo: [
      "Testi scritti da te e non pubblicati altrove, articoli di legge citati con precisione, nessun dato che permetta di riconoscere lavoratori o aziende coinvolti in un infortunio. Se collabori con un fornitore di cui parli, va indicato.",
      "La redazione si riserva la scelta finale. Compensi e continuità della collaborazione, quando ci sono, vengono concordati prima."
    ]
  }
];

function Sezioni({ voci }: { voci: Sezione[] }) {
  return voci.map(({ titolo, testo, elenco, passaggi }) => {
    const Elenco = passaggi ? "ol" : "ul";
    return (
      <section key={titolo}>
        <h2 className="font-serif font-black">{titolo}</h2>
        {testo?.map((t) => <p key={t}>{t}</p>)}
        {elenco && <Elenco>{elenco.map((v) => <li key={v}>{v}</li>)}</Elenco>}
      </section>
    );
  });
}

export default function PaginaAutore() {
  return (
    <div className="da" style={{ "--ma-colore": "#b91c1c" } as CSSProperties}>
      <p className="da-intro">{INTRO}</p>
      <a className="da-salta" href="#candidatura">Vai al modulo</a>
      <Sezioni voci={PRIMA} />
      <h2 className="font-serif font-black">Invia la candidatura</h2>
      <ModuloAutore
        formId="93e1ebce-be4f-453d-9833-de61c60b4a93"
        argomenti={["Sicurezza e D.Lgs. 81/2008","Ponteggi e opere provvisionali","Organizzazione del cantiere","BIM e digitale","Materiali in opera"]}
        esempio="Es. I dieci minuti prima di salire sul ponteggio: la verifica che faccio ogni mattina e cosa annoto sul registro."
        privacyHref="/privacy"
        colore="#b91c1c"
      />
      <Sezioni voci={DOPO} />
    </div>
  );
}
