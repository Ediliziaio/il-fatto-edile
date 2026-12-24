import { useState } from 'react';
import { Share2 } from 'lucide-react';

/** Apre la condivisione del dispositivo; dove non c'è copia l'indirizzo. */
export default function Condividi({ titolo }: { titolo: string }) {
  const [copiato, setCopiato] = useState(false);
  async function condividi() {
    const url = window.location.origin + window.location.pathname;
    try {
      if (navigator.share) {
        await navigator.share({ title: titolo, url });
      } else {
        await navigator.clipboard.writeText(url);
        setCopiato(true);
        setTimeout(() => setCopiato(false), 2500);
      }
    } catch {
      /* condivisione annullata dal lettore */
    }
  }
  return (
    <button
      type="button"
      onClick={condividi}
      aria-label="Condividi articolo"
      className="inline-flex min-h-[44px] items-center gap-2 border-2 border-nero bg-white px-2.5 text-[14px] sm:px-3 sm:text-[15px] font-semibold leading-tight hover:bg-giallo"
    >
      <Share2 className="h-[18px] w-[18px]" strokeWidth={2.4} aria-hidden />
      <span aria-live="polite">{copiato ? 'Link copiato' : 'Condividi'}</span>
    </button>
  );
}
