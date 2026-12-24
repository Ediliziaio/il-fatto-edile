import { renderInline } from '@/lib/inline';
import { Link, useParams } from 'react-router';
import { Fragment, useMemo } from 'react';
import { ARTICLES, SITE, categoryLabel, getArticle, relatedArticles } from '@/data/articles';
import { articleJsonLd, articleShareImage, formatDate, useSeo } from '@/lib/seo';
import { copertina, haFoto, misureConTesto, ritaglio, ritaglioAlto } from '@/lib/copertine';
import type { Article, Block } from '@/types/article';
import AdSlot from '@/components/AdSlot';
import ArticleCard, { Foto, Riferimenti, Sponsor } from '@/components/ArticleCard';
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

function LeggiAnche({ article: a }: { article: Article }) {
  return (
    <aside aria-label="Leggi anche" className="my-8 border-y-2 border-nero py-4">
      <Link to={`/articolo/${a.slug}`} className="group flex items-start gap-4 md:gap-5">
        {haFoto(a) && <div className="w-[112px] shrink-0 md:w-[200px]"><Foto article={a} className="aspect-[4/3] md:aspect-[16/10]" /></div>}
        <div className="min-w-0">
          <p className="text-[16px] font-semibold">Leggi anche</p>
          <Sponsor article={a} />
          <p className="titolo mt-1 text-[24px] group-hover:underline group-hover:decoration-[3px] group-hover:underline-offset-4 md:text-[30px]">{a.title}</p>
          <Riferimenti article={a} />
        </div>
      </Link>
    </aside>
  );
}

function ReadAlso({ slug }: { slug: string }) {
  const a = getArticle(slug);
  return a ? <LeggiAnche article={a} /> : null;
}

/** Altezza stimata di un blocco al computer, in pixel: serve a distanziare le pubblicità nel testo. */
function altezza(b: Block): number {
  const righe = (t: string, n: number) => Math.ceil(t.length / n);
  switch (b.type) {
    case 'h2': return 40 + righe(b.text, 40) * 38;
    case 'h3': return 28 + righe(b.text, 55) * 26;
    case 'p': return 16 + righe(b.text, 78) * 30;
    case 'list': return b.items.reduce((t, it) => t + 10 + righe(it, 74) * 28, 16);
    case 'quote': return 90 + righe(b.text, 44) * 36;
    case 'table': return 80 + b.rows.reduce((t, r) => t + 22 + Math.max(...r.map((c) => righe(c, Math.floor(80 / r.length)))) * 22, 0);
    case 'readalso': return 190;
  }
}

/** spazio di testo prima della prima pubblicità e fra le due: più di uno schermo, così non se ne vedono mai due insieme */
const PRIMA = 1450;
const FRA = 1700;

type Pezzo = { b: Block; i: number } | { inserto: 'ad' | 'anche' | 'copertina' };

/** Il testo coi suoi inserti: due pubblicità lontane, un «Leggi anche» a metà, la copertina con le scritte dopo l'attacco. */
function impagina(blocchi: Block[], { anche, coperta }: { anche: boolean; coperta: boolean }): Pezzo[] {
  const totale = blocchi.reduce((t, b) => t + altezza(b), 0);
  const pezzi: Pezzo[] = [];
  let fatto = 0, daUltima = 0, messe = 0, messoAnche = !anche, messaCopertina = !coperta;
  blocchi.forEach((b, i) => {
    // «Leggi anche» chiude una parte: sta prima di un titolo
    if (!messoAnche && b.type === 'h2' && fatto > totale * 0.42) { pezzi.push({ inserto: 'anche' }); messoAnche = true; }
    pezzi.push({ b, i });
    fatto += altezza(b); daUltima += altezza(b);
    // un inserto non si mette fra un titolo e il suo testo, né prima dell'ultimo blocco
    if (b.type === 'h2' || b.type === 'h3' || i === blocchi.length - 1) return;
    if (!messaCopertina && b.type === 'p' && blocchi[i + 1].type !== 'list' && fatto > 260) { pezzi.push({ inserto: 'copertina' }); messaCopertina = true; daUltima += 380; return; }
    if (messe < 2 && daUltima > (messe ? FRA : PRIMA) && blocchi[i + 1].type !== 'list') { pezzi.push({ inserto: 'ad' }); messe += 1; daUltima = 0; }
  });
  while (messe < 1) { pezzi.push({ inserto: 'ad' }); messe += 1; }
  return pezzi;
}

function renderBlock(b: Block, i: number, id?: string) {
  switch (b.type) {
    case 'h2':
      return <h2 key={i} id={id} className="titolo mt-10 scroll-mt-5 text-[32px] [text-wrap:pretty] md:text-[40px]">{b.text}</h2>;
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
        <div key={i} className="mt-6 md:overflow-x-auto" tabIndex={0} role="region" aria-label={`Tabella: ${b.headers.join(', ')}`}>
          <table className="tabella border-nero md:min-w-[520px] md:border-b-2">
            <thead>
              <tr>{b.headers.map((h, j) => <th key={j} scope="col">{h}</th>)}</tr>
            </thead>
            <tbody>
              {b.rows.map((r, j) => (
                <tr key={j}>{r.map((c, k) => <td key={k} data-voce={b.headers[k]}><span>{renderInline(c)}</span></td>)}</tr>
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

  // colonna, metà articolo e fondo: ogni rimando esce una volta sola
  const nelTesto = article.content.flatMap((b) => (b.type === 'readalso' ? [b.slug] : []));
  const tutti = relatedArticles(article, 18);
  const fuori = tutti.filter((a) => !nelTesto.includes(a.slug));
  const vicini = fuori.length ? fuori : tutti;
  const related = vicini.slice(0, 4);
  const visti = new Set([article.slug, ...nelTesto, ...related.map((a) => a.slug)]);
  const anche = nelTesto.length ? undefined : vicini.find((a) => !visti.has(a.slug) && !a.sponsor && haFoto(a));
  if (anche) visti.add(anche.slug);
  const more = ARTICLES.filter((a) => !visti.has(a.slug) && !a.sponsor && haFoto(a)).slice(0, 4);
  more.forEach((a) => visti.add(a.slug));
  const sezione = ARTICLES.filter((a) => a.category === article.category && !visti.has(a.slug) && !a.sponsor).slice(0, 5);

  // una copertina col titolo dentro non sta in testa: se ne mostra la sola foto, oppure va nel testo
  const taglio = ritaglio(article);
  const alto = ritaglioAlto(article);
  const coperta = !haFoto(article);
  const [larga, alta] = misureConTesto(article) ?? [1200, 675];
  const pezzi = impagina(article.content, { anche: !!anche, coperta });

  const figura = (inTesta: boolean) => (
    <figure className={inTesta ? '' : 'my-8'}>
      <picture>
        <source srcSet={`/images/covers/${copertina(article)}.webp`} type="image/webp" />
        <img
          src={`/images/covers/${copertina(article)}.jpg`}
          alt={article.coverAlt}
          width={larga}
          height={alta}
          fetchPriority={inTesta ? 'high' : 'auto'}
          loading={inTesta ? 'eager' : 'lazy'}
          itemProp="image"
          style={{ aspectRatio: `${larga} / ${alta}` }}
          className="w-full object-cover"
        />
      </picture>
      <figcaption className="mt-1.5 text-[14px] leading-snug text-grigio">{article.coverAlt}</figcaption>
    </figure>
  );

  /* key points — featured snippet / AI overview */
  const inBreve = article.keyPoints.length > 0 && (
    <section aria-label="In breve">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 bg-giallo px-4 py-2.5">
        <h2 className="titolo text-[28px]">In breve</h2>
        <NotaVerbale article={article} />
      </div>
      <Verbale article={article} affiancati={!alto && article.keyPoints.length > 3} />
    </section>
  );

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

        {/* al computer: foto larga con accanto i correlati, poi indice, testo e colonna */}
        <div className="mt-6 grid gap-x-10 lg:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[210px_minmax(0,1fr)_300px]">
          <div className="xl:col-span-2 xl:col-start-1 xl:row-start-1">
            {alto ? (
              <div className="grid gap-x-8 gap-y-5 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
                <figure className="flex flex-col">
                  <link itemProp="image" href={`/images/covers/${copertina(article)}.jpg`} />
                  <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[380px] md:flex-1">
                    <Foto article={article} priority className="absolute inset-0 h-full" />
                  </div>
                  <figcaption className="mt-1.5 text-[14px] leading-snug text-grigio">{article.coverAlt}</figcaption>
                </figure>
                {inBreve}
              </div>
            ) : (
              <>
                {taglio ? (
                  <figure className="mb-6">
                    <link itemProp="image" href={`/images/covers/${copertina(article)}.jpg`} />
                    <Foto article={article} priority className="aspect-[5/3] md:aspect-[5/2]" />
                    <figcaption className="mt-1.5 text-[14px] leading-snug text-grigio">{article.coverAlt}</figcaption>
                  </figure>
                ) : !coperta && <div className="mb-6">{figura(true)}</div>}
                {inBreve}
              </>
            )}
          </div>

          {indice.length > 1 && (
            <div className="mt-7 xl:col-start-1 xl:row-start-2">
              <IndiceArticolo voci={indice} />
            </div>
          )}

          <div className="min-w-0 xl:col-start-2 xl:row-start-2">
            {/* corpo */}
            <div data-editorial-body className="mt-3">
              {pezzi.map((x, k) => {
                if ('b' in x) return <Fragment key={k}>{renderBlock(x.b, x.i, ancoraDi.get(x.i))}</Fragment>;
                if (x.inserto === 'ad') return <AdSlot key={k} format="inarticle" className="my-8" />;
                if (x.inserto === 'copertina') return <Fragment key={k}>{figura(false)}</Fragment>;
                return anche ? <LeggiAnche key={k} article={anche} /> : null;
              })}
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

          <aside className="mt-8 flex flex-col gap-8 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-0 xl:col-start-3 xl:row-span-2">
            {related.length > 0 && (
              <div className="border-t-[6px] border-nero">
                <h2 className="titolo pb-3 pt-3 text-[26px]">Articoli correlati</h2>
                {related.map((a, i) => (
                  <div key={a.slug} className={i ? 'border-t border-nero' : ''}>
                    <ArticleCard article={a} variant={i ? 'breve' : 'standard'} riassunto={false} className={i ? 'py-3' : ''} />
                    {!i && <div className="h-4" aria-hidden />}
                  </div>
                ))}
              </div>
            )}
            <AdSlot format="rectangle" className="sm:!w-[300px]" />
            {sezione.length > 1 && (
              <div className="hidden flex-1 lg:block">
                {/* segue la lettura fino in fondo all'articolo */}
                <div className="border-t-[6px] border-nero lg:sticky lg:top-5">
                  <h2 className="titolo pt-3 text-[26px]">
                    <Link to={`/categoria/${article.category}`} className="hover:underline hover:decoration-[3px] hover:underline-offset-4">{categoryLabel(article.category)}</Link>
                  </h2>
                  <div className="divide-y divide-nero">
                    {sezione.map((a) => <ArticleCard key={a.slug} article={a} variant="breve" sezione={false} />)}
                  </div>
                </div>
              </div>
            )}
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
