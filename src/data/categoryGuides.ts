import type { CategorySlug } from '@/types/article';

export const CATEGORY_GUIDES: Partial<Record<CategorySlug, {
  title: string;
  intro: string;
  steps: { title: string; text: string }[];
  closing: string;
}>> = {
  sicurezza: {
    title: 'Sicurezza in cantiere: organizzare le informazioni prima dei lavori',
    intro: 'Questa sezione raccoglie le guide per preparare il confronto fra impresa, tecnici e persone che lavorano sul posto. Parti dall’attività da svolgere: chi arriva in cantiere, quali lavorazioni sono previste, quali accessi sono disponibili e quali informazioni devono essere condivise. Un elenco di documenti senza collegamento con il lavoro reale lascia aperte le domande più importanti.',
    steps: [
      {
        title: 'Descrivi il lavoro e le persone coinvolte',
        text: 'Prepara una descrizione delle attività previste e individua i referenti delle imprese coinvolte. Distingui chi decide, chi organizza e chi esegue. Per ogni passaggio annota a chi porre le domande e quali informazioni servono prima dell’ingresso sul posto. Non usare il nome generico di una lavorazione per dare per conosciute le condizioni del cantiere.',
      },
      {
        title: 'Collega i documenti alle attività',
        text: 'Nella guida agli adempimenti trovi i temi da approfondire, fra cui PSC e POS, incarichi, formazione e coordinamento. Usa l’articolo per preparare i quesiti ai professionisti incaricati. Nella cartella condivisa rendi riconoscibili versione, data, impresa e attività cui si riferisce ciascun documento: trovare un file è diverso dal sapere se descrive il lavoro che sta per iniziare.',
      },
      {
        title: 'Confronta accessi, consegne e lavorazioni',
        text: 'Annota le situazioni da chiarire sul posto: arrivo dei fornitori, deposito dei materiali, passaggi utilizzati dalle persone e presenza di altre imprese. Porta queste informazioni al confronto con i referenti competenti, senza trasformare una checklist generica in una valutazione dei rischi. Fotografie e disegni aiutano se indicano il punto osservato e la domanda da risolvere.',
      },
      {
        title: 'Registra ciò che cambia',
        text: 'Una nuova impresa, una consegna anticipata o una lavorazione diversa richiedono un passaggio di informazioni. Mantieni un registro semplice: cambiamento, referente informato, risposta ricevuta e punto ancora aperto. Quando prepari la riunione successiva, parti dalle domande rimaste senza risposta e collega le decisioni ai documenti aggiornati.',
      },
    ],
    closing: 'Per iniziare, apri la guida agli adempimenti riportata sopra e scegli il tema collegato al tuo lavoro. L’indice delle checklist aiuta a preparare la raccolta delle informazioni; le domande di cantiere permettono di approfondire un dubbio specifico. Conserva i riferimenti che servono al tuo caso e condividili con chi segue l’organizzazione del cantiere.',
  },
  eventi: {
    title: 'Fiere ed eventi edili: preparare una visita utile nel 2027',
    intro: 'Una visita a una fiera dell’edilizia funziona meglio quando parte da una domanda concreta: scegliere un materiale, confrontare un sistema di posa, capire un software o incontrare un fornitore. In questa sezione trovi gli articoli dedicati agli appuntamenti del settore. La data di pubblicazione di una notizia identifica l’edizione trattata: programma, accessi ed espositori dell’edizione che vuoi visitare vanno controllati sul sito dell’organizzatore.',
    steps: [
      {
        title: 'Scegli un obiettivo per la giornata',
        text: 'Scrivi quale decisione vuoi preparare e quali persone devono partecipare. Se cerchi un prodotto, porta le caratteristiche del progetto e le domande tecniche. Se valuti un software, descrivi un’attività che oggi ti fa perdere tempo. Un obiettivo preciso aiuta a selezionare gli incontri e a evitare di raccogliere soltanto brochure.',
      },
      {
        title: 'Controlla l’edizione sul sito ufficiale',
        text: 'Verifica date, sede, orari, modalità di ingresso e programma dei convegni direttamente con l’organizzatore. Controlla anche quali aziende siano presenti nell’edizione scelta. Un articolo su una visita precedente offre un contesto, ma non conferma la partecipazione di un espositore o lo svolgimento di un incontro futuro. Salva il riferimento della pagina consultata quando organizzi la trasferta.',
      },
      {
        title: 'Prepara domande confrontabili',
        text: 'Porta la stessa scheda ai fornitori che vuoi confrontare: impiego previsto, condizioni del progetto, documenti disponibili, tempi da discutere e assistenza richiesta. Chiedi quali dati manchino per formulare una proposta pertinente. Distingui le prestazioni dichiarate per il prodotto dalle condizioni della fornitura, della posa e del servizio: riguardano decisioni diverse.',
      },
      {
        title: 'Trasforma gli incontri in passaggi successivi',
        text: 'Dopo ogni incontro annota referente, prodotto discusso, documenti promessi e domanda ancora aperta. Al rientro confronta le risposte prima di chiedere un preventivo: una scheda incompleta rende difficile capire se due offerte comprendano le stesse cose. Conserva separatamente cataloghi, appunti e proposte, così potrai ritrovare il motivo per cui hai selezionato un’azienda.',
      },
    ],
    closing: 'Usa gli articoli della sezione per orientarti fra i temi degli eventi e l’archivio per approfondire materiali, digitale e organizzazione del lavoro. Se stai preparando una visita nel 2027, mantieni un elenco degli appuntamenti confermati dall’organizzatore e delle verifiche ancora da fare. Il risultato utile della giornata è una raccolta di risposte che ti permetta di scegliere il passaggio successivo.',
  },
};
