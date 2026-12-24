import type { ReactNode } from 'react';

/** Testata di pagina: il cartello di cantiere in grande, con h1 e sommario. */
export default function ApriPagina({ titolo, children, nota }: { titolo: string; children?: ReactNode; nota?: ReactNode }) {
  return (
    <header className="cartello !block !px-6 !pb-6 !pt-6 md:!px-8 md:!pb-7 md:!pt-7">
      <div className="grid gap-x-10 gap-y-3 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-end">
        <h1 className="titolo text-[46px] !leading-[0.92] md:text-[76px]">{titolo}</h1>
        <div className="font-sans text-[17px] font-normal leading-[1.45]">
          {children}
          {nota && <p className="mt-1.5 font-semibold">{nota}</p>}
        </div>
      </div>
    </header>
  );
}
