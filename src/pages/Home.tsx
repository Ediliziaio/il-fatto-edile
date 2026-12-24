import { Link } from 'react-router';
import { ARTICLES, CATEGORIES, INDEX_ARTICLES, SITE, byCategory, byFormat } from '@/data/articles';
import type { Article } from '@/types/article';
import { useSeo } from '@/lib/seo';
import { totalChecklistPoints } from '@/lib/checklist';
import { totalQuestions } from '@/lib/questions';
import { haFoto } from '@/lib/copertine';
import { disponi } from '@/lib/mosaico';
import ArticleCard, { Foto, Riferimenti, Sponsor } from '@/components/ArticleCard';
import AdSlot from '@/components/AdSlot';
import Cartello from '@/components/Cartello';
import Mosaico from '@/components/Mosaico';
import Verbale from '@/components/Verbale';

const GIORNO = 86_400_000;
/** altezza dello spazio pubblicitario verticale in una colonna, etichetta e distacco compresi */
const SPAZIO_VERTICALE = 610;

/**
 * In apertura va la sicurezza, che è il campo della testata: il pezzo più recente della sezione.
 * Se però è più vecchio di dieci giorni rispetto all'ultimo articolo di cantiere, apre quello.
 */
function scegliApertura(): Article {
  const sicurezza = byCategory('sicurezza').find((a) => !a.sponsor);
  const cantiere = byCategory('progetti').find((a) => !a.sponsor);
  if (!sicurezza || !cantiere) return sicurezza ?? cantiere ?? ARTICLES[0];
  return Date.parse(cantiere.publishedAt) - Date.parse(sicurezza.publishedAt) > 10 * GIORNO ? cantiere : sicurezza;
}

/** Compone la pagina dall'alto in basso: ogni articolo esce una volta sola. */
function componi() {
  const usati = new Set<string>();
  const prendi = (elenco: Article[], n: number) => {
    const scelti = elenco.filter((a) => !usati.has(a.slug)).slice(0, n);
    scelti.forEach((a) => usati.add(a.slug));
    return scelti;
  };
  const apertura = scegliApertura();
  usati.add(apertura.slug);
  const campo = ARTICLES.filter((a) => (a.category === 'sicurezza' || a.category === 'progetti') && !a.sponsor);
  const spalla = prendi(campo, 3);
  const sicurezza = prendi(byCategory('sicurezza'), 5);
  // da nove a dodici, quanti ne servono perché le colonne chiudano pari
  const libere = ARTICLES.filter((a) => !usati.has(a.slug));
  const quante = [12, 11, 10, 9].map((n) => ({ n, d: disponi(libere.slice(0, n), 4, SPAZIO_VERTICALE) }))
    .filter(({ d }) => !d.resto.length)
    .sort((x, y) => x.d.dislivello - y.d.dislivello)[0]?.n ?? 12;
  const ultime = prendi(ARTICLES, quante);
  const top5 = prendi(byFormat('top5'), 6);
  const top10 = prendi(byFormat('top10'), 7);
  const normativa = prendi(byCategory('normativa-bonus'), 4);
  const innovazione = prendi(byCategory('innovazione'), 4);
  const cantieri = prendi(byCategory('progetti'), 6);
  const materiali = prendi(byCategory('materiali'), 6);
  return { apertura, spalla, sicurezza, ultime, top5, top10, normativa, innovazione, cantieri, materiali };
}

/** Un pezzo con la foto e gli altri a titoli: la foto va al primo che ne ha una. */
function Colonna({ articles }: { articles: Article[] }) {
  const primo = articles.find(haFoto);
  const altri = articles.filter((a) => a !== primo);
  return (
    <>
      {primo && <div className="border-b-2 border-nero pb-4"><ArticleCard article={primo} sezione={false} /></div>}
      <div className="divide-y divide-nero">
        {altri.map((a) => <ArticleCard key={a.slug} article={a} variant="breve" sezione={false} />)}
      </div>
    </>
  );
}

export default function Home() {
  useSeo({
    title: `${SITE.name} — Cantiere e sicurezza`,
    description: SITE.metaDescription,
    canonical: SITE.domain + "/",
    jsonLd: {
      itemlist: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        itemListElement: ARTICLES.slice(0, 10).map((a, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: `${SITE.domain}/articolo/${a.slug}`,
          name: a.title,
        })),
      },
    },
  });

  const { apertura, spalla, sicurezza, ultime, top5, top10, normativa, innovazione, cantieri, materiali } = componi();
  const url = `/articolo/${apertura.slug}`;
  const [primaSicurezza, ...altreSicurezza] = sicurezza;

  return (
    <main className="mx-auto max-w-7xl px-4">
      {/* apertura: il titolo comanda, la foto lo accompagna */}
      <section aria-label="In evidenza" className="pt-5 md:pt-7">
        <Sponsor article={apertura} />
        <h2 className="titolo text-[43px] !leading-[0.95] md:text-[clamp(56px,6.35vw,88px)] md:!leading-[0.92]">
          <Link to={url} className="hover:underline hover:decoration-[5px] hover:underline-offset-8">{apertura.title}</Link>
        </h2>
        <div className="mt-4 grid gap-x-10 gap-y-6 md:mt-5 md:grid-cols-2 lg:grid-cols-[minmax(0,6fr)_minmax(0,3.1fr)_minmax(0,3.1fr)]">
          <div className="md:col-span-2 lg:col-span-1">
            {/* la foto si allunga fino in fondo alle colonne accanto */}
            <Link to={url} tabIndex={-1} aria-hidden="true" className="relative block aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[320px]">
              <Foto article={apertura} priority className="absolute inset-0 h-full" />
            </Link>
          </div>
          <div className="lg:-ml-2">
            <p className="text-[18px] leading-[1.4]">{apertura.excerpt}</p>
            <Riferimenti article={apertura} />
            {apertura.keyPoints.length > 0 && (
              <div className="mt-4 border-t-[6px] border-nero pt-1">
                <Verbale article={apertura} compatto />
              </div>
            )}
          </div>
          <div className="border-t-[6px] border-nero md:border-l-2 md:border-t-0 md:pl-5 lg:-ml-5">
            {spalla.map((a, i) => (
              <div key={a.slug} className={i ? 'mt-3.5 border-t-2 border-nero pt-3' : 'pt-4 md:pt-0'}>
                <ArticleCard article={a} riassunto={false} variant={i ? 'breve' : 'standard'} className="" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <AdSlot format="leaderboard" className="mt-8" />

      {/* sicurezza: il campo della testata */}
      {primaSicurezza && (
        <section aria-label="Sicurezza in Cantiere" className="mt-9">
          <Cartello titolo="Sicurezza in Cantiere" to="/categoria/sicurezza" />
          <div className="grid gap-x-10 gap-y-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
            <Link to={`/articolo/${primaSicurezza.slug}`} className="group block">
              {haFoto(primaSicurezza) && <Foto article={primaSicurezza} className="mb-4 aspect-[16/9] lg:aspect-[4/3]" />}
              <Sponsor article={primaSicurezza} />
              <h3 className="titolo text-[36px] !leading-[0.98] group-hover:underline group-hover:decoration-[3px] group-hover:underline-offset-4 md:text-[46px]">{primaSicurezza.title}</h3>
              <p className="mt-2.5 text-[17px] leading-[1.45]">{primaSicurezza.excerpt}</p>
              <Riferimenti article={primaSicurezza} sezione={false} />
            </Link>
            <div className="grid content-start gap-x-10 sm:grid-cols-2 lg:border-l-2 lg:border-nero lg:-ml-5 lg:pl-5">
              {altreSicurezza.map((a, i) => (
                <div key={a.slug} className={`border-nero py-4 max-sm:border-t-2 ${i < 2 ? 'sm:pt-0' : 'sm:border-t-2'}`}>
                  <ArticleCard article={a} sezione={false} riassunto={!haFoto(a)} compatta />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ultime notizie: tutte le sezioni, per data */}
      <section aria-label="Ultime notizie" className="mt-9">
        <Cartello titolo="Ultime notizie" to="/news" />
        <Mosaico articles={ultime} inserto={<AdSlot format="halfpage" />} altezzaInserto={SPAZIO_VERTICALE} />
      </section>

      <IndiceControlli />

      {/* cantieri e materiali: titoli con foto piccola, su due colonne */}
      <div className="mt-9 grid gap-x-10 gap-y-9 lg:grid-cols-2">
        {[
          { titolo: 'Progetti & Cantieri', to: '/categoria/progetti', voci: cantieri },
          { titolo: 'Materiali & Prodotti', to: '/categoria/materiali', voci: materiali },
        ].map((s) => (
          <section key={s.to} aria-label={s.titolo}>
            <Cartello titolo={s.titolo} to={s.to} />
            <div className="-mt-2 divide-y divide-nero">
              {s.voci.map((a) => <ArticleCard key={a.slug} article={a} variant="riga" sezione={false} />)}
            </div>
          </section>
        ))}
      </div>

      <AdSlot format="leaderboard" className="mt-7" />

      <div className="mt-9 grid gap-x-10 gap-y-9 md:grid-cols-2 xl:grid-cols-4">
        {[
          { titolo: 'Normativa & Bonus', to: '/categoria/normativa-bonus', voci: normativa },
          { titolo: 'Innovazione & Digitale', to: '/categoria/innovazione', voci: innovazione },
          { titolo: 'Le guide Top 5', to: '/top-5', voci: top5 },
          { titolo: 'Le classifiche Top 10', to: '/top-10', voci: top10 },
        ].map((s, i) => (
          <section key={s.to} aria-label={s.titolo} className={i ? 'xl:border-l-2 xl:border-nero xl:-ml-5 xl:pl-5' : ''}>
            <h2 className="titolo mb-3 border-t-[6px] border-nero pt-3 text-[30px]">
              <Link to={s.to} className="hover:underline hover:decoration-[3px] hover:underline-offset-4">{s.titolo}</Link>
            </h2>
            <Colonna articles={s.voci} />
            <Link to={s.to} className="collegamento mt-1 inline-block py-2 text-[16px]">Vedi tutti</Link>
          </section>
        ))}
      </div>
    </main>
  );
}

/** L'indice delle checklist, il servizio che distingue la testata: numeri contati sugli articoli. */
function IndiceControlli() {
  const ambiti = CATEGORIES.map((c) => ({
    ...c,
    n: INDEX_ARTICLES.filter((a) => a.category === c.slug).reduce((t, a) => t + a.keyPoints.length, 0),
  })).filter((c) => c.n > 0);
  return (
    <section aria-labelledby="indice-controlli" className="mt-10 bg-giallo p-5 md:p-8">
      <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:items-center">
        <div>
          <h2 id="indice-controlli" className="titolo text-[44px] !leading-[0.94] md:text-[60px]">
            <Link to="/checklist" className="hover:underline hover:decoration-[4px] hover:underline-offset-8">
              {totalChecklistPoints()} controlli da spuntare in cantiere
            </Link>
          </h2>
          <p className="mt-3 max-w-md text-[17px] leading-[1.45]">
            Tutti i controlli operativi ricavati dalle nostre guide, raccolti in un unico indice. Le spunte restano sul tuo dispositivo.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link to="/checklist" className="pulsante hover:!bg-white">Apri l’indice</Link>
            <Link to="/domande" className="pulsante-vuoto !bg-transparent hover:!bg-white">{totalQuestions()} domande con risposta</Link>
          </div>
        </div>
        <ul className="grid border-[3px] border-nero bg-white sm:grid-cols-2">
          {ambiti.map((c) => (
            <li key={c.slug} className="border-b border-nero last:border-b-0 sm:odd:border-r sm:[&:nth-last-child(2)]:border-b-0">
              <a href={`/checklist#${c.slug}`} className="group flex min-h-[52px] items-center gap-3 px-4 py-2 hover:bg-[#FFF0C2]">
                <span className="h-5 w-5 shrink-0 border-[3px] border-nero bg-white" aria-hidden />
                <span className="font-titolo text-[20px] font-extrabold leading-none">{c.label}</span>
                <span className="ml-auto text-[16px] tabular-nums">{c.n}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
