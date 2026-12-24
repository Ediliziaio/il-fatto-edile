import { Link } from 'react-router';
import { SITE, CATEGORIES } from '@/data/articles';
import { useSeo } from '@/lib/seo';
import ApriPagina from '@/components/ApriPagina';

export default function NotFound() {
  useSeo({
    title: `Pagina non trovata | ${SITE.name}`,
    description: 'La pagina che stai cercando non esiste o è stata spostata.',
    canonical: SITE.domain,
    noindex: true,
  });

  return (
    <main className="mx-auto max-w-7xl px-4 pt-5 md:pt-6">
      <ApriPagina titolo="Pagina non trovata" nota="Errore 404">
        <p>
          La pagina che cerchi non esiste, è stata spostata o non è più disponibile. Riparti dalla home o
          scegli una sezione.
        </p>
      </ApriPagina>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link to="/" className="pulsante">Torna alla home</Link>
        <Link to="/archivio" className="pulsante-vuoto">Archivio articoli</Link>
      </div>
      <nav aria-label="Sezioni" className="mt-7 grid gap-x-10 border-t-[6px] border-nero sm:grid-cols-2 lg:grid-cols-4">
        {CATEGORIES.map((c) => (
          <Link
            key={c.slug}
            to={`/categoria/${c.slug}`}
            className="flex min-h-[52px] items-center border-b border-nero font-titolo text-[22px] font-extrabold leading-none hover:bg-giallo"
          >
            {c.label}
          </Link>
        ))}
      </nav>
    </main>
  );
}
