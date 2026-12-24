import { Link } from 'react-router';
import { ARTICLES, CATEGORIES, INDEX_ARTICLES, SITE, byCategory, byFormat } from '@/data/articles';
import type { Article } from '@/types/article';
import { useSeo } from '@/lib/seo';
import { totalChecklistPoints } from '@/lib/checklist';
import { totalQuestions } from '@/lib/questions';
import { haFoto } from '@/lib/copertine';
import ArticleCard, { Foto, Riferimenti, Sponsor } from '@/components/ArticleCard';
import AdSlot from '@/components/AdSlot';
import Cartello from '@/components/Cartello';
import Righe from '@/components/Righe';
import Verbale from '@/components/Verbale';

const GIORNO = 86_400_000;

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

/** Il primo con la foto va davanti: è quello che si mostra in grande. */
function conFotoDavanti(elenco: Article[]): Article[] {
  const primo = elenco.find(haFoto);
  return primo ? [primo, ...elenco.filter((a) => a !== primo)] : elenco;
}

/** Compone la pagina dall'alto in basso: ogni articolo esce una volta sola. Gli sponsorizzati stanno insieme, in fondo. */
function componi() {
  const usati = new Set<string>();
  const prendi = (elenco: Article[], n: number) => {
    const scelti = elenco.filter((a) => !a.sponsor && !usati.has(a.slug)).slice(0, n);
    scelti.forEach((a) => usati.add(a.slug));
    return scelti;
  };
  const apertura = scegliApertura();
  usati.add(apertura.slug);
  const spalla = prendi(ARTICLES.filter((a) => a.category === 'sicurezza' || a.category === 'progetti'), 3);
  const sicurezza = conFotoDavanti(prendi(byCategory('sicurezza'), 5));

  // le ultime: una grande e due medie con la foto, una sul giallo senza foto, due medie, le altre in righe
  const ultime = prendi(ARTICLES, 12);
  const foto = ultime.filter(haFoto);
  const gialla = ultime.find((a) => !haFoto(a));
  const [grande, ...medie] = foto.slice(0, gialla ? 5 : 7);
  const inVista = new Set([grande, gialla, ...medie]);
  const righe = ultime.filter((a) => !inVista.has(a));

  const cantieri = conFotoDavanti(prendi(byCategory('progetti'), 5));
  const materiali = prendi([...byCategory('materiali')].sort((a, b) => Number(haFoto(b)) - Number(haFoto(a))), 4);
  const normativa = conFotoDavanti(prendi(byCategory('normativa-bonus'), 4));
  const innovazione = conFotoDavanti(prendi(byCategory('innovazione'), 4));
  const top5 = prendi(byFormat('top5'), 4);
  const top10 = prendi(byFormat('top10'), 4);
  const sponsor = ARTICLES.filter((a) => a.sponsor && !usati.has(a.slug)).slice(0, 6);
  return { apertura, spalla, sicurezza, ultime: { grande, medie, gialla, righe }, cantieri, materiali, normativa, innovazione, top5, top10, sponsor };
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

  const { apertura, spalla, sicurezza, ultime, cantieri, materiali, normativa, innovazione, top5, top10, sponsor } = componi();
  const url = `/articolo/${apertura.slug}`;
  const [primaSicurezza, ...altreSicurezza] = sicurezza;
  const [primoCantiere, ...altriCantieri] = cantieri;

  return (
    <main className="mx-auto max-w-7xl px-4">
      {/* apertura: il titolo comanda, la foto lo accompagna */}
      <section aria-label="In evidenza" className="pt-5 md:pt-7">
        <Sponsor article={apertura} />
        <h2 className="titolo text-[43px] !leading-[0.95] md:text-[clamp(56px,6.35vw,88px)] md:!leading-[0.92]">
          <Link to={url} className="hover:underline hover:decoration-[5px] hover:underline-offset-8">{apertura.title}</Link>
        </h2>
        <div className="mt-4 grid gap-x-10 gap-y-5 md:mt-5 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]">
          {/* la foto si allunga fino in fondo alla colonna accanto */}
          <Link to={url} tabIndex={-1} aria-hidden="true" className="relative block aspect-[16/10] md:aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[430px]">
            <Foto article={apertura} priority className="absolute inset-0 h-full" />
          </Link>
          <div>
            <p className="text-[20px] leading-[1.38] md:text-[21px]">{apertura.excerpt}</p>
            <Riferimenti article={apertura} />
            <div className="mt-4 divide-y divide-nero border-t-[6px] border-nero">
              {spalla.map((a) => <ArticleCard key={a.slug} article={a} variant="riga" className="py-3.5 last:pb-0" />)}
            </div>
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
              {haFoto(primaSicurezza) && <Foto article={primaSicurezza} className="mb-4 aspect-[16/10] lg:aspect-[4/3]" />}
              <h3 className="titolo text-[36px] !leading-[0.98] group-hover:underline group-hover:decoration-[3px] group-hover:underline-offset-4 md:text-[46px]">{primaSicurezza.title}</h3>
              <p className="mt-2.5 text-[17px] leading-[1.45]">{primaSicurezza.excerpt}</p>
              <Riferimenti article={primaSicurezza} sezione={false} />
            </Link>
            <div className="grid content-between gap-x-10 sm:grid-cols-2 lg:-ml-5 lg:border-l-2 lg:border-nero lg:pl-5">
              {altreSicurezza.map((a, i) => (
                <div key={a.slug} className={`border-nero py-4 max-sm:border-t-2 ${i < 2 ? 'sm:pt-0' : 'sm:border-t-2 sm:pb-0'}`}>
                  <ArticleCard article={a} sezione={false} riassunto={!haFoto(a)} compatta />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ultime notizie: tutte le sezioni, dalla più recente */}
      <section aria-label="Ultime notizie" className="mt-9">
        <Cartello titolo="Ultime notizie" to="/news" />
        <div className="grid gap-x-10 gap-y-5 lg:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_300px]">
          {ultime.grande && <div className="lg:col-span-1"><ArticleCard article={ultime.grande} variant="grande" /></div>}
          <div className="grid gap-x-10 gap-y-4 border-nero max-xl:border-t-2 max-xl:pt-5 sm:max-xl:grid-cols-2 lg:max-xl:order-3 lg:max-xl:col-span-2 xl:-ml-5 xl:content-between xl:border-l-2 xl:pl-5">
            {ultime.medie.slice(0, 2).map((a, i) => (
              <div key={a.slug} className={i ? 'border-nero max-sm:border-t-2 max-sm:pt-4 xl:border-t-2 xl:pt-4' : ''}>
                <ArticleCard article={a} riassunto={false} compatta />
              </div>
            ))}
          </div>
          <div className="hidden md:block"><AdSlot format="halfpage" className="mx-auto max-w-[300px]" /></div>
        </div>
        <div className={`mt-6 grid gap-x-10 gap-y-5 md:grid-cols-2 ${ultime.gialla ? 'xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]' : 'xl:grid-cols-4'}`}>
          {ultime.gialla && (
            <article className="group flex flex-col justify-center bg-giallo p-5 max-xl:md:col-span-2 md:p-8">
              <Link to={`/articolo/${ultime.gialla.slug}`}>
                <h3 className="titolo text-[36px] !leading-[0.96] group-hover:underline group-hover:decoration-[4px] group-hover:underline-offset-4 md:text-[50px]">{ultime.gialla.title}</h3>
                <p className="mt-3 max-w-[60ch] text-[17px] leading-[1.45]">{ultime.gialla.excerpt}</p>
              </Link>
              <Riferimenti article={ultime.gialla} className="text-nero" />
            </article>
          )}
          {ultime.medie.slice(2).map((a) => <ArticleCard key={a.slug} article={a} compatta />)}
        </div>
        <Righe articles={ultime.righe} />
      </section>

      <Controlli apertura={apertura} />

      {/* cantieri: elenco a sinistra, il pezzo forte a destra */}
      {primoCantiere && (
        <section aria-label="Progetti & Cantieri" className="mt-10">
          <Cartello titolo="Progetti & Cantieri" to="/categoria/progetti" />
          <div className="grid gap-x-10 gap-y-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
            <div className="max-lg:order-2 max-lg:border-t-2 max-lg:border-nero">
              <div className="divide-y divide-nero lg:-mt-4">
                {altriCantieri.map((a) => <ArticleCard key={a.slug} article={a} variant="riga" sezione={false} />)}
              </div>
            </div>
            <div className="border-nero max-lg:pb-3 lg:-ml-5 lg:border-l-2 lg:pl-5">
              <ArticleCard article={primoCantiere} variant="grande" sezione={false} />
            </div>
          </div>
        </section>
      )}

      {/* materiali: quattro foto in fila */}
      <section aria-label="Materiali & Prodotti" className="mt-10">
        <Cartello titolo="Materiali & Prodotti" to="/categoria/materiali" />
        <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-10 xl:grid-cols-4">
          {materiali.map((a, i) => (
            <article key={a.slug} className={`group border-nero ${i ? 'xl:-ml-5 xl:border-l-2 xl:pl-5' : ''}`}>
              <Link to={`/articolo/${a.slug}`} className="block">
                {haFoto(a) && <Foto article={a} className="mb-3 aspect-square" />}
                <h3 className="titolo text-[21px] group-hover:underline group-hover:decoration-[3px] group-hover:underline-offset-4 sm:text-[26px]">{a.title}</h3>
              </Link>
              <Riferimenti article={a} sezione={false} />
            </article>
          ))}
        </div>
      </section>

      <AdSlot format="leaderboard" className="mt-10" />

      <div className="mt-10 grid gap-x-10 gap-y-9 lg:grid-cols-2">
        {[
          { titolo: 'Normativa & Bonus', to: '/categoria/normativa-bonus', voci: normativa },
          { titolo: 'Innovazione & Digitale', to: '/categoria/innovazione', voci: innovazione },
        ].map(({ titolo, to, voci: [primo, ...altri] }) => (
          <section key={to} aria-label={titolo}>
            <Cartello titolo={titolo} to={to} />
            <div className="grid gap-x-8 sm:grid-cols-2">
              {primo && <ArticleCard article={primo} sezione={false} />}
              <div className="divide-y divide-nero border-nero max-sm:mt-4 max-sm:border-t-2 sm:-mt-3">
                {altri.map((a) => <ArticleCard key={a.slug} article={a} variant="breve" sezione={false} />)}
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* guide e classifiche: le due rubriche a numero fisso */}
      <div className="mt-10 grid gap-x-10 gap-y-9 bg-cemento px-4 pb-4 pt-0 max-lg:-mx-4 lg:grid-cols-2 lg:px-6">
        {[
          { titolo: 'Le guide Top 5', to: '/top-5', voci: top5 },
          { titolo: 'Le classifiche Top 10', to: '/top-10', voci: top10 },
        ].map((s) => (
          <section key={s.to} aria-label={s.titolo}>
            <Cartello titolo={s.titolo} to={s.to} />
            <div className="-mt-3 divide-y divide-nero">
              {s.voci.map((a) => <ArticleCard key={a.slug} article={a} variant="riga" rubrica={false} className="py-3.5" />)}
            </div>
          </section>
        ))}
      </div>

      {sponsor.length > 0 && (
        <section aria-label="Contenuti sponsorizzati" className="mt-10 border-t-2 border-nero pt-4">
          <h2 className="titolo text-[28px]">Contenuti sponsorizzati</h2>
          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6 md:gap-x-10 xl:grid-cols-3">
            {sponsor.map((a) => (
              <article key={a.slug} className="group">
                <Link to={`/articolo/${a.slug}`} className="block lg:flex lg:items-start lg:gap-4">
                  {haFoto(a) && <div className="mb-2.5 lg:mb-0 lg:w-[132px] lg:shrink-0"><Foto article={a} className="aspect-[16/10] lg:aspect-[4/3]" /></div>}
                  <div className="min-w-0">
                    <Sponsor article={a} />
                    <h3 className="titolo text-[20px] group-hover:underline group-hover:decoration-[3px] group-hover:underline-offset-4 md:text-[23px]">{a.title}</h3>
                    <Riferimenti article={a} sezione={false} />
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

/** Il servizio che distingue la testata: i controlli della guida in apertura, da spuntare qui, e l'indice di tutti gli altri. */
function Controlli({ apertura }: { apertura: Article }) {
  const ambiti = CATEGORIES.map((c) => ({
    ...c,
    n: INDEX_ARTICLES.filter((a) => a.category === c.slug).reduce((t, a) => t + a.keyPoints.length, 0),
  })).filter((c) => c.n > 0);
  return (
    <section aria-labelledby="indice-controlli" className="mt-10 bg-giallo p-5 max-md:-mx-4 md:p-8">
      <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:items-center">
        <div>
          <h2 id="indice-controlli" className="titolo text-[44px] !leading-[0.94] md:text-[64px]">
            <Link to="/checklist" className="hover:underline hover:decoration-[4px] hover:underline-offset-8">
              {totalChecklistPoints()} controlli da spuntare in cantiere
            </Link>
          </h2>
          <p className="mt-3 max-w-md text-[17px] leading-[1.45]">
            Tutti i controlli operativi ricavati dalle nostre guide, raccolti in un unico indice. Le spunte restano sul tuo dispositivo.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 max-sm:gap-2 max-sm:[&>a]:!px-3">
            <Link to="/checklist" className="pulsante hover:!bg-white">Apri l’indice</Link>
            <Link to="/domande" className="pulsante-vuoto !bg-transparent hover:!bg-white">{totalQuestions()} domande con risposta</Link>
          </div>
        </div>
        {apertura.keyPoints.length > 0 && (
          <div className="bg-white p-4 md:p-6">
            <h3 className="titolo border-b-[3px] border-nero pb-3 text-[24px]">
              <Link to={`/articolo/${apertura.slug}`} className="hover:underline hover:decoration-[3px] hover:underline-offset-4">{apertura.title}</Link>
            </h3>
            <div className="[&_li:last-child]:border-b-0"><Verbale article={apertura} /></div>
          </div>
        )}
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-x-4 border-t-2 border-nero pt-2 md:grid-cols-4">
        {ambiti.map((c) => (
          <li key={c.slug}>
            <a href={`/checklist#${c.slug}`} className="inline-flex min-h-[40px] items-center gap-2 text-[15px] font-semibold leading-tight hover:underline hover:decoration-2 md:text-[16px] hover:underline-offset-4">
              {c.label} <span className="font-normal tabular-nums">{c.n}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
