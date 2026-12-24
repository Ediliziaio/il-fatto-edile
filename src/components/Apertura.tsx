import { Link } from 'react-router';
import type { Article } from '@/types/article';
import { haFoto, ritaglio, ritaglioAlto } from '@/lib/copertine';
import { Foto, Riferimenti, Sponsor } from './ArticleCard';

/** Apertura di sezione: titolo, foto larga e riassunto. Senza una foto pulita il titolo sta su una campitura. */
export default function Apertura({ article: a, sezione = false }: { article: Article; sezione?: boolean }) {
  const foto = haFoto(a);
  const stretta = ritaglioAlto(a);
  const url = `/articolo/${a.slug}`;
  return (
    <article className={foto ? (stretta ? 'flex flex-col' : '') : 'flex flex-col justify-center bg-cemento p-5 md:p-10'}>
      <Sponsor article={a} />
      <h2 className={`titolo text-[40px] !leading-[0.95] ${foto ? 'md:text-[62px]' : 'md:text-[80px]'}`}>
        <Link to={url} className="hover:underline hover:decoration-[4px] hover:underline-offset-8">{a.title}</Link>
      </h2>
      <div className={stretta ? 'mt-4 grid flex-1 gap-x-8 gap-y-4 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]' : ''}>
        {foto && (
          <Link to={url} tabIndex={-1} aria-hidden="true" className={stretta ? 'relative block aspect-[4/3] md:aspect-auto md:min-h-[340px]' : 'mt-4 block'}>
            <Foto article={a} priority className={stretta ? 'absolute inset-0 h-full' : ritaglio(a) ? 'aspect-[5/2]' : 'aspect-[16/9]'} />
          </Link>
        )}
        <div className={stretta ? '' : 'mt-4'}>
          <p className={`max-w-[62ch] text-[19px] leading-[1.42] ${stretta ? 'md:text-[25px] md:leading-[1.35]' : 'md:text-[20px]'}`}>{a.excerpt}</p>
          <Riferimenti article={a} sezione={sezione} />
        </div>
      </div>
    </article>
  );
}
