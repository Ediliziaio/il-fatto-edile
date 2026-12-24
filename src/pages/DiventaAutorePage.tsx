import PaginaAutore, { DESCRIZIONE } from '@/components/autore/PaginaAutore';
import ApriPagina from '@/components/ApriPagina';
import PagineTestata from '@/components/PagineTestata';
import { SITE } from '@/data/articles';
import { useSeo } from '@/lib/seo';

export default function DiventaAutorePage() {
  useSeo({
    title: `Diventa autore | ${SITE.name}`,
    description: DESCRIZIONE,
    canonical: `${SITE.domain}/diventa-autore`,
  });

  return (
    <main className="mx-auto max-w-7xl px-4 pt-5 md:pt-6">
      <ApriPagina titolo="Diventa autore" />
      <div className="mt-7 grid gap-x-12 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="max-w-[760px]"><PaginaAutore /></div>
        <PagineTestata />
      </div>
    </main>
  );
}
