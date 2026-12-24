import type { Article } from '@/types/article';

/** Quanti controlli danno le guide in pagina, col rimando all'indice da spuntare. */
export default function RimandoControlli({ articles, ambito, titolo }: { articles: Article[]; ambito?: string; titolo: string }) {
  const n = articles.filter((a) => !a.excludeFromIndexes).reduce((t, a) => t + a.keyPoints.length, 0);
  if (!n) return null;
  return (
    <div className="flex-1 border-t-[6px] border-nero pt-3">
      <p className="titolo text-[28px]">{n} controlli {titolo}</p>
      <p className="mt-1.5 text-[16px] leading-[1.45]">
        Tutti i punti delle guide, da spuntare uno per uno nell’
        <a href={`/checklist${ambito ? `#${ambito}` : ''}`} className="collegamento">indice delle checklist</a>.
      </p>
    </div>
  );
}
