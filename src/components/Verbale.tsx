import type { Article } from '@/types/article';
import { idControllo, useSpunte } from '@/lib/spunte';

/**
 * I punti «In breve» come verbale di sopralluogo: ogni riga ha la sua casella da spuntare.
 * Le caselle sono le stesse dell'indice delle checklist. Nei contenuti sponsorizzati c'è
 * un segno fermo: quello che dice l'inserzionista non è un controllo da spuntare.
 */
export default function Verbale({ article: a, affiancati = false }: { article: Article; affiancati?: boolean }) {
  const { spuntati, toggle } = useSpunte();
  const daSpuntare = !a.sponsor && !a.excludeFromIndexes;
  return (
    <ul className={affiancati ? 'md:columns-2 md:gap-x-10' : ''}>
      {a.keyPoints.map((k, i) => {
        const id = idControllo(a.slug, k);
        const riga = 'flex gap-3 py-2.5 text-[16.5px] leading-[1.4]';
        return (
          <li key={i} className="break-inside-avoid border-b border-nero">
            {daSpuntare ? (
              <label className={`${riga} cursor-pointer`}>
                <input type="checkbox" className="casella" checked={!!spuntati[id]} onChange={() => toggle(id)} />
                <span>{k}</span>
              </label>
            ) : (
              <span className={riga}>
                <span className="mt-1.5 h-3 w-3 shrink-0 bg-nero" aria-hidden />
                <span>{k}</span>
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Rimando all'indice, nella testata del verbale. */
export function NotaVerbale({ article: a }: { article: Article }) {
  if (a.sponsor || a.excludeFromIndexes) return null;
  return (
    <p className="text-[15px] leading-snug">
      Le spunte restano anche nell’<a href={`/checklist#${a.category}`} className="collegamento">indice delle checklist</a>
    </p>
  );
}
