import type { Article } from '@/types/article';
import { idControllo, useSpunte } from '@/lib/spunte';

/**
 * I punti «In breve» come verbale di sopralluogo: ogni riga ha la sua casella da spuntare.
 * Le caselle sono le stesse dell'indice delle checklist. Nei contenuti sponsorizzati c'è
 * un segno fermo: quello che dice l'inserzionista non è un controllo da spuntare.
 */
export default function Verbale({ article: a, compatto = false, affiancati = false }: { article: Article; compatto?: boolean; affiancati?: boolean }) {
  const { spuntati, toggle } = useSpunte();
  const daSpuntare = !a.sponsor && !a.excludeFromIndexes;
  const testo = compatto ? 'text-[16px] leading-[1.35]' : 'text-[17px] leading-[1.45]';
  return (
    <ul className={compatto ? (affiancati ? 'md:grid md:grid-cols-2 md:gap-x-8' : '') : 'border-[3px] border-t-0 border-nero px-4 md:px-5'}>
      {a.keyPoints.map((k, i) => {
        const id = idControllo(a.slug, k);
        const riga = `flex gap-3 ${compatto ? 'py-2.5' : 'py-3'}`;
        return (
          <li key={i} className={`border-nero ${i ? 'border-t' : ''} ${affiancati && i === 1 ? 'md:border-t-0' : ''}`}>
            {daSpuntare ? (
              <label className={`${riga} cursor-pointer`}>
                <input type="checkbox" className="casella" checked={!!spuntati[id]} onChange={() => toggle(id)} />
                <span className={testo}>{k}</span>
              </label>
            ) : (
              <span className={riga}>
                <span className="mt-1.5 h-3 w-3 shrink-0 bg-nero" aria-hidden />
                <span className={testo}>{k}</span>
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
