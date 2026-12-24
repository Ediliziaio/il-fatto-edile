import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

/** Indice dell'articolo: al computer resta accanto alla lettura e segna il paragrafo in corso; sul telefono si apre. */
export default function IndiceArticolo({ voci }: { voci: { id: string; testo: string }[] }) {
  const [aperto, setAperto] = useState(false);
  const [corrente, setCorrente] = useState('');

  useEffect(() => {
    const titoli = voci.map((v) => document.getElementById(v.id)).filter((e): e is HTMLElement => !!e);
    const oss = new IntersectionObserver(
      () => {
        // l'ultimo titolo già passato sotto il primo quarto dello schermo
        const passati = titoli.filter((t) => t.getBoundingClientRect().top < window.innerHeight * 0.3);
        setCorrente(passati.at(-1)?.id ?? '');
      },
      // l'area arriva fin sopra la pagina: così il segno si sposta anche quando si salta più in basso
      { rootMargin: '100000px 0px -70% 0px' },
    );
    titoli.forEach((t) => oss.observe(t));
    return () => oss.disconnect();
  }, [voci]);

  return (
    <nav aria-label="Indice dell’articolo" className="border-t-[6px] border-nero xl:sticky xl:top-5 xl:max-h-[calc(100vh-40px)] xl:overflow-y-auto">
      <button
        type="button"
        aria-expanded={aperto}
        onClick={() => setAperto(!aperto)}
        className="flex min-h-[48px] w-full items-center justify-between border-b-2 border-nero font-titolo text-[22px] font-extrabold leading-none xl:hidden"
      >
        Indice dell’articolo
        <ChevronDown className={`h-6 w-6 ${aperto ? 'rotate-180' : ''}`} strokeWidth={2.6} aria-hidden />
      </button>
      <p className="titolo hidden pb-2 pt-3 text-[23px] xl:block">Indice dell’articolo</p>
      <ol className={aperto ? '' : 'hidden xl:block'}>
        {voci.map((v) => (
          <li key={v.id} className="border-b border-filo last:border-b-0">
            <a
              href={`#${v.id}`}
              onClick={() => setAperto(false)}
              aria-current={corrente === v.id ? 'true' : undefined}
              className={`block py-2.5 text-[15px] leading-[1.3] hover:underline xl:py-2 ${corrente === v.id ? 'bg-giallo px-2 font-semibold' : ''}`}
            >
              {v.testo}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
