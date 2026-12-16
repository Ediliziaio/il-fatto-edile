import { ARTICLES, CATEGORIES, SITE, getArticle } from '@/data/articles';
import { articleJsonLd, articleShareImage } from '@/lib/seo';
import { checklistJsonLd, totalChecklistPoints } from '@/lib/checklist';
import { questionsJsonLd, totalQuestions } from '@/lib/questions';
import type { ArticleFormat } from '@/types/article';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

interface HeadInput {
  title: string;
  description: string;
  canonical: string;
  type?: 'website' | 'article';
  image?: string;
  jsonLd?: Record<string, object | null>;
  noindex?: boolean;
}

function renderHead({ title, description, canonical, type = 'website', image = `${SITE.domain}/images/og-default.png`, jsonLd, noindex }: HeadInput) {
  const tags: string[] = [
    `<title>${esc(title)}</title>`,
    `<meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'}" />`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${esc(canonical)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${esc(canonical)}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
  ];
  if (image) {
    tags.push(`<meta property="og:image" content="${esc(image)}" />`);
    tags.push(`<meta property="og:image:alt" content="${esc(title)}" />`);
    if (image.endsWith('/images/og-default.png') || image.includes('/images/og/')) {
      tags.push('<meta property="og:image:width" content="1200" />');
      tags.push('<meta property="og:image:height" content="630" />');
    }
    tags.push(`<meta name="twitter:image" content="${esc(image)}" />`);
  }
  if (jsonLd) {
    for (const [id, data] of Object.entries(jsonLd)) {
      if (!data) continue;
      const json = JSON.stringify(data).replace(/<\//g, '<\\/');
      tags.push(`<script type="application/ld+json" data-seo="${esc(id)}">${json}</script>`);
    }
  }
  return tags.join('\n    ');
}

const FORMAT_META: Record<ArticleFormat, { title: string; intro: string; path: string }> = {
  top5: {
    title: 'Le guide Top 5',
    intro: 'Cinque punti operativi per volta: adempimenti, controlli da fare, errori da evitare e criteri di scelta, in forma di checklist pronta all\u2019uso.',
    path: '/top-5',
  },
  top10: {
    title: 'Le classifiche Top 10',
    intro: 'Dieci punti per coprire una pratica dall\u2019inizio alla fine: permessi, verifiche, documenti e passaggi da non saltare in cantiere.',
    path: '/top-10',
  },
  news: {
    title: 'News dall\u2019edilizia',
    intro: 'Cosa cambia davvero in cantiere quando cambiano norme e regole: gli aggiornamenti tradotti in adempimenti concreti.',
    path: '/news',
  },
};

const LEGAL_META: Record<string, { title: string; description: string }> = {
  '/privacy': {
    title: 'Privacy Policy',
    description: 'Informativa sul trattamento dei dati personali ai sensi del Regolamento (UE) 2016/679 (GDPR) del sito Il Fatto Edile: titolare, finalità, basi giuridiche, diritti degli interessati.',
  },
  '/cookie-policy': {
    title: 'Cookie Policy',
    description: 'Cookie policy del sito Il Fatto Edile: cosa sono i cookie, quali utilizziamo (tecnici, analitici, marketing), come gestire o revocare il consenso.',
  },
  '/chi-siamo': {
    title: 'Chi siamo',
    description: 'Il Fatto Edile si occupa di cantiere e sicurezza: la linea editoriale, il metodo di verifica dei contenuti, la redazione e l\u2019editore.',
  },
  '/diventa-autore': {
    title: 'Diventa autore',
    description: "Coordinatori, RSPP, direttori di cantiere: scrivi di sicurezza e organizzazione dei lavori su Il Fatto Edile. Come candidarsi come autore.",
  },
  '/contatti': {
    title: 'Contatti e pubblicità',
    description: 'Contatti de Il Fatto Edile: redazione, segnalazioni, ufficio commerciale e informazioni per le inserzioni pubblicitarie sul sito.',
  },
};

export function headFor(url: string): string {
  const path = url.split('?')[0];

  if (path === '/') {
    return renderHead({
      title: `${SITE.name} — Cantiere e sicurezza`,
      description: SITE.metaDescription,
      canonical: SITE.domain + '/',
      image: `${SITE.domain}/images/og-default.png`,
      jsonLd: {
        itemlist: {
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          itemListElement: ARTICLES.slice(0, 10).map((a, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: `${SITE.domain}/articolo/${a.slug}`,
            name: a.title,
          })),
        },
      },
    });
  }

  const articleMatch = path.match(/^\/articolo\/(.+)$/);
  if (articleMatch) {
    const a = getArticle(articleMatch[1]);
    if (a) {
      return renderHead({
        // titoli lunghi restano non-brandizzati per non superare troppo la soglia SERP (~60)
        title: a.seoTitle ?? (a.title.length > 55 ? a.title : `${a.title} | ${SITE.name}`),
        description: a.seoDescription ?? a.excerpt,
        canonical: `${SITE.domain}/articolo/${a.slug}`,
        type: 'article',
        image: articleShareImage(a),
        jsonLd: articleJsonLd(a),
      });
    }
  }

  const catMatch = path.match(/^\/categoria\/(.+)$/);
  if (catMatch) {
    const c = CATEGORIES.find((x) => x.slug === catMatch[1]);
    if (c) {
      return renderHead({
        title: `${c.label}: news e guide | ${SITE.name}`,
        description: c.description,
        canonical: `${SITE.domain}/categoria/${c.slug}`,
      });
    }
  }

  const format = (['top5', 'top10', 'news'] as ArticleFormat[]).find((f) => FORMAT_META[f].path === path);
  if (format) {
    const m = FORMAT_META[format];
    return renderHead({
      title: `${m.title} | ${SITE.name}`,
      description: m.intro,
      canonical: `${SITE.domain}${m.path}`,
    });
  }

  if (path === '/checklist') {
    const total = totalChecklistPoints();
    return renderHead({
      title: `Indice delle checklist di cantiere — ${total} controlli | ${SITE.name}`,
      description: `${total} controlli operativi raccolti dalle guide de Il Fatto Edile: adempimenti, verifiche ed errori da evitare, raggruppati per ambito di cantiere.`,
      canonical: `${SITE.domain}/checklist`,
      jsonLd: checklistJsonLd(),
    });
  }

  if (path === '/domande') {
    const total = totalQuestions();
    return renderHead({
      title: `Le domande sul cantiere — ${total} risposte | ${SITE.name}`,
      description: `${total} domande con risposta sulla pratica di cantiere: permessi, adempimenti, verifiche, documenti e costi, raggruppate per ambito.`,
      canonical: `${SITE.domain}/domande`,
      jsonLd: questionsJsonLd(),
    });
  }

  if (path === '/archivio') {
    return renderHead({
      title: `Archivio: tutti gli articoli | ${SITE.name}`,
      description: 'L\u2019archivio completo delle guide de Il Fatto Edile: checklist, adempimenti, controlli e pratiche di cantiere.',
      canonical: `${SITE.domain}/archivio`,
    });
  }

  if (path === '/ricerca') {
    return renderHead({
      title: `Cerca nel sito | ${SITE.name}`,
      description: 'Cerca tra guide, classifiche e notizie de Il Fatto Edile: bonus, normativa, mercato, materiali e innovazione per l\u2019edilizia.',
      canonical: `${SITE.domain}/ricerca`,
      noindex: true, // pagina di ricerca interna: mai indicizzare (thin/duplicata)
    });
  }

  const legal = LEGAL_META[path];
  if (legal) {
    return renderHead({
      title: `${legal.title} | ${SITE.name}`,
      description: legal.description,
      canonical: `${SITE.domain}${path}`,
    });
  }

  return renderHead({
    title: `${SITE.name} — Cantiere e sicurezza`,
    description: SITE.description,
    canonical: SITE.domain + path,
  });
}

export const ROUTES: string[] = [
  '/',
  ...(['top5', 'top10', 'news'] as ArticleFormat[]).map((f) => FORMAT_META[f].path),
  ...CATEGORIES.map((c) => `/categoria/${c.slug}`),
  ...ARTICLES.map((a) => `/articolo/${a.slug}`),
  '/archivio',
  '/checklist',
  '/domande',
  '/ricerca',
  ...Object.keys(LEGAL_META),
];

export interface SitemapEntry {
  loc: string;
  lastmod: string;
  changefreq: string;
  priority: string;
}

/**
 * Voci sitemap generate dalle stesse fonti dati delle rotte prerenderizzate:
 * resta sempre in sync con i contenuti reali (nessuna pagina indicizzabile fuori sitemap).
 * Esclude /ricerca e le pagine legali (nessun valore di ranking).
 */
export function sitemapEntries(today: string): SitemapEntry[] {
  const abs = (p: string) => `${SITE.domain}${p}`;
  const entries: SitemapEntry[] = [
    { loc: SITE.domain + '/', lastmod: today, changefreq: 'daily', priority: '1.0' },
  ];
  for (const f of ['top5', 'top10', 'news'] as ArticleFormat[]) {
    entries.push({ loc: abs(FORMAT_META[f].path), lastmod: today, changefreq: 'daily', priority: '0.9' });
  }
  entries.push({ loc: abs('/archivio'), lastmod: today, changefreq: 'weekly', priority: '0.6' });
  // asset distintivo della testata: massima priorita' dopo la home
  entries.push({ loc: abs('/checklist'), lastmod: today, changefreq: 'weekly', priority: '0.9' });
  entries.push({ loc: abs('/domande'), lastmod: today, changefreq: 'weekly', priority: '0.9' });
  for (const c of CATEGORIES) {
    entries.push({ loc: abs(`/categoria/${c.slug}`), lastmod: today, changefreq: 'weekly', priority: '0.7' });
  }
  for (const a of ARTICLES) {
    entries.push({
      loc: abs(`/articolo/${a.slug}`),
      lastmod: a.updatedAt ?? a.publishedAt,
      changefreq: 'weekly',
      priority: '0.8',
    });
  }
  // pagine istituzionali (E-E-A-T / trust): utili in indice
  entries.push({ loc: abs('/chi-siamo'), lastmod: today, changefreq: 'monthly', priority: '0.4' });
  entries.push({ loc: abs('/diventa-autore'), lastmod: '2026-12-16', changefreq: 'monthly', priority: '0.5' });
  entries.push({ loc: abs('/contatti'), lastmod: today, changefreq: 'monthly', priority: '0.4' });
  return entries;
}
