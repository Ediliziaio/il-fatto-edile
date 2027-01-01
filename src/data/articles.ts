import { editorialAcquaRefrigerata20270101 } from "./editorial20270101-isolamento-tubazioni";
import { editorialCircuitiRadianti20261224 } from "./editorial20261224-circuiti-radianti";
import { editorialCopriferro20261223 } from "./editorial20261223-copriferro";
import { editorialBotola20261223 } from "./editorial20261223-botola";
import { editorialBattente20261222 } from "./editorial20261222-battente";
import { editorialCassettaWc20261221 } from "./editorial20261221-cassetta-wc";
import { editorialControtelaio20261221 } from "./editorial20261221-controtelaio";
import { editorialGiuntoMassetto20261220 } from "./editorial20261220-giunto-massetto";
import { editorialRinforzi20261220 } from "./editorial20261220-rinforzi";
import { editorialCaroMateriali20261219 } from "./editorial20261219-caro-materiali";
import { editorialApertura20261219 } from "./editorial20261219-apertura";
import { editorialSpalmacrediti20261219 } from "./editorial20261219-spalmacrediti";
import { editorialCaseGreen20261218 } from "./editorial20261218-case-green";
import { editorialGuaina20261218 } from "./editorial20261218-guaina";
import { editorialInserti20261218 } from "./editorial20261218-inserti";
import { editorialAncoraggi20261217 } from "./editorial20261217-ancoraggi";
import { editorialOsb20261216 } from "./editorial20261216-osb";
import { editorialMassetto20261216 } from "./editorial20261216-massetto";
import { editorialCollettore20261215 } from "./editorial20261215-collettore";
import { editorialScarico20261215 } from "./editorial20261215-scarico";
import { editorialBattiscopa20261214 } from "./editorial20261214-battiscopa";
import { editorialAttraversamenti20261214 } from "./editorial20261214-attraversamenti";
import { editorialCampione20261213 } from "./editorial20261213-campione";
import { editorialPonteggio20261212 } from "./editorial20261212-ponteggio";
import { editorialConsegne20261212 } from "./editorial20261212-consegne";
import { editorialPonte20261211 } from "./editorial20261211-ponte";
import { editorial20261211 } from "./editorial20261211";
import { condono2027 } from "./condono-2027";
import { editorial20261117 } from "./editorial20261117";
import { editorialNative } from "./editorial-native";
import type { Article, CategorySlug } from '@/types/article';
import { CATEGORIES } from '@/types/article';
import { batch1 } from './articles-batch1';
import { batch2 } from './articles-batch2';
import { batch3 } from './articles-batch3';
import { batch4 } from './articles-batch4';

// Doppioni ritirati: stesso tema già trattato meglio altrove nella rete.
// L'indirizzo risponde 301 verso la pagina tenuta (vercel.json).
const RITIRATI = new Set(['news-direttiva-case-green-ue', 'news-prezzi-materiali-costruzione']);

export const ARTICLES: Article[] = [...editorialAcquaRefrigerata20270101, ...editorialCircuitiRadianti20261224, ...editorialCopriferro20261223, ...editorialBotola20261223, ...editorialBattente20261222, ...editorialCassettaWc20261221, ...editorialControtelaio20261221, ...editorialGiuntoMassetto20261220, ...editorialRinforzi20261220, ...editorialCaroMateriali20261219, ...editorialApertura20261219, ...editorialSpalmacrediti20261219, ...editorialCaseGreen20261218, ...editorialGuaina20261218, ...editorialInserti20261218, ...editorialAncoraggi20261217, ...editorialOsb20261216, ...editorialMassetto20261216, ...editorialCollettore20261215, ...editorialScarico20261215, ...editorialBattiscopa20261214, ...editorialAttraversamenti20261214, ...editorialCampione20261213, ...editorialPonteggio20261212, ...editorialConsegne20261212, ...editorialPonte20261211, ...editorial20261211, ...condono2027, ...editorial20261117, ...editorialNative, ...batch1, ...batch2, ...batch3, ...batch4].filter((a) => !RITIRATI.has(a.slug)).sort(
  (a, b) => b.publishedAt.localeCompare(a.publishedAt),
);

/**
 * Articoli che alimentano gli indici tematici del sito (checklist, domande):
 * restano fuori i contenuti che non parlano di pratica di cantiere.
 */
export const INDEX_ARTICLES: Article[] = ARTICLES.filter((a) => !a.excludeFromIndexes);

export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug);

export const byCategory = (cat: CategorySlug) => ARTICLES.filter((a) => a.category === cat);

export const byFormat = (format: Article['format']) => ARTICLES.filter((a) => a.format === format);

export function relatedArticles(article: Article, n = 4): Article[] {
  const generic = new Set(['edilizia', 'costruzioni', 'cantiere', 'news', '2025', '2026']);
  const normalize = (tag: string) => tag.trim().toLocaleLowerCase('it');
  const tags = new Set(article.tags.map(normalize).filter((tag) => !generic.has(tag)));
  const references = new Set(article.content.filter((block) => block.type === 'readalso').map((block) => block.slug));
  return ARTICLES.filter((candidate) => candidate.slug !== article.slug)
    .map((candidate, index) => {
      const overlap = new Set(candidate.tags.map(normalize).filter((tag) => tags.has(tag))).size;
      const score = overlap * 8 + (candidate.category === article.category ? 4 : 0) + (references.has(candidate.slug) ? 16 : 0);
      return { candidate, index, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, n)
    .map(({ candidate }) => candidate);
}

export const categoryLabel = (slug: CategorySlug) =>
  CATEGORIES.find((c) => c.slug === slug)?.label ?? slug;

export { CATEGORIES };

// I tag restano etichette editoriali sugli articoli (usate dalla ricerca interna),
// ma NON generano più pagine: con questo volume di contenuti erano 137 pagine thin
// in noindex, crawlate e scartate da Google. Gli URL /tag/* sono in 301 sulle
// categorie (vercel.json).

export const SITE = {
  name: 'Il Fatto Edile',
  domain: 'https://www.ilfattoedile.it',
  tagline: 'Cantiere e sicurezza, passo per passo',
  description:
    'Il Fatto Edile è la testata del cantiere e della sicurezza: ponteggi, obblighi del D.Lgs. 81/2008, organizzazione del cantiere, BIM e materiali in opera, spiegati con guide e checklist per imprese edili, tecnici e coordinatori della sicurezza.',
  /** meta description home ottimizzata (<160 caratteri) per evitare il troncamento in SERP */
  metaDescription:
    'Ponteggi, sicurezza secondo il D.Lgs. 81/2008, organizzazione del cantiere, BIM e materiali in opera: guide e checklist pratiche per imprese edili e tecnici.',
  /** form del CRM Edilizia in Cloud che riceve le iscrizioni alla newsletter */
  crmFormId: '602f4126-99bd-49c5-b978-4144eb327533',
};
