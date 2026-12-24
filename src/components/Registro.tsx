import { Link } from 'react-router';
import type { Article } from '@/types/article';
import { categoryLabel } from '@/data/articles';
import { formatDate } from '@/lib/seo';
import { Sponsor } from './ArticleCard';

/** Una riga del registro degli articoli: data, titolo, sezione. Usata da archivio e ricerca. */
export function RigaRegistro({ article: a }: { article: Article }) {
  return (
    <article className="group grid gap-x-6 gap-y-1 py-3 md:grid-cols-[130px_minmax(0,1fr)_165px] md:items-baseline">
      <time dateTime={a.publishedAt} className="text-[15px] text-grigio">{formatDate(a.publishedAt)}</time>
      <div>
        <Sponsor article={a} />
        <Link to={`/articolo/${a.slug}`}>
          <h3 className="titolo text-[23px] group-hover:underline group-hover:decoration-[3px] group-hover:underline-offset-4">{a.title}</h3>
        </Link>
      </div>
      <p className="text-[15px] font-semibold md:text-right">{categoryLabel(a.category)}</p>
    </article>
  );
}
