import type { Article } from '@/types/article';
import { haFoto } from './copertine';

/** Altezza stimata di un pezzo in una colonna da 288 px: serve solo a pareggiare le colonne. */
const righe = (testo: string, perRiga: number) => Math.ceil(testo.length / perRiga);
const altezza = (a: Article, pieno: boolean) =>
  (pieno
    ? 40 + righe(a.title, 17) * 35 + 12 + righe(a.excerpt, 32) * 23
    : (haFoto(a) ? 192 + righe(a.title, 23) * 27 : righe(a.title, 20) * 32) + 8 + righe(a.excerpt, 37) * 23) +
  (a.sponsor ? 34 : 0) + 27 + 42;

export interface Pezzo { a: Article; i: number; pieno: boolean }

function distribuisci(pezzi: Pezzo[], n: number, inserto: number) {
  const partenza = Array.from({ length: n }, (_, c) => (c === n - 1 ? inserto : 0));
  // i primi vanno nella colonna più corta: la lettura per data resta da sinistra a destra
  const liberi = Math.min(5, Math.max(0, pezzi.length - n));
  const fissi = pezzi.length - liberi;
  const dove: number[] = [];
  const alte = [...partenza];
  for (let k = 0; k < fissi; k++) {
    const c = alte.indexOf(Math.min(...alte));
    dove.push(c);
    alte[c] += altezza(pezzi[k].a, pezzi[k].pieno);
  }
  // gli ultimi si provano in tutti i modi: vince la disposizione con le colonne più pari
  let migliore = { dislivello: Infinity, coda: [] as number[] };
  const prova = (k: number, h: number[], coda: number[]) => {
    if (k === pezzi.length) {
      const dislivello = Math.max(...h) - Math.min(...h);
      if (dislivello < migliore.dislivello - 1) migliore = { dislivello, coda };
      return;
    }
    for (let c = 0; c < n; c++) {
      const h2 = [...h];
      h2[c] += altezza(pezzi[k].a, pezzi[k].pieno);
      prova(k + 1, h2, [...coda, c]);
    }
  };
  prova(fissi, alte, []);
  dove.push(...migliore.coda);
  const colonne: Pezzo[][] = Array.from({ length: n }, () => []);
  pezzi.forEach((p, k) => colonne[dove[k]].push(p));
  return { colonne, dislivello: migliore.dislivello };
}

/**
 * Dispone i pezzi su più colonne di altezza simile. Se i conti non tornano, gli ultimi
 * (al massimo tre) escono in `resto` e vanno in una fascia sotto, invece di lasciare un buco.
 */
export function disponi(articles: Article[], n: number, inserto = 0) {
  // la campitura gialla è una sola per mosaico: il primo pezzo senza foto
  const primoSenzaFoto = articles.findIndex((a) => !haFoto(a));
  const pezzi = articles.map((a, i) => ({ a, i, pieno: i === primoSenzaFoto }));
  let scelta = { ...distribuisci(pezzi, n, inserto), resto: [] as Article[] };
  for (let r = 1; r <= 3 && pezzi.length - r >= n; r++) {
    const d = distribuisci(pezzi.slice(0, -r), n, inserto);
    if (d.dislivello + r * 30 < scelta.dislivello) scelta = { ...d, resto: articles.slice(-r) };
  }
  return scelta;
}
