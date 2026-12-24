import { useEffect, useState } from 'react';

/** Segni di spunta dei controlli: gli stessi nell'indice delle checklist e negli articoli, solo su questo dispositivo. */
const STORAGE_KEY = 'ife-checklist-v1';

export const idControllo = (slug: string, punto: string) => `${slug}-${punto.slice(0, 40)}`;

function salva(s: Record<string, boolean>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
  } catch {
    /* quota o modalità privata: si prosegue senza salvare */
  }
}

export function useSpunte() {
  /* Parte vuoto: il primo render (e quindi l'HTML prerenderizzato dato ai crawler) è sempre
     l'elenco completo, senza dipendere da localStorage — che in fase di prerender non esiste. */
  const [spuntati, setSpuntati] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setSpuntati(JSON.parse(raw) as Record<string, boolean>);
    } catch {
      /* localStorage non disponibile: le caselle funzionano lo stesso, senza memoria */
    }
  }, []);

  const toggle = (id: string) => {
    const next = { ...spuntati };
    if (next[id]) delete next[id];
    else next[id] = true;
    setSpuntati(next);
    salva(next);
  };

  const azzera = () => {
    setSpuntati({});
    salva({});
  };

  return { spuntati, toggle, azzera };
}
