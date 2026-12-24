import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { INDEX_ARTICLES as ARTICLES, CATEGORIES, SITE } from '@/data/articles';
import { useSeo } from '@/lib/seo';
import { checklistJsonLd, totalChecklistPoints } from '@/lib/checklist';
import { idControllo, useSpunte } from '@/lib/spunte';
import { Sponsor } from '@/components/ArticleCard';
import ApriPagina from '@/components/ApriPagina';
import Cartello from '@/components/Cartello';

/**
 * Asset distintivo della testata: l'indice operativo di tutti i controlli
 * ricavati dalle guide. È ciò che il sito offre e che gli altri non hanno.
 */
export default function ChecklistPage() {
  const total = totalChecklistPoints();

  const { spuntati, toggle, azzera } = useSpunte();
  const [query, setQuery] = useState('');

  const fatti = Object.keys(spuntati).length;

  const norm = (s: string) =>
    s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const q = norm(query.trim());
  const visibili = useMemo(
    () =>
      ARTICLES.map((a) => ({
        a,
        punti: q
          ? a.keyPoints.filter((k) => norm(k).includes(q) || norm(a.title).includes(q))
          : a.keyPoints,
      })).filter((x) => x.punti.length > 0),
    [q],
  );
  const trovati = visibili.reduce((n, x) => n + x.punti.length, 0);

  useSeo({
    title: `Indice delle checklist di cantiere — ${total} controlli | ${SITE.name}`,
    description: `${total} controlli operativi raccolti dalle guide de Il Fatto Edile: adempimenti, verifiche e errori da evitare, raggruppati per ambito di cantiere.`,
    canonical: `${SITE.domain}/checklist`,
    jsonLd: checklistJsonLd(),
  });

  return (
    <main className="mx-auto max-w-7xl px-4 pt-5 md:pt-6">
      <ApriPagina
        titolo="L’indice delle checklist di cantiere"
        nota={`${total} controlli da ${ARTICLES.length} guide, in ${CATEGORIES.length} ambiti`}
      >
        <p>
          Tutti i controlli operativi ricavati dalle nostre guide, raccolti in un unico indice: cosa verificare, quali
          adempimenti rispettare e quali errori evitare, ambito per ambito. Ogni voce rimanda alla guida che la spiega
          per esteso.
        </p>
      </ApriPagina>

      <div className="mt-7 grid gap-x-10 gap-y-7 lg:grid-cols-[270px_minmax(0,1fr)]">
        {/* ricerca, avanzamento e ambiti restano accanto all'elenco */}
        <div className="lg:sticky lg:top-5 lg:self-start">
          <section aria-label="Ricerca e avanzamento">
            <label className="block">
              <span className="mb-1.5 block font-titolo text-[20px] font-extrabold leading-none">Cerca un controllo</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Es. POS, ponteggio, DURC, amianto…"
                className="campo"
              />
            </label>
            <p aria-live="polite" className="mt-3 text-[16px]">
              <strong>{fatti}</strong> di {total} controlli completati
              {q ? <> · {trovati} corrispondono alla ricerca</> : null}
            </p>
            <div className="mt-1.5 h-4 w-full border-[3px] border-nero bg-white" role="presentation">
              <div className="h-full bg-giallo" style={{ width: total ? `${Math.round((fatti / total) * 100)}%` : '0%' }} />
            </div>
            {fatti > 0 && (
              <button type="button" onClick={azzera} className="collegamento mt-1 min-h-[40px] text-[15px]">
                Azzera i segni di spunta
              </button>
            )}
            <p className="mt-2 text-[14px] leading-snug text-grigio">
              I segni di spunta restano su questo dispositivo e non vengono inviati a nessuno.
            </p>
          </section>
          <nav aria-label="Ambiti" className="mt-4 border-t-2 border-nero">
            <ul className="grid grid-cols-2 gap-x-6 lg:block">
              {CATEGORIES.map((c) => (
                <li key={c.slug} className="border-b border-filo">
                  <a href={`#${c.slug}`} className="flex min-h-[40px] items-center text-[16px] font-semibold leading-tight hover:underline">
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="min-w-0">
          {q && trovati === 0 && (
            <p className="border-[3px] border-nero p-5 text-[17px]">
              Nessun controllo corrisponde alla ricerca. Prova con il nome di un adempimento o di
              una lavorazione, per esempio &laquo;ponteggio&raquo; o &laquo;POS&raquo;.
            </p>
          )}

          {CATEGORIES.map((cat) => {
            const list = visibili.filter((x) => x.a.category === cat.slug);
            if (!list.length) return null;
            return (
              <section key={cat.slug} id={cat.slug} className="mb-9 scroll-mt-4">
                <Cartello titolo={cat.label} to={`/categoria/${cat.slug}`} rimando="Gli articoli" />
                {/* colonne di testo: i verbali si incastrano uno sotto l'altro senza buchi */}
                <div className="gap-x-10 xl:columns-2">
                  {list.map(({ a, punti }) => (
                    <article key={a.slug} className="mb-6 break-inside-avoid border-t-2 border-nero pt-3">
                      <Sponsor article={a} />
                      <h3 className="titolo text-[24px]">
                        <Link to={`/articolo/${a.slug}`} className="hover:underline hover:decoration-[3px] hover:underline-offset-4">
                          {a.title}
                        </Link>
                      </h3>
                      <ul className="mt-1.5">
                        {punti.map((k, i) => {
                          const id = idControllo(a.slug, k);
                          const done = !!spuntati[id];
                          return (
                            <li key={i} className={`border-filo ${i ? 'border-t' : ''}`}>
                              <label className="flex cursor-pointer gap-3 py-2.5 text-[16px] leading-[1.4]">
                                <input type="checkbox" checked={done} onChange={() => toggle(id)} className="casella" />
                                <span className={done ? 'text-grigio line-through' : undefined}>{k}</span>
                              </label>
                            </li>
                          );
                        })}
                      </ul>
                      <Link to={`/articolo/${a.slug}`} className="collegamento inline-block py-1.5 text-[15px]">
                        Guida completa
                      </Link>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}

          <p className="border-t-2 border-nero pt-4 text-[15px] leading-relaxed text-grigio">
            L’indice viene aggiornato a ogni nuova guida pubblicata. Le voci sono estratte dai punti chiave verificati in
            redazione: non sostituiscono la normativa vigente né il parere del tecnico incaricato.{' '}
            <Link to="/chi-siamo" className="collegamento text-nero">Come lavoriamo</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
