import type { Article } from '@/types/article';

/** Quanti controlli danno le guide in pagina, col rimando all'indice da spuntare. */
export default function RimandoControlli({ articles, ambito, titolo }: { articles: Article[]; ambito?: string; titolo: string }) {
  const n = articles.filter((a) => !a.excludeFromIndexes).reduce((t, a) => t + a.keyPoints.length, 0);
  if (!n) return null;
  return (
    <div className="flex flex-1 flex-col justify-between bg-nero p-5 text-white">
      <p className="titolo text-[28px]"><span className="block text-[88px] !leading-[0.9] text-giallo lg:text-[150px]">{n}</span> controlli {titolo}</p>
      <p className="mt-1.5 text-[16px] leading-[1.45]">
        Tutti i punti delle guide, da spuntare uno per uno nell’
        <a href={`/checklist${ambito ? `#${ambito}` : ''}`} className="collegamento hover:!bg-transparent hover:text-giallo">indice delle checklist</a>.
      </p>
    </div>
  );
}
