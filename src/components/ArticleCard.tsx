import { Link } from 'react-router';
import { Fragment, type ReactNode } from 'react';
import type { Article } from '@/types/article';
import { SITE, categoryLabel } from '@/data/articles';
import { formatDate } from '@/lib/seo';
import { copertina, haFoto } from '@/lib/copertine';

const RUBRICA: Partial<Record<Article['format'], string>> = { top5: 'Top 5', top10: 'Top 10' };

export function Foto({ article: a, className = '', priority = false }: { article: Article; className?: string; priority?: boolean }) {
  return (
    <picture>
      <source srcSet={`/images/covers/${copertina(a)}.webp`} type="image/webp" />
      <img
        src={`/images/covers/${copertina(a)}.jpg`}
        alt={a.coverAlt}
        width={1200}
        height={675}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'auto' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        className={`block w-full object-cover ${className}`}
      />
    </picture>
  );
}

export function Sponsor({ article: a }: { article: Article }) {
  if (!a.sponsor) return null;
  return <span className="mb-1.5 block w-fit border-2 border-nero bg-white px-1.5 py-0.5 text-[14px] font-semibold leading-tight">Contenuto sponsorizzato · {a.sponsor}</span>;
}

export function Riferimenti({ article: a, sezione = true, className = 'text-grigio' }: { article: Article; sezione?: boolean; className?: string }) {
  const voci: ReactNode[] = [];
  if (sezione) voci.push(<span key="s" className="font-semibold text-nero">{categoryLabel(a.category)}</span>);
  if (RUBRICA[a.format]) voci.push(<span key="r">{RUBRICA[a.format]}</span>);
  // la firma si scrive solo quando non è quella della redazione
  if (a.author !== `Redazione ${SITE.name}`) voci.push(<span key="f">{a.author}</span>);
  voci.push(<time key="d" dateTime={a.publishedAt}>{formatDate(a.publishedAt)}</time>);
  return (
    <p className={`mt-2 text-[14px] leading-snug ${className}`}>
      {voci.map((v, i) => (
        <Fragment key={i}><span className="whitespace-nowrap">{v}{i < voci.length - 1 && ' ·'}</span> </Fragment>
      ))}
    </p>
  );
}

const sottolinea = 'group-hover:underline group-hover:decoration-[3px] group-hover:underline-offset-4';

/**
 * Pezzo in elenco.
 * - standard: foto, titolo, riassunto; senza foto il titolo cresce e fa lui da apertura
 * - pieno: campitura gialla, per un pezzo senza foto che deve farsi vedere
 * - riga: titolo con la foto piccola accanto
 * - breve: solo titolo e data
 */
export default function ArticleCard({
  article: a,
  variant = 'standard',
  sezione = true,
  riassunto = true,
  compatta = false,
  livello: H = 'h3',
  className = 'py-3',
}: {
  article: Article;
  variant?: 'standard' | 'pieno' | 'riga' | 'breve';
  sezione?: boolean;
  riassunto?: boolean;
  compatta?: boolean;
  livello?: 'h2' | 'h3';
  /** spazio attorno alle righe brevi */
  className?: string;
}) {
  const url = `/articolo/${a.slug}`;
  const foto = haFoto(a);

  if (variant === 'breve') {
    return (
      <article className={`group ${className}`}>
        <Sponsor article={a} />
        <Link to={url} className="block">
          <H className={`titolo text-[21px] ${sottolinea}`}>{a.title}</H>
        </Link>
        <Riferimenti article={a} sezione={sezione} />
      </article>
    );
  }

  if (variant === 'riga') {
    return (
      <article className="group py-4">
        <Link to={url} className="flex items-start gap-4">
          {foto && <div className="w-[112px] shrink-0 sm:w-[132px]"><Foto article={a} className="aspect-[4/3]" /></div>}
          <div className="min-w-0">
            <Sponsor article={a} />
            <H className={`titolo text-[23px] ${sottolinea}`}>{a.title}</H>
            <Riferimenti article={a} sezione={sezione} />
          </div>
        </Link>
      </article>
    );
  }

  if (variant === 'pieno') {
    return (
      <article className="group bg-giallo p-5">
        <Sponsor article={a} />
        <Link to={url} className="block">
          <H className={`titolo text-[34px] ${sottolinea}`}>{a.title}</H>
          {riassunto && <p className="mt-3 text-[16px] leading-[1.45]">{a.excerpt}</p>}
        </Link>
        <Riferimenti article={a} sezione={sezione} className="text-nero" />
      </article>
    );
  }

  // sul telefono, quando ce ne sono molti di fila, la foto si fa piccola accanto al titolo
  const stretta = compatta && foto;
  return (
    <article className="group">
      <Link to={url} className={`block ${stretta ? 'max-md:flex max-md:items-start max-md:gap-4' : ''}`}>
        {foto && (
          <div className={`mb-3 ${stretta ? 'max-md:mb-0 max-md:w-[124px] max-md:shrink-0' : ''}`}>
            <Foto article={a} className={stretta ? 'aspect-[4/3] md:aspect-[16/10]' : 'aspect-[16/10]'} />
          </div>
        )}
        <div className="min-w-0">
          <Sponsor article={a} />
          <H className={`titolo ${foto ? 'text-[26px]' : 'text-[31px]'} ${stretta ? 'max-md:text-[23px]' : ''} ${sottolinea}`}>{a.title}</H>
          {riassunto && <p className={`mt-2 text-[16px] leading-[1.45] text-nero ${stretta ? 'max-md:hidden' : ''}`}>{a.excerpt}</p>}
          <Riferimenti article={a} sezione={sezione} />
        </div>
      </Link>
    </article>
  );
}
