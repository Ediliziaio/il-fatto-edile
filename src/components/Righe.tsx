import type { Article } from '@/types/article';
import ArticleCard from './ArticleCard';

/** Le altre notizie in righe con la foto piccola, su tre colonne. */
export default function Righe({ articles, sezione = true }: { articles: Article[]; sezione?: boolean }) {
  if (!articles.length) return null;
  return (
    <div className="mt-6 grid gap-x-10 border-nero max-md:divide-y max-md:divide-nero max-md:border-t-2 md:grid-cols-2 md:border-t-2 md:pt-1 xl:grid-cols-3">
      {articles.map((a) => <ArticleCard key={a.slug} article={a} variant="riga" sezione={sezione} />)}
    </div>
  );
}
