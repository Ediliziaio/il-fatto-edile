import PaginaAutore, { DESCRIZIONE } from '@/components/autore/PaginaAutore';
import { SITE } from '@/data/articles';
import { useSeo } from '@/lib/seo';

export default function DiventaAutorePage() {
  useSeo({
    title: `Diventa autore | ${SITE.name}`,
    description: DESCRIZIONE,
    canonical: `${SITE.domain}/diventa-autore`,
  });

  return (
    <main className="mx-auto max-w-3xl px-4 pb-4 pt-10">
      <h1 className="mb-6 border-b-2 border-neutral-950 pb-4 font-serif text-4xl font-black text-neutral-950">
        Diventa autore
      </h1>
      <PaginaAutore />
    </main>
  );
}
