import type { ReactNode } from 'react';
import type { Article } from '@/types/article';
import { haFoto } from '@/lib/copertine';
import { disponi } from '@/lib/mosaico';
import { Link } from 'react-router';
import ArticleCard, { Foto, Riferimenti, Sponsor } from './ArticleCard';

/**
 * Blocchi di altezze diverse su quattro colonne; sul tablet due, pareggiate dal browser. Sul telefono le colonne si sciolgono e i
 * pezzi tornano in fila uno per uno, dal più recente.
 */
export default function Mosaico({
  articles,
  sezione = true,
  inserto,
  altezzaInserto = 0,
}: {
  articles: Article[];
  sezione?: boolean;
  /** elemento fermo in cima all'ultima colonna (lo spazio pubblicitario verticale) */
  inserto?: ReactNode;
  altezzaInserto?: number;
}) {
  const { colonne, resto } = disponi(articles, 4, inserto ? altezzaInserto : 0);
  return (
    <>
      <div className="flex flex-col gap-x-10 md:max-xl:block md:max-xl:columns-2 xl:grid xl:grid-cols-4">
        {colonne.map((voci, c) => (
          <div key={c} className={`contents xl:flex xl:flex-col ${c ? 'xl:-ml-5 xl:border-l-2 xl:border-nero xl:pl-5' : ''}`}>
            {inserto && c === colonne.length - 1 && <div className="mb-6 hidden break-inside-avoid md:block">{inserto}</div>}
            {voci.map(({ a, i, pieno }, j) => (
              <div
                key={a.slug}
                style={{ order: i }}
                className={`break-inside-avoid border-nero py-5 md:max-xl:mb-5 md:max-xl:border-b-2 md:max-xl:border-t-0 md:max-xl:pt-0 xl:!order-none ${i ? 'border-t-2' : 'pt-0'} ${j ? 'xl:border-t-2 xl:pt-5' : 'xl:border-t-0 xl:pt-0'}`}
              >
                <ArticleCard article={a} variant={pieno ? 'pieno' : 'standard'} sezione={sezione} compatta={i > 1} />
              </div>
            ))}
          </div>
        ))}
      </div>
      {resto.length > 0 && <Fascia articles={resto} sezione={sezione} />}
    </>
  );
}

/** Gli ultimi pezzi di traverso, a tutta larghezza: chiudono il mosaico in pari. */
function Fascia({ articles, sezione }: { articles: Article[]; sezione: boolean }) {
  const uno = articles.length === 1;
  return (
    <div className={`grid gap-x-10 border-nero max-md:divide-y-2 max-md:divide-nero max-md:border-t-2 md:mt-1 md:border-t-2 md:pt-5 ${uno ? '' : articles.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
      {articles.map((a) => {
        const foto = haFoto(a);
        return (
          <article key={a.slug} className={`group max-md:py-5 ${foto ? '' : 'md:bg-giallo md:p-6'}`}>
            <Link to={`/articolo/${a.slug}`} className={foto || uno ? `grid grid-cols-[124px_minmax(0,1fr)] gap-4 ${uno ? 'md:grid-cols-2 md:gap-10' : ''} ${foto ? '' : 'max-md:block'}` : 'block'}>
              {foto && <Foto article={a} className={`aspect-[4/3] ${uno ? 'md:aspect-[21/9]' : ''}`} />}
              <div className={uno ? 'md:self-center' : ''}>
                <Sponsor article={a} />
                <h3 className={`titolo text-[23px] group-hover:underline group-hover:decoration-[3px] group-hover:underline-offset-4 ${uno ? 'md:text-[44px] md:!leading-[0.96]' : 'md:text-[30px]'}`}>{a.title}</h3>
                {(foto || !uno) && <Testo a={a} sezione={sezione} foto={foto} />}
              </div>
              {!foto && uno && <div className="md:self-center"><Testo a={a} sezione={sezione} foto={foto} /></div>}
            </Link>
          </article>
        );
      })}
    </div>
  );
}

function Testo({ a, sezione, foto }: { a: Article; sezione: boolean; foto: boolean }) {
  return (
    <>
      <p className={`mt-2 text-[16px] leading-[1.45] md:text-[17px] ${foto ? 'max-md:hidden' : ''}`}>{a.excerpt}</p>
      <Riferimenti article={a} sezione={sezione} className={foto ? 'text-grigio' : 'text-grigio md:text-nero'} />
    </>
  );
}
