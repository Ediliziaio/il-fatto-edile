import { useParams, Link } from 'react-router';
import { CATEGORIES, SITE, byCategory } from '@/data/articles';
import { useSeo } from '@/lib/seo';
import type { CategorySlug } from '@/types/article';
import AdSlot from '@/components/AdSlot';
import Apertura from '@/components/Apertura';
import ApriPagina from '@/components/ApriPagina';
import Mosaico from '@/components/Mosaico';
import RimandoControlli from '@/components/RimandoControlli';
import { CATEGORY_GUIDES } from '@/data/categoryGuides';

export default function CategoryPage() {
  const { slug } = useParams();
  const cat = CATEGORIES.find((c) => c.slug === slug);

  const articles = cat ? byCategory(cat.slug as CategorySlug) : [];

  useSeo({
    title: cat ? `${cat.label}: news e guide | ${SITE.name}` : `Sezione | ${SITE.name}`,
    description: cat ? cat.description : SITE.description,
    canonical: cat ? `${SITE.domain}/categoria/${cat.slug}` : SITE.domain,
  });

  if (!cat) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="titolo text-[46px]">Sezione non trovata</h1>
        <Link to="/" className="collegamento mt-4 inline-block py-2 text-[17px]">Torna alla prima pagina</Link>
      </main>
    );
  }

  const [first, ...rest] = articles;
  const guide = CATEGORY_GUIDES[cat.slug];

  return (
    <main className="mx-auto max-w-7xl px-4 pt-5 md:pt-6">
      <ApriPagina titolo={cat.label} nota={articles.length === 1 ? '1 articolo' : `${articles.length} articoli`}>
        <p>{cat.description}</p>
      </ApriPagina>

      {!first ? (
        <p className="py-16 text-lg">Nessun articolo in questa sezione al momento.</p>
      ) : (
        <div className="mt-7 grid gap-x-10 gap-y-7 lg:grid-cols-[minmax(0,1fr)_300px]">
          <Apertura article={first} />
          <aside className="flex flex-col gap-6 sm:flex-row lg:flex-col">
            <AdSlot format="rectangle" className="!w-auto sm:!w-[300px]" />
            <RimandoControlli articles={articles} ambito={cat.slug} titolo="da questa sezione" />
          </aside>
        </div>
      )}

      {rest.length > 0 && (
        <section aria-label={`Altri articoli: ${cat.label}`} className="mt-8 border-t-[6px] border-nero pt-6">
          <Mosaico
            articles={rest}
            sezione={false}
            inserto={guide ? undefined : <AdSlot format="halfpage" />}
            altezzaInserto={610}
          />
        </section>
      )}

      {guide && (
        <section aria-labelledby="category-guide-title" className="mt-8 grid gap-x-10 gap-y-7 border-t-[6px] border-nero pt-6 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div>
            <h2 id="category-guide-title" className="titolo max-w-3xl text-[36px] md:text-[46px]">{guide.title}</h2>
            <p className="mt-3 max-w-[72ch] text-[17px] leading-[1.55]">{guide.intro}</p>
            <ol className="mt-5 grid gap-x-10 md:grid-cols-2">
              {guide.steps.map((step, index) => (
                <li key={step.title} className="border-t-2 border-nero py-4">
                  <h3 className="titolo text-[25px]">{index + 1}. {step.title}</h3>
                  <p className="mt-2 text-[16.5px] leading-[1.55]">{step.text}</p>
                </li>
              ))}
            </ol>
            <p className="max-w-[72ch] border-t-2 border-nero pt-4 text-[17px] leading-[1.55]">{guide.closing}</p>
            <nav aria-label="Approfondimenti della sezione" className="mt-4 flex flex-wrap gap-3">
              <Link to="/checklist" className="pulsante-vuoto">Checklist di cantiere</Link>
              <Link to="/domande" className="pulsante-vuoto">Domande e risposte</Link>
              <Link to="/archivio" className="pulsante-vuoto">Tutti gli articoli</Link>
            </nav>
          </div>
          <aside className="hidden md:block lg:sticky lg:top-6 lg:self-start"><AdSlot format="halfpage" /></aside>
        </section>
      )}

      {!guide && !rest.length && (
        <div className="mt-8"><AdSlot format="halfpage" className="max-w-[300px]" /></div>
      )}
    </main>
  );
}
