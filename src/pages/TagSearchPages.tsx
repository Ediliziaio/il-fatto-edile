import { useSearchParams } from 'react-router';
import { ARTICLES, SITE } from '@/data/articles';
import { useSeo } from '@/lib/seo';
import type { Article } from '@/types/article';
import { RigaRegistro } from '@/components/Registro';
import ApriPagina from '@/components/ApriPagina';
import AdSlot from '@/components/AdSlot';
import { Search } from 'lucide-react';
import { useState } from 'react';

function score(a: Article, terms: string[]): number {
  let s = 0;
  const title = a.title.toLowerCase();
  const excerpt = a.excerpt.toLowerCase();
  const kw = a.keywords.join(' ').toLowerCase();
  const tags = a.tags.join(' ').toLowerCase();
  const body = a.content
    .map((b) => ('text' in b ? b.text : 'items' in b ? b.items.join(' ') : ''))
    .join(' ')
    .toLowerCase();
  for (const t of terms) {
    if (title.includes(t)) s += 10;
    if (kw.includes(t)) s += 6;
    if (tags.includes(t)) s += 5;
    if (excerpt.includes(t)) s += 3;
    if (body.includes(t)) s += 1;
  }
  return s;
}

export function SearchPage() {
  const [params, setParams] = useSearchParams();
  const q = (params.get('q') ?? '').trim();
  const [input, setInput] = useState(q);

  useSeo({
    title: q ? `Ricerca: ${q} | ${SITE.name}` : `Cerca nel sito | ${SITE.name}`,
    description: 'Cerca tra guide, classifiche e notizie de Il Fatto Edile: bonus, normativa, mercato, materiali e innovazione per l\u2019edilizia.',
    canonical: `${SITE.domain}/ricerca`,
    noindex: true, // ricerca interna: mai in indice
  });

  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  const results = q
    ? ARTICLES.map((a) => ({ a, s: score(a, terms) }))
        .filter((r) => r.s > 0)
        .sort((x, y) => y.s - x.s)
        .map((r) => r.a)
    : [];

  return (
    <main className="mx-auto max-w-7xl px-4 pt-5 md:pt-6">
      <ApriPagina titolo="Cerca nel sito">
        <form
          className="flex"
          onSubmit={(e) => {
            e.preventDefault();
            setParams(input.trim() ? { q: input.trim() } : {});
          }}
        >
          <label htmlFor="search-input" className="sr-only">Cerca articoli</label>
          <input
            id="search-input"
            type="search"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Cerca: bonus, serramenti, BIM, sicurezza…"
            autoFocus
            className="campo"
          />
          <button type="submit" className="pulsante shrink-0 hover:!bg-white">
            <Search className="h-5 w-5" strokeWidth={2.6} aria-hidden /> Cerca
          </button>
        </form>
      </ApriPagina>

      {q && (
        <p className="mt-6 border-t-[6px] border-nero pt-3 text-[17px] font-semibold" role="status">
          {results.length > 0
            ? `${results.length} risultati per «${q}»`
            : `Nessun risultato per «${q}». Prova con un termine più generale.`}
        </p>
      )}

      <div className="divide-y divide-nero">
        {results.map((a) => <RigaRegistro key={a.slug} article={a} />)}
      </div>

      <AdSlot format="leaderboard" className="mt-10" />
    </main>
  );
}
