import { Link } from 'react-router';
import { ARTICLES, SITE, byFormat } from '@/data/articles';
import { useSeo } from '@/lib/seo';
import type { Article, ArticleFormat } from '@/types/article';
import { RigaRegistro } from '@/components/Registro';
import AdSlot from '@/components/AdSlot';
import Apertura from '@/components/Apertura';
import ApriPagina from '@/components/ApriPagina';
import Mosaico from '@/components/Mosaico';
import RimandoControlli from '@/components/RimandoControlli';

const META: Record<ArticleFormat, { title: string; intro: string; path: string }> = {
  top5: {
    title: 'Le guide Top 5',
    intro: 'Selezione ragionata e sempre aggiornata: le cinque cose da sapere su bonus, materiali, strumenti e tendenze del settore delle costruzioni.',
    path: '/top-5',
  },
  top10: {
    title: 'Le classifiche Top 10',
    intro: 'Le dieci risposte essenziali alle domande più cercate da imprese, tecnici e privati: classifiche complete, verificabili e scritte da chi conosce il cantiere.',
    path: '/top-10',
  },
  news: {
    title: 'News dall\u2019edilizia',
    intro: 'Le ultime notizie dal comparto costruzioni: normativa, mercato, cantieri e innovazione, con i fatti essenziali spiegati subito.',
    path: '/news',
  },
};

export function FormatPage({ format }: { format: ArticleFormat }) {
  const meta = META[format];
  const articles = byFormat(format);

  useSeo({
    title: `${meta.title} | ${SITE.name}`,
    description: meta.intro,
    canonical: `${SITE.domain}${meta.path}`,
  });

  const [first, ...rest] = articles;

  return (
    <main className="mx-auto max-w-7xl px-4 pt-5 md:pt-6">
      <ApriPagina titolo={meta.title} nota={`${articles.length} articoli`}>
        <p>{meta.intro}</p>
      </ApriPagina>
      {first && (
        <div className="mt-7 grid gap-x-10 gap-y-7 lg:grid-cols-[minmax(0,1fr)_300px]">
          <Apertura article={first} sezione />
          <aside className="flex flex-col gap-6 sm:flex-row lg:flex-col">
            <AdSlot format="rectangle" className="sm:!w-[300px]" />
            <RimandoControlli articles={articles} titolo="da queste guide" />
          </aside>
        </div>
      )}
      <section aria-label={`Altri articoli: ${meta.title}`} className="mt-8 border-t-[6px] border-nero pt-6">
        <Mosaico articles={rest} inserto={<AdSlot format="halfpage" />} altezzaInserto={610} />
      </section>
    </main>
  );
}

export function ArchivePage() {
  useSeo({
    title: `Archivio: tutti gli articoli | ${SITE.name}`,
    description: 'L\u2019archivio completo degli articoli de Il Fatto Edile: guide, classifiche e notizie sul mondo delle costruzioni.',
    canonical: `${SITE.domain}/archivio`,
  });

  // registro per mese, dal più recente
  const mesi: { mese: string; articoli: Article[] }[] = [];
  for (const a of ARTICLES) {
    const mese = new Date(`${a.publishedAt}T12:00:00`).toLocaleDateString('it-IT', { month: 'long', year: 'numeric' });
    if (mesi.at(-1)?.mese !== mese) mesi.push({ mese, articoli: [] });
    mesi.at(-1)!.articoli.push(a);
  }

  return (
    <main className="mx-auto max-w-7xl px-4 pt-5 md:pt-6">
      <ApriPagina titolo="Archivio">
        <p>{ARTICLES.length} articoli pubblicati</p>
      </ApriPagina>
      {mesi.map(({ mese, articoli }) => (
        <section key={mese} className="mt-8 grid border-t-[6px] border-nero pt-3 md:grid-cols-[190px_minmax(0,1fr)] md:gap-x-10">
          <h2 className="titolo pb-2 text-[30px] md:sticky md:top-4 md:self-start">{mese[0].toUpperCase() + mese.slice(1)}</h2>
          <div className="divide-y divide-nero">
            {articoli.map((a) => <RigaRegistro key={a.slug} article={a} />)}
          </div>
        </section>
      ))}
      <p className="mt-8">
        <Link to="/" className="collegamento inline-block py-2 text-[17px]">Torna alla prima pagina</Link>
      </p>
    </main>
  );
}
