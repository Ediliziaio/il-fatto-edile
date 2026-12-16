import { useRef, useState, type CSSProperties, type FormEvent } from "react";
import { inviaLead } from "@/lib/eicLead";
import "./modulo-autore.css";

const PROFESSIONI = [
  "Giornalista professionista",
  "Giornalista pubblicista",
  "Architetto",
  "Ingegnere",
  "Geometra o perito",
  "Commercialista o consulente",
  "Avvocato o notaio",
  "Titolare o dipendente di impresa",
  "Artigiano, installatore o posatore",
  "Docente o ricercatore",
  "Studente",
  "Altro"
];

interface Props {
  /** Modulo «Diventa autore» di questa testata nel CRM. */
  formId: string;
  argomenti: string[];
  esempio: string;
  privacyHref: string;
  colore: string;
}

/** Candidatura di un autore: la conferma compare solo dopo che il CRM ha accettato. */
export default function ModuloAutore({ formId, argomenti, esempio, privacyHref, colore }: Props) {
  const [stato, setStato] = useState<"pronto" | "invio" | "inviato" | "errore">("pronto");
  const inCorso = useRef(false);

  async function invia(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (inCorso.current) return;
    const dati = new FormData(e.currentTarget);
    const campo = (nome: string) => String(dati.get(nome) ?? "").trim();
    // Campo nascosto alle persone: se è compilato è un programma automatico.
    if (campo("sito_web")) return setStato("inviato");
    inCorso.current = true;
    setStato("invio");
    try {
      await inviaLead(formId, {
        nome: campo("nome"),
        cognome: campo("cognome"),
        email: campo("email"),
        telefono: campo("telefono"),
        professione: campo("professione"),
        argomento: campo("argomento"),
        proposta: campo("proposta"),
        presentazione: campo("presentazione"),
        profilo: campo("profilo") || "Non indicato",
        originalita: campo("originalita"),
        privacy: campo("privacy"),
      });
      setStato("inviato");
    } catch {
      // Quanto scritto resta nel modulo: si può riprovare subito.
      setStato("errore");
    } finally {
      inCorso.current = false;
    }
  }

  if (stato === "inviato") {
    return (
      <div className="ma ma-ok" id="candidatura" role="status" style={{ "--ma-colore": colore } as CSSProperties}>
        <strong>Candidatura ricevuta, grazie.</strong>
        <span>La redazione leggerà la tua proposta. Se è adatta alla testata ti scriviamo all’email che hai indicato.</span>
      </div>
    );
  }

  return (
    <form className="ma" id="candidatura" onSubmit={invia} style={{ "--ma-colore": colore } as CSSProperties}>
      <div className="ma-campo">
        <label htmlFor="ma-nome">Nome</label>
        <input id="ma-nome" name="nome" autoComplete="given-name" maxLength={80} required />
      </div>
      <div className="ma-campo">
        <label htmlFor="ma-cognome">Cognome</label>
        <input id="ma-cognome" name="cognome" autoComplete="family-name" maxLength={80} required />
      </div>
      <div className="ma-campo">
        <label htmlFor="ma-email">Email</label>
        <input id="ma-email" name="email" type="email" autoComplete="email" maxLength={160} required />
      </div>
      <div className="ma-campo">
        <label htmlFor="ma-telefono">Telefono <span>(facoltativo)</span></label>
        <input id="ma-telefono" name="telefono" type="tel" autoComplete="tel" maxLength={30} />
      </div>
      <div className="ma-campo">
        <label htmlFor="ma-professione">Professione</label>
        <select id="ma-professione" name="professione" defaultValue="" required>
          <option value="" disabled>Scegli</option>
          {PROFESSIONI.map((p) => <option key={p}>{p}</option>)}
        </select>
      </div>
      <div className="ma-campo">
        <label htmlFor="ma-argomento">Di cosa vuoi scrivere</label>
        <select id="ma-argomento" name="argomento" defaultValue="" required>
          <option value="" disabled>Scegli</option>
          {argomenti.map((a) => <option key={a}>{a}</option>)}
          <option>Altro</option>
        </select>
      </div>
      <div className="ma-campo ma-largo">
        <label htmlFor="ma-proposta">L’articolo che proponi</label>
        <textarea id="ma-proposta" name="proposta" rows={5} minLength={40} maxLength={4000} placeholder={esempio} required />
      </div>
      <div className="ma-campo ma-largo">
        <label htmlFor="ma-presentazione">Presentati</label>
        <textarea id="ma-presentazione" name="presentazione" rows={4} minLength={40} maxLength={3000} placeholder="Che lavoro fai, da quanto, ed eventuale albo o ordine di iscrizione." required />
      </div>
      <div className="ma-campo ma-largo">
        <label htmlFor="ma-profilo">Link al profilo o ad articoli già usciti <span>(facoltativo)</span></label>
        <input id="ma-profilo" name="profilo" maxLength={600} placeholder="LinkedIn, sito personale, articoli" />
      </div>
      <div className="ma-trappola" aria-hidden="true">
        <label htmlFor="ma-sito">Non compilare</label>
        <input id="ma-sito" name="sito_web" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="ma-spunta ma-largo">
        <input type="checkbox" name="originalita" value="Sì" required />
        <span>Proporrò testi scritti da me e inediti, e dichiarerò eventuali rapporti con le aziende di cui parlo.</span>
      </label>
      <label className="ma-spunta ma-largo">
        <input type="checkbox" name="privacy" value="Sì" required />
        <span>Ho letto l’<a href={privacyHref}>informativa privacy</a>.</span>
      </label>
      {stato === "errore" && (
        <p className="ma-errore ma-largo" role="alert">Invio non riuscito. Quello che hai scritto è ancora qui: riprova tra poco.</p>
      )}
      <button className="ma-largo" type="submit" disabled={stato === "invio"}>
        {stato === "invio" ? "Invio in corso…" : "Invia la candidatura"}
      </button>
    </form>
  );
}
