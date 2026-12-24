import type { Article } from '@/types/article';
import conTesto from '@/data/copertine-con-testo.json';
import ritagliFoto from '@/data/ritagli.json';

const MISURE = conTesto as unknown as Record<string, [number, number]>;
const RITAGLI = ritagliFoto as unknown as Record<string, [number, number]>;

export const copertina = (a: Article) => a.coverSlug ?? a.slug;

/** Misure della copertina se ha il titolo scritto dentro la foto (elenco guardato a mano in copertine-con-testo.json). */
export const misureConTesto = (a: Article): [number, number] | undefined => MISURE[copertina(a)];

/**
 * La sola parte fotografica di una copertina col titolo stampato: stessa foto, senza le scritte.
 * I file stanno in /images/ritagli, le misure in ritagli.json.
 */
export const ritaglio = (a: Article): { src: string; w: number; h: number } | undefined => {
  const m = RITAGLI[copertina(a)];
  return m && { src: `/images/ritagli/${copertina(a)}.webp`, w: m[0], h: m[1] };
};

/** Un ritaglio alto sta accanto al testo; uno basso e lungo si mostra a tutta larghezza, senza ingrandirlo. */
export const ritaglioAlto = (a: Article) => {
  const r = ritaglio(a);
  return !!r && r.w < r.h * 2;
};

/** Negli elenchi si mostra una foto pulita: la copertina, oppure il suo ritaglio se ha il titolo dentro. */
export const haFoto = (a: Article) => !misureConTesto(a) || !!ritaglio(a);
