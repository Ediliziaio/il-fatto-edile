import type { Article } from '@/types/article';
import conTesto from '@/data/copertine-con-testo.json';

const MISURE = conTesto as unknown as Record<string, [number, number]>;

export const copertina = (a: Article) => a.coverSlug ?? a.slug;

/** Misure della copertina se ha il titolo scritto dentro la foto (elenco guardato a mano in copertine-con-testo.json). */
export const misureConTesto = (a: Article): [number, number] | undefined => MISURE[copertina(a)];

/** Negli elenchi una copertina col titolo dentro non si mostra: la foto resta nell'articolo. */
export const haFoto = (a: Article) => !misureConTesto(a);
