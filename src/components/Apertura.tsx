import { Link } from 'react-router';
import type { Article } from '@/types/article';
import { haFoto } from '@/lib/copertine';
import { Foto, Riferimenti, Sponsor } from './ArticleCard';
import Verbale from './Verbale';

/** Apertura di sezione. Senza una foto pulita il titolo sta in un riquadro, coi punti sotto. */
export default function Apertura({ article: a, sezione = false }: { article: Article; sezione?: boolean }) {
  const foto = haFoto(a);
  const url = `/articolo/${a.slug}`;
  const punti = a.keyPoints.length > 0 && (
    <div className="mt-3 border-t-[6px] border-nero pt-0.5">
      <Verbale article={a} compatto affiancati={!foto} />
    </div>
  );
  return (
    <article className={foto ? '' : 'border-[6px] border-nero p-5 md:p-7'}>
      <Sponsor article={a} />
      <h2 className="titolo text-[40px] !leading-[0.95] md:text-[62px]">
        <Link to={url} className="hover:underline hover:decoration-[4px] hover:underline-offset-8">{a.title}</Link>
      </h2>
      {foto ? (
        <div className="mt-4 grid gap-x-8 gap-y-3 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
          {/* la foto si allunga fino in fondo ai punti: sotto non resta un vuoto */}
          <Link to={url} tabIndex={-1} aria-hidden="true" className="relative block aspect-[16/9] md:aspect-auto md:min-h-[300px]">
            <Foto article={a} priority className="absolute inset-0 h-full" />
          </Link>
          <div>
            <p className="text-[18px] leading-[1.4]">{a.excerpt}</p>
            <Riferimenti article={a} sezione={sezione} />
            {punti}
          </div>
        </div>
      ) : (
        <>
          <p className="mt-4 max-w-[68ch] text-[19px] leading-[1.45]">{a.excerpt}</p>
          <Riferimenti article={a} sezione={sezione} />
          {punti}
        </>
      )}
    </article>
  );
}
