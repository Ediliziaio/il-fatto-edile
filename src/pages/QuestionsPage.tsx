import { Link } from 'react-router';
import { INDEX_ARTICLES as ARTICLES, CATEGORIES, SITE } from '@/data/articles';
import { useSeo } from '@/lib/seo';
import { questionsJsonLd, totalQuestions } from '@/lib/questions';
import { Sponsor } from '@/components/ArticleCard';
import ApriPagina from '@/components/ApriPagina';
import Cartello from '@/components/Cartello';

/**
 * Secondo asset della testata: tutte le domande con risposta, in chiaro.
 * Le risposte sono visibili nel testo (non dentro accordion chiusi o JS)
 * perche' e' cosi' che i motori di risposta le possono estrarre e citare.
 */
export default function QuestionsPage() {
  const total = totalQuestions();

  useSeo({
    title: `Le domande sul cantiere — ${total} risposte | ${SITE.name}`,
    description: `${total} domande con risposta sulla pratica di cantiere: permessi, adempimenti, verifiche, documenti e costi, raggruppate per ambito e collegate alla guida che approfondisce.`,
    canonical: `${SITE.domain}/domande`,
    jsonLd: questionsJsonLd(),
  });

  return (
    <main className="mx-auto max-w-7xl px-4 pt-5 md:pt-6">
      <ApriPagina
        titolo="Le domande sul cantiere"
        nota={`${total} risposte da ${ARTICLES.length} guide, in ${CATEGORIES.length} ambiti`}
      >
        <p>
          Le domande che ricorrono in cantiere, con la risposta essenziale in chiaro: permessi, adempimenti, verifiche,
          documenti e costi. Ogni risposta rimanda alla guida che la spiega per esteso.
        </p>
      </ApriPagina>

      <div className="mt-7 grid gap-x-10 gap-y-7 lg:grid-cols-[270px_minmax(0,1fr)]">
        <nav aria-label="Ambiti" className="border-t-[6px] border-nero lg:sticky lg:top-5 lg:self-start">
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

        <div className="min-w-0">
          {CATEGORIES.map((cat) => {
            const list = ARTICLES.filter((a) => a.category === cat.slug && a.faq.length);
            if (!list.length) return null;
            return (
              <section key={cat.slug} id={cat.slug} className="mb-9 scroll-mt-4">
                <Cartello titolo={cat.label} to={`/categoria/${cat.slug}`} rimando="Gli articoli" />
                {list.map((a) => (
                  <div key={a.slug} className="mb-6 grid gap-x-8 border-t-2 border-nero pt-3 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
                    <div className="mb-3">
                      <p className="text-[14px] text-grigio">Dalla guida</p>
                      <Sponsor article={a} />
                      <h3 className="titolo mt-0.5 text-[23px]">
                        <Link to={`/articolo/${a.slug}`} className="hover:underline hover:decoration-[3px] hover:underline-offset-4">
                          {a.title}
                        </Link>
                      </h3>
                      <Link to={`/articolo/${a.slug}`} className="collegamento mt-1 inline-block py-1.5 text-[15px]">
                        Guida completa
                      </Link>
                    </div>
                    <div className="divide-y divide-filo">
                      {a.faq.map((f, i) => (
                        <div key={i} className="py-3 first:pt-0">
                          <h4 className="text-[18px] font-semibold leading-snug">{f.q}</h4>
                          <p className="mt-1 text-[17px] leading-[1.5]">{f.a}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </section>
            );
          })}

          <p className="border-t-2 border-nero pt-4 text-[15px] leading-relaxed text-grigio">
            Le risposte sono verificate in redazione e aggiornate insieme alle guide da cui provengono. Non sostituiscono
            la normativa vigente né il parere del tecnico incaricato.{' '}
            <Link to="/chi-siamo" className="collegamento text-nero">Come lavoriamo</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
