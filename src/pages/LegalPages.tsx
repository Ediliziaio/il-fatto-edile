import ContactForm from "../components/ContactForm";
import type { ReactNode } from 'react';
import ApriPagina from '@/components/ApriPagina';
import PagineTestata from '@/components/PagineTestata';
import { SITE } from '@/data/articles';
import { useSeo } from '@/lib/seo';

function LegalLayout({
  title,
  updated,
  modulo,
  legale = false,
  children,
}: {
  title: string;
  updated: string;
  /** modulo da tenere accanto al testo, al posto della colonna di servizio */
  modulo?: ReactNode;
  legale?: boolean;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto max-w-7xl px-4 pt-5 md:pt-6">
      <ApriPagina titolo={title}>
        {legale && <p>Informazioni legali</p>}
        <p>Ultimo aggiornamento: {updated}</p>
      </ApriPagina>
      {modulo ? (
        <div className="mt-7 grid gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          {modulo}
          <div className="min-w-0 [&>*:first-child]:mt-0">{children}</div>
        </div>
      ) : (
        <div className="mt-7 grid gap-x-12 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0 max-w-[760px] [&>*:first-child]:mt-0">{children}</div>
          <PagineTestata />
        </div>
      )}
    </main>
  );
}

const H2 = ({ children }: { children: ReactNode }) => (
  <h2 className="titolo mt-8 text-[31px]">{children}</h2>
);
const H3 = ({ children }: { children: ReactNode }) => (
  <h3 className="titolo mt-6 text-[24px]">{children}</h3>
);
const P = ({ children }: { children: ReactNode }) => (
  <p className="mt-3 text-[17.5px] leading-[1.6]">{children}</p>
);
const UL = ({ items }: { items: string[] }) => (
  <ul className="mt-3 list-[square] space-y-2 pl-6 text-[17px] leading-[1.5]">
    {items.map((it, i) => (
      <li key={i}>{it}</li>
    ))}
  </ul>
);

export function PrivacyPage() {
  useSeo({
    title: `Privacy Policy | ${SITE.name}`,
    description:
      'Informativa sul trattamento dei dati personali ai sensi del Regolamento (UE) 2016/679 (GDPR) del sito Il Fatto Edile: titolare, finalità, basi giuridiche, diritti degli interessati.',
    canonical: `${SITE.domain}/privacy`,
  });

  return (
    <LegalLayout legale title="Privacy Policy" updated="21 luglio 2026">
      <P>
        La presente informativa descrive le modalità di trattamento dei dati personali degli utenti che consultano il
        sito {SITE.name} (di seguito, il «Sito»), ai sensi dell’art. 13 del Regolamento (UE) 2016/679 («GDPR») e
        della normativa nazionale vigente in materia di protezione dei dati personali.
      </P>

      <H2>1. Titolare del trattamento</H2>
      <P>
        Titolare del trattamento è Domus Group S.r.l., P.IVA 13132010961, con sede legale in Via Aurelio Saffi 29,
        20123 Milano (MI), Italia, editore di {SITE.name} (di seguito, il «Titolare»). Per qualsiasi richiesta
        relativa alla privacy è possibile scrivere all’indirizzo email privacy@ilfattoedile.it.
      </P>

      <H2>2. Tipologie di dati raccolti</H2>
      <H3>Dati di navigazione</H3>
      <P>
        I sistemi informatici e le procedure software preposte al funzionamento del Sito acquisiscono, nel normale
        esercizio, alcuni dati la cui trasmissione è implicita nell’uso dei protocolli di comunicazione Internet:
        indirizzi IP, tipo di browser, sistema operativo, orari delle richieste e parametri relativi al dispositivo.
        Questi dati vengono utilizzati al solo fine di ricavare informazioni statistiche anonime sull’uso del
        Sito e per controllarne il corretto funzionamento.
      </P>
      <H3>Dati forniti volontariamente</H3>
      <P>
        L’iscrizione alla newsletter e l’invio di richieste tramite i recapiti pubblicati comportano la
        raccolta dell’indirizzo email e degli eventuali dati inseriti volontariamente nel messaggio (nome,
        cognome, ragione sociale).
      </P>
      <H3>Cookie</H3>
      <P>
        Per il dettaglio sui cookie utilizzati dal Sito, sulle finalità e sulle modalità di gestione del consenso si
        rimanda alla Cookie Policy.
      </P>

      <H2>3. Finalità e basi giuridiche del trattamento</H2>
      <UL
        items={[
          'Erogazione dei contenuti editoriali e funzionamento tecnico del Sito — legittimo interesse del Titolare (art. 6, par. 1, lett. f GDPR).',
          'Invio della newsletter richiesta — esecuzione di misure precontrattuali e contrattuali (art. 6, par. 1, lett. b GDPR).',
          'Risposta alle richieste inviate ai recapiti di contatto — legittimo interesse e misure precontrattuali.',
          'Analisi statistiche aggregate sull’utilizzo del Sito — consenso dell’interessato, ove raccolto tramite il cookie banner (art. 6, par. 1, lett. a GDPR).',
          'Pubblicità personalizzata e profilazione — esclusivamente previo consenso espresso tramite il cookie banner.',
          'Adempimento di obblighi di legge, regolamenti o normativa comunitaria (art. 6, par. 1, lett. c GDPR).',
        ]}
      />

      <H2>4. Modalità del trattamento e conservazione</H2>
      <P>
        Il trattamento è effettuato con strumenti informatici e telematici, con logiche strettamente correlate alle
        finalità indicate e con misure di sicurezza idonee a garantire riservatezza e integrità dei dati. I dati della
        newsletter sono conservati fino a richiesta di cancellazione; i dati di contatto per il tempo necessario a
        gestire la richiesta; i log di navigazione secondo i tempi tecnici del fornitore di hosting.
      </P>

      <H2>5. Comunicazione e diffusione dei dati</H2>
      <P>
        I dati non sono diffusi. Possono venire a conoscenza dei dati soggetti autorizzati dal Titolare e fornitori di
        servizi tecnici (hosting, manutenzione, invio newsletter) nominati, ove ricorra, responsabili del trattamento
        ai sensi dell’art. 28 GDPR. L’elenco aggiornato dei responsabili è disponibile su richiesta.
      </P>

      <H2>6. Diritti degli interessati</H2>
      <P>In qualità di interessato, l’utente può esercitare in qualsiasi momento i diritti previsti dagli artt. 15-22 GDPR:</P>
      <UL
        items={[
          'Accesso ai dati personali e alle informazioni sul trattamento.',
          'Rettifica dei dati inesatti e integrazione di quelli incompleti.',
          'Cancellazione dei dati («diritto all’oblio»), nei casi previsti.',
          'Limitazione e opposizione al trattamento.',
          'Portabilità dei dati, per i trattamenti basati su consenso o contratto.',
          'Revoca del consenso in qualsiasi momento, senza pregiudicare la liceità del trattamento precedente.',
        ]}
      />
      <P>
        Le richieste possono essere inviate a privacy@ilfattoedile.it. Resta fermo il diritto di proporre reclamo
        all’autorità di controllo competente (Garante per la protezione dei dati personali — www.garanteprivacy.it).
      </P>

      <H2>7. Modifiche alla presente informativa</H2>
      <P>
        Il Titolare può aggiornare la presente informativa per adeguarla a modifiche normative o dei servizi offerti.
        La versione vigente è quella pubblicata su questa pagina con l’indicazione della data di ultimo
        aggiornamento.
      </P>
    </LegalLayout>
  );
}

export function CookiePolicyPage() {
  useSeo({
    title: `Cookie Policy | ${SITE.name}`,
    description:
      'Cookie policy del sito Il Fatto Edile: cosa sono i cookie, quali utilizziamo (tecnici, analitici, marketing), come gestire o revocare il consenso.',
    canonical: `${SITE.domain}/cookie-policy`,
  });

  const reopenBanner = () => {
    localStorage.removeItem('ife-cookie-consent-v1');
    window.dispatchEvent(new Event('ife-open-cookie-banner'));
  };

  return (
    <LegalLayout legale title="Cookie Policy" updated="21 luglio 2026">
      <P>
        La presente Cookie Policy descrive l’utilizzo dei cookie e degli strumenti di tracciamento sul sito{' '}
        {SITE.name}, in conformità al GDPR, al Codice Privacy (D.Lgs. 196/2003 come novellato) e alle Linee guida del
        Garante per la protezione dei dati personali in materia di cookie.
      </P>

      <H2>1. Cosa sono i cookie</H2>
      <P>
        I cookie sono piccoli file di testo che i siti visitati inviano al dispositivo dell’utente, dove vengono
        memorizzati per essere ritrasmessi agli stessi siti alla visita successiva. Consentono il funzionamento
        tecnico del sito, la raccolta di statistiche e — previo consenso — la personalizzazione dei contenuti e della
        pubblicità.
      </P>

      <H2>2. Cookie utilizzati da questo sito</H2>
      <H3>a) Cookie tecnici (necessari)</H3>
      <P>
        Indispensabili per il funzionamento del Sito e per la memorizzazione delle preferenze espresse sul consenso.
        Non richiedono il consenso dell’utente.
      </P>
      <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="Cookie tecnici">
        <table className="w-full min-w-[520px] border-collapse border-b-2 border-nero text-[16px]">
          <thead>
            <tr>
              <th scope="col" className="bg-nero px-3 py-2.5 text-left font-semibold text-white">Nome</th>
              <th scope="col" className="bg-nero px-3 py-2.5 text-left font-semibold text-white">Finalità</th>
              <th scope="col" className="bg-nero px-3 py-2.5 text-left font-semibold text-white">Durata</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="px-3 py-2.5">ife-cookie-consent-v1</td>
              <td className="px-3 py-2.5">Memorizza le scelte espresse nel cookie banner</td>
              <td className="px-3 py-2.5">12 mesi</td>
            </tr>
          </tbody>
        </table>
      </div>

      <H3>b) Cookie di analisi (previo consenso)</H3>
      <P>
        Utilizzati per raccogliere informazioni statistiche, in forma aggregata e anonimizzata, sul numero di utenti e
        sulle pagine visitate. Vengono installati solo se l’utente presta il consenso tramite il banner o le
        preferenze.
      </P>

      <H3>c) Cookie di marketing e profilazione (previo consenso)</H3>
      <P>
        Utilizzati per mostrare annunci pubblicitari pertinenti negli spazi dedicati del Sito e per misurare
        l’efficacia delle campagne, anche da parte di partner terzi. Vengono installati esclusivamente previo
        consenso espresso.
      </P>

      <H2>3. Gestione del consenso</H2>
      <P>
        Al primo accesso viene mostrato un banner che consente di accettare tutti i cookie, rifiutare quelli non
        necessari o personalizzare le preferenze per categoria. La scelta viene conservata per 12 mesi e può essere
        modificata in qualsiasi momento.
      </P>
      <p className="mt-6">
        <button
          onClick={reopenBanner}
          className="pulsante"
        >
          Modifica le preferenze cookie
        </button>
      </p>
      <P>
        È inoltre possibile gestire o eliminare i cookie direttamente dalle impostazioni del proprio browser. La
        disattivazione dei cookie tecnici può compromettere il funzionamento del Sito.
      </P>

      <H2>4. Titolare e contatti</H2>
      <P>
        Per qualsiasi informazione relativa all’uso dei cookie è possibile scrivere a privacy@ilfattoedile.it. Per
        le informazioni complete sul trattamento dei dati personali si rimanda alla Privacy Policy.
      </P>
    </LegalLayout>
  );
}

export function ChiSiamoPage() {
  useSeo({
    title: `Chi siamo | ${SITE.name}`,
    description:
      'Il Fatto Edile si occupa di cantiere e sicurezza: la linea editoriale, il metodo di verifica dei contenuti, la redazione e l’editore.',
    canonical: `${SITE.domain}/chi-siamo`,
  });

  return (
    <LegalLayout title="Chi siamo" updated="21 luglio 2026">
      <P>
        <strong>{SITE.name}</strong> si occupa di <strong>cantiere e sicurezza</strong>: ponteggi e opere
        provvisionali, obblighi del D.Lgs. 81/2008, organizzazione del cantiere, BIM e materiali in opera. Scriviamo
        per imprese edili, direttori dei lavori, coordinatori della sicurezza e tecnici: cosa fare, in che ordine e
        cosa controllare prima e durante i lavori. Non graduatorie di prodotti, non listini, non cronaca di settore.
      </P>

      <H2>La missione editoriale</H2>
      <P>
        Chi apre un cantiere non ha bisogno di un’altra rassegna di notizie: ha bisogno di sapere cosa deve fare,
        in che ordine e cosa rischia se lo salta. Il Fatto Edile traduce norme, obblighi e prassi in elenchi di
        controlli verificabili, così che ogni guida si possa usare mentre si lavora, non solo leggere.
      </P>

      <H2>Cosa pubblichiamo</H2>
      <UL
        items={[
          'Indice delle checklist: tutti i controlli operativi delle nostre guide raccolti in un unico elenco navigabile, ambito per ambito.',
          'Guide Top 5: cinque punti operativi per volta — adempimenti, controlli, errori da evitare, criteri di scelta.',
          'Classifiche Top 10: dieci punti per coprire una pratica dall’inizio alla fine — permessi, verifiche, documenti.',
          'News: cosa cambia davvero in cantiere quando cambiano le regole, tradotto in adempimenti concreti.',
        ]}
      />

      <H2>Il metodo</H2>
      <P>
        Ogni contenuto è verificato prima della pubblicazione, riporta data di pubblicazione e di aggiornamento, ed è
        firmato dalla redazione. I punti operativi di ogni guida confluiscono nell’indice delle checklist, che resta
        la porta d’ingresso principale al sito. Le guide vengono riviste periodicamente per mantenerle allineate all’evoluzione
        normativa e di mercato. Le eventuali collaborazioni commerciali e i contenuti sponsorizzati sono sempre
        contrassegnati in modo riconoscibile.
      </P>

      <H2>La redazione</H2>
      <P>
        La redazione è composta da firme con aree di competenza stabili: ciascuna presidia un ambito specifico del
        comparto costruzioni e risponde dei contenuti che firma. Da ogni scheda si accede alla biografia, al contatto
        diretto e all’archivio completo degli articoli. Per la redazione centrale: redazione@ilfattoedile.it.
      </P>
      <P>
        Le firme corrispondono a desk tematici (Sicurezza e D.Lgs. 81/2008, Ponteggi e opere provvisionali,
        Organizzazione del cantiere, BIM e digitale, Materiali in opera): ogni contenuto è pubblicato a nome della
        redazione, che ne risponde nel suo insieme. Per segnalazioni e rettifiche: redazione@ilfattoedile.it.
      </P>
    </LegalLayout>
  );
}

export function ContattiPage() {
  useSeo({
    title: `Contatti e pubblicità | ${SITE.name}`,
    description:
      'Contatti de Il Fatto Edile: redazione, segnalazioni, ufficio commerciale e informazioni per le inserzioni pubblicitarie sul sito.',
    canonical: `${SITE.domain}/contatti`,
  });

  return (
    <LegalLayout title="Contatti e pubblicità" updated="21 luglio 2026" modulo={<ContactForm />}>
      <P>
        Per entrare in contatto con {SITE.name} puoi usare i recapiti qui sotto, scegliendo il canale più adatto alla
        tua richiesta.
      </P>

      <H2>Redazione</H2>
      <P>
        Per segnalazioni, comunicati stampa, correzioni e proposte di approfondimento:{' '}
        <strong>redazione@ilfattoedile.it</strong>. Leggiamo tutto: le segnalazioni dai cantieri e dalle imprese sono
        il cuore della nostra informazione.
      </P>

      <H2>Pubblicità e partnership</H2>
      <P>
        Il Sito dispone di spazi pubblicitari in diversi formati (leaderboard, half page, rectangle, in-article) in
        home page, nelle pagine di categoria e all’interno degli articoli. Per disponibilità, listini e progetti
        speciali — native advertising, contenuti sponsorizzati, DEM alla nostra community — scrivi a{' '}
        <strong>pubblicita@ilfattoedile.it</strong>.
      </P>

      <H2>Newsletter</H2>
      <P>
        Per problemi con l’iscrizione o la cancellazione dalla newsletter:{' '}
        <strong>newsletter@ilfattoedile.it</strong>. In ogni email è comunque presente il link di disiscrizione.
      </P>

      <H2>Privacy</H2>
      <P>
        Per l’esercizio dei diritti previsti dal GDPR (accesso, rettifica, cancellazione, opposizione):{' '}
        <strong>privacy@ilfattoedile.it</strong>. Dettagli nella Privacy Policy e nella Cookie Policy.
      </P>
    </LegalLayout>
  );
}
