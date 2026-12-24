import { renderInline } from '@/lib/inline';
import { Link, useParams } from 'react-router';
import { Fragment, useMemo } from 'react';
import { ARTICLES, SITE, categoryLabel, getArticle, relatedArticles } from '@/data/articles';
import { articleJsonLd, articleShareImage, formatDate, useSeo } from '@/lib/seo';
import { copertina, misureConTesto } from '@/lib/copertine';
import type { Block } from '@/types/article';
import AdSlot from '@/components/AdSlot';
import ArticleCard, { Sponsor } from '@/components/ArticleCard';
import Cartello from '@/components/Cartello';
import Condividi from '@/components/Condividi';
import GooglePreferiti from '@/components/GooglePreferiti';
import IndiceArticolo from '@/components/IndiceArticolo';
import Verbale, { NotaVerbale } from '@/components/Verbale';

/** àncora leggibile di un titolo; se due titoli coincidono il secondo prende il numero del blocco */
const ancora = (testo: string) =>
  testo.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

function ancore(blocchi: Block[]): Map<number, string> {
  const viste = new Set<string>(['newsletter', 'domande-frequenti']);
  const mappa = new Map<number, string>();
  blocchi.forEach((b, i) => {
    if (b.type !== 'h2') return;
    const base = ancora(b.text);
    const id = viste.has(base) ? `${base}-${i}` : base;
    viste.add(id);
    mappa.set(i, id);
  });
  return mappa;
}

function ReadAlso({ slug }: { slug: string }) {
  const a = getArticle(slug);
  if (!a) return null;
  return (
    <Link to={`/articolo/${a.slug}`} className="group my-7 flex items-center gap-4 border-y-2 border-nero py-4">
      <span className="cartello shrink-0 !px-3.5 !py-2.5 text-[17px] leading-[1.05]">
        Leggi<br />anche
      </span>
      <span>
        <Sponsor article={a} />
        <span className="titolo block text-[24px] group-hover:underline group-hover:decoration-[3px] group-hover:underline-offset-4">
          {a.title}
        </span>
      </span>
    </Link>
  );
}

function renderBlock(b: Block, i: number, id?: string) {
  switch (b.type) {
    case 'h2':
      return <h2 key={i} id={id} className="titolo mt-10 scroll-mt-5 text-[31px] [text-wrap:pretty] md:text-[36px]">{b.text}</h2>;
    case 'h3':
      return <h3 key={i} className="titolo mt-7 text-[25px]">{b.text}</h3>;
    case 'p':
      return <p key={i} className="mt-4 text-[18px] leading-[1.6] md:text-[18.5px]">{renderInline(b.text)}</p>;
    case 'list':
      return (
        <ul key={i} className="mt-4 space-y-2.5">
          {b.items.map((it, j) => (
            <li key={j} className="relative pl-6 text-[18px] leading-[1.55] before:absolute before:left-0 before:top-[0.6em] before:h-2.5 before:w-2.5 before:bg-nero before:content-['']">{renderInline(it)}</li>
          ))}
        </ul>
      );
    case 'quote':
      return (
        <blockquote key={i} className="my-8 border-b-2 border-t-[6px] border-nero py-5">
          <p className="titolo text-[28px] !leading-[1.08] md:text-[32px]">«{b.text}»</p>
          {b.author && <cite className="mt-3 block text-[15px] font-semibold not-italic">— {b.author}</cite>}
        </blockquote>
      );
    case 'readalso':
      return <ReadAlso key={i} slug={b.slug} />;
    case 'table':
      return (
        <div key={i} className="mt-6 overflow-x-auto" tabIndex={0} role="region" aria-label={`Tabella: ${b.headers.join(', ')}`}>
          <table className="w-full min-w-[520px] border-collapse border-b-2 border-nero text-[16px] leading-snug">
            <thead>
              <tr>{b.headers.map((h, j) => <th key={j} scope="col" className="bg-nero px-3 py-2.5 text-left align-bottom font-semibold text-white">{h}</th>)}</tr>
            </thead>
            <tbody>
              {b.rows.map((r, j) => (
                <tr key={j} className="border-t border-nero">{r.map((c, k) => <td key={k} className={`px-3 py-2.5 align-top ${k ? '' : 'font-semibold'}`}>{renderInline(c)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export default function ArticlePage() {
  const { slug } = useParams();
  const article = slug ? getArticle(slug) : undefined;

  const ancoraDi = useMemo(() => ancore(article?.content ?? []), [article]);
  const indice = useMemo(() => {
    const voci = (article?.content ?? []).flatMap((b, i) => (b.type === 'h2' ? [{ id: ancoraDi.get(i)!, testo: b.text }] : []));
    if (article?.faq.length) voci.push({ id: 'domande-frequenti', testo: 'Domande frequenti' });
    return voci;
  }, [article, ancoraDi]);

  const jsonLd = article ? articleJsonLd(article) : {};
  useSeo({
    title: article
      ? article.seoTitle ?? (article.title.length > 55
        ? article.title
        : `${article.title} | ${SITE.name}`)
      : `Articolo non trovato | ${SITE.name}`,
    description: article ? article.seoDescription ?? article.excerpt : 'L\u2019articolo richiesto non è disponibile.',
    canonical: article ? `${SITE.domain}/articolo/${article.slug}` : SITE.domain,
    type: 'article',
    image: article ? articleShareImage(article) : undefined,
    jsonLd,
  });

  if (!article) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="titolo text-[46px]">Articolo non trovato</h1>
        <Link to="/" className="collegamento mt-4 inline-block py-2 text-[17px]">Torna alla prima pagina</Link>
      </main>
    );
  }

  const related = relatedArticles(article);
  // sotto l'articolo gli ultimi usciti, senza ripetere i correlati della colonna
  const giaVisti = new Set([article.slug, ...related.map((a) => a.slug)]);
  const more = ARTICLES.filter((a) => !giaVisti.has(a.slug)).slice(0, 4);

  // una copertina col titolo dentro va mostrata intera: tagliata perderebbe le scritte
  const [larga, alta] = misureConTesto(article) ?? [1200, 675];

  // inserisce slot pubblicitari in-article dopo il 3° e il 9° blocco
  const blocks: ({ b: Block; i: number } | 'ad')[] = [];
  article.content.forEach((b, i) => {
    blocks.push({ b, i });
    if (i === 2 || i === 8) blocks.push('ad');
  });

  return (
    <main className="mx-auto max-w-7xl px-4 pt-3">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 whitespace-nowrap text-[14px] text-grigio">
        <Link to="/" className="py-2 hover:underline">Home</Link>
        <span aria-hidden>/</span>
        <Link to={`/categoria/${article.category}`} className="py-2 font-semibold text-nero hover:underline">{categoryLabel(article.category)}</Link>
        <span aria-hidden className="hidden md:inline">/</span>
        <span className="hidden truncate md:block" aria-current="page">{article.title}</span>
      </nav>

      <article itemScope itemType="https://schema.org/NewsArticle">
        <header className="pt-2">
          {article.sponsor && (
            <p className="mb-3 w-fit bg-giallo px-3 py-1.5 text-[17px] font-semibold leading-tight" role="note">Contenuto sponsorizzato · {article.sponsor}</p>
          )}
          <h1 itemProp="headline" className="titolo text-[43px] !leading-[0.95] md:text-[clamp(54px,5.6vw,76px)] md:!leading-[0.93]">
            {article.title}
          </h1>
          <div className="mt-4 grid gap-x-10 gap-y-4 border-b-2 border-nero pb-5 md:mt-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <p itemProp="description" className="max-w-[60ch] text-[20px] leading-[1.4] md:text-[22px]">
              {article.excerpt}
            </p>
            <div className="lg:text-right">
              <p className="text-[15px] leading-snug">
                di <strong>{article.author}</strong>, {article.authorRole}
              </p>
              <p className="mt-0.5 text-[15px] leading-snug text-grigio">
                <time dateTime={article.publishedAt} itemProp="datePublished">Pubblicato il {formatDate(article.publishedAt)}</time>
                {article.updatedAt && <>{' · '}<time dateTime={article.updatedAt} itemProp="dateModified">Aggiornato il {formatDate(article.updatedAt)}</time></>}
                {' · '}<span>{article.readingTime} min</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-2 lg:justify-end">
                <GooglePreferiti />
                <Condividi titolo={article.title} />
              </div>
            </div>
          </div>
        </header>

        {/* al computer: indice, testo, colonna. Indice e colonna seguono la lettura */}
        <div className="mt-6 grid gap-x-10 lg:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[210px_minmax(0,1fr)_300px]">
          <div className="xl:col-start-2 xl:row-start-1">
            <figure>
              <picture>
                <source srcSet={`/images/covers/${copertina(article)}.webp`} type="image/webp" />
                <img
                  src={`/images/covers/${copertina(article)}.jpg`}
                  alt={article.coverAlt}
                  width={larga}
                  height={alta}
                  fetchPriority="high"
                  itemProp="image"
                  style={{ aspectRatio: `${larga} / ${alta}` }}
                  className="w-full object-cover"
                />
              </picture>
              <figcaption className="mt-1.5 text-[14px] leading-snug text-grigio">{article.coverAlt}</figcaption>
            </figure>

            {/* key points — featured snippet / AI overview */}
            {article.keyPoints.length > 0 && (
              <section aria-label="In breve" className="mt-6">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-[3px] border-nero bg-giallo px-4 py-3 md:px-5">
                  <h2 className="titolo text-[28px]">In breve</h2>
                  <NotaVerbale article={article} />
                </div>
                <Verbale article={article} />
              </section>
            )}
          </div>

          {indice.length > 1 && (
            <div className="mt-6 xl:col-start-1 xl:row-span-2 xl:row-start-1 xl:mt-0">
              <IndiceArticolo voci={indice} />
            </div>
          )}

          <div className="min-w-0 xl:col-start-2 xl:row-start-2">
            {/* corpo */}
            <div data-editorial-body className="mt-2">
              {blocks.map((x, k) =>
                x === 'ad' ? (
                  <AdSlot key={`ad-${k}`} format="inarticle" className="my-7" />
                ) : (
                  <Fragment key={k}>{renderBlock(x.b, x.i, ancoraDi.get(x.i))}</Fragment>
                ),
              )}
            </div>

            {/* FAQ — AEO / rich results */}
            {article.faq.length > 0 && (
              <section aria-label="Domande frequenti" className="mt-10 border-t-[6px] border-nero pt-4">
                <h2 id="domande-frequenti" className="titolo scroll-mt-5 text-[34px] md:text-[40px]">Domande frequenti</h2>
                <div className="mt-2 divide-y divide-nero border-b border-nero">
                  {article.faq.map((f, i) => (
                    <details key={i} className="group">
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-3.5 [&::-webkit-details-marker]:hidden">
                        <span className="titolo text-[23px]">{f.q}</span>
                        <span className="relative mt-0.5 h-5 w-5 shrink-0 before:absolute before:left-0 before:top-2 before:h-1 before:w-5 before:bg-nero before:content-[''] after:absolute after:left-2 after:top-0 after:h-5 after:w-1 after:bg-nero after:content-[''] group-open:after:hidden" aria-hidden />
                      </summary>
                      <p className="pb-4 text-[17.5px] leading-[1.55]">{f.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* tag: etichette editoriali, non link (nessuna pagina tag da crawlare) */}
            {article.tags.length > 0 && (
              <p className="mt-6 text-[15px] leading-snug text-grigio" aria-label="Tag">
                <span className="font-semibold text-nero">Argomenti: </span>
                {article.tags.map((t, i) => (
                  <span key={t}>{i > 0 && ', '}{t}</span>
                ))}
              </p>
            )}

            {/* box redazione — E-E-A-T: firma di testata, nessuna persona fittizia */}
            <div className="mt-6 bg-cemento p-5">
              <p className="text-[15px] font-semibold">{article.authorRole}</p>
              <h3 className="titolo mt-0.5 text-[25px]">Redazione {SITE.name}</h3>
              <p className="mt-2 text-[16px] leading-[1.5]">
                Questo articolo è firmato dalla redazione: viene verificato prima della pubblicazione, riporta data di
                pubblicazione e di aggiornamento ed è rivisto periodicamente per restare allineato all’evoluzione
                normativa e di mercato.
              </p>
              <Link to="/chi-siamo" className="collegamento mt-2 inline-block text-[16px]">Come lavoriamo</Link>
            </div>
          </div>

          <aside className="mt-8 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-0 xl:col-start-3 xl:row-span-2">
            <div className="flex flex-col gap-6 sm:flex-row lg:sticky lg:top-5 lg:flex-col">
              <AdSlot format="rectangle" className="sm:!w-[300px] sm:shrink-0" />
              {related.length > 0 && (
                <div className="min-w-0 flex-1 border-t-[6px] border-nero">
                  <h2 className="titolo pt-3 text-[26px]">Articoli correlati</h2>
                  <div className="divide-y divide-nero">
                    {related.map((a) => <ArticleCard key={a.slug} article={a} variant="breve" />)}
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </article>

      {/* altri articoli */}
      <section aria-label="Continua a leggere" className="mt-12">
        <Cartello titolo="Continua a leggere" to="/archivio" rimando="Archivio" />
        <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2 xl:grid-cols-4">
          {more.map((a, i) => (
            <div key={a.slug} className={i ? 'xl:-ml-5 xl:border-l-2 xl:border-nero xl:pl-5' : ''}>
              <ArticleCard article={a} riassunto={false} compatta />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
