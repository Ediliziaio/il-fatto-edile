import { useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { CATEGORIES, SITE } from '@/data/articles';
import { inviaLead } from '@/lib/eicLead';
import Marchio from './Marchio';

type StatoIscrizione = 'idle' | 'invio' | 'ok' | 'errore';

export default function SiteFooter() {
  const [email, setEmail] = useState('');
  const [stato, setStato] = useState<StatoIscrizione>('idle');

  // l'iscrizione va al CRM Edilizia in Cloud con la campagna di provenienza;
  // la conferma compare solo quando il CRM ha accettato
  async function iscrivi(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (stato === 'invio') return;
    setStato('invio');
    try {
      await inviaLead(SITE.crmFormId, { email: email.trim(), tipo: 'newsletter' });
      setStato('ok');
    } catch {
      // l'email resta nel campo: si può riprovare senza riscriverla
      setStato('errore');
    }
  }

  return (
    <footer className="mt-14">
      {/* newsletter */}
      <div id="newsletter" className="scroll-mt-4 border-y-[6px] border-nero bg-giallo">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 py-7 md:grid-cols-2 md:items-center md:gap-12">
          <div>
            <h2 className="titolo text-[32px] md:text-[40px]">La newsletter del cantiere</h2>
            <p className="mt-1.5 max-w-xl text-[16px] leading-snug">
              Ogni mattina alle 7: normativa, bonus, mercato e le guide essenziali per chi costruisce. Gratis, senza spam.
            </p>
          </div>
          {stato === 'ok' ? (
            <p role="status" className="w-full border-[3px] border-nero bg-white p-4 text-[17px]">
              Iscrizione registrata per <strong>{email.trim()}</strong>. Grazie!
            </p>
          ) : (
            <div className="w-full">
              <form className="flex w-full" onSubmit={iscrivi}>
                <label htmlFor="nl-email" className="sr-only">Indirizzo email</label>
                <input
                  id="nl-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="La tua email"
                  aria-describedby={stato === 'errore' ? 'nl-errore' : undefined}
                  className="campo"
                />
                <button type="submit" disabled={stato === 'invio'} className="pulsante shrink-0 hover:!bg-white disabled:cursor-wait">
                  {stato === 'invio' ? 'Invio…' : 'Iscriviti'}
                </button>
              </form>
              {stato === 'errore' && (
                <p id="nl-errore" role="alert" className="mt-2 text-[16px] font-semibold">
                  Invio non riuscito. Riprova tra poco.
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="su-nero bg-nero text-white">
        <div className="mx-auto grid max-w-7xl gap-x-10 gap-y-7 px-4 pb-7 pt-9 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Marchio className="block h-[56px] w-[282px]" />
            <p className="mt-4 max-w-xs text-[16px] leading-snug text-filo">
              {SITE.tagline}. News, classifiche e guide per imprese edili, tecnici e professionisti delle costruzioni.
            </p>
          </div>
          {/* sul telefono i due elenchi di sezioni stanno affiancati */}
          <div className="grid grid-cols-2 gap-x-6 md:contents">
            <Colonna titolo="Sezioni" etichetta="Sezioni del sito" voci={CATEGORIES.slice(0, 4).map((c) => [`/categoria/${c.slug}`, c.label])} />
            <Colonna titolo="Approfondimenti" etichetta="Approfondimenti" voci={CATEGORIES.slice(4).map((c) => [`/categoria/${c.slug}`, c.label])} />
          </div>
          <Colonna
            titolo="Testata"
            etichetta="Informazioni"
            doppia
            voci={[
              ['/checklist', 'Indice checklist'],
              ['/domande', 'Domande e risposte'],
              ['/archivio', 'Archivio articoli'],
              ['/chi-siamo', 'Chi siamo'],
              ['/diventa-autore', 'Diventa autore'],
              ['/contatti', 'Contatti e pubblicità'],
              ['/privacy', 'Privacy Policy'],
              ['/cookie-policy', 'Cookie Policy'],
            ]}
          />
        </div>
        <div className="mx-auto max-w-7xl px-4 pb-7">
          <p className="border-t border-[#4A4A46] pt-4 text-[14px] leading-relaxed text-filo">
            © 2026 {SITE.name} — Periodico digitale di informazione sull’edilizia. Tutti i diritti riservati.
            <br />
            Editore: Domus Group S.r.l. — Via Aurelio Saffi 29, 20123 Milano (MI) — P.IVA 13132010961
          </p>
        </div>
      </div>
    </footer>
  );
}

function Colonna({ titolo, etichetta, voci, doppia = false }: { titolo: string; etichetta: string; voci: [string, string][]; doppia?: boolean }) {
  return (
    <nav aria-label={etichetta}>
      <h3 className="font-titolo text-[21px] font-extrabold leading-none text-giallo">{titolo}</h3>
      <ul className={`mt-2 ${doppia ? 'grid grid-cols-2 gap-x-6 md:block' : ''}`}>
        {voci.map(([to, label]) => (
          <li key={to}>
            <Link className="flex min-h-[40px] items-center text-[16px] leading-tight hover:underline md:min-h-[32px]" to={to}>{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
