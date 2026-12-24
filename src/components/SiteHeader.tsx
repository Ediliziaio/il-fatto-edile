import { Link, NavLink, useLocation } from 'react-router';
import { CATEGORIES, SITE } from '@/data/articles';
import type { CategorySlug } from '@/types/article';
import { Menu, X, Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import Marchio from './Marchio';

declare const __BUILD_DATE__: string;

const fmt = (d: Date) => {
  const s = d.toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  return s[0].toUpperCase() + s.slice(1);
};

/** valore di partenza: uguale in SSR e nel primo render client (nessun mismatch) */
const buildDate = () => fmt(new Date(`${__BUILD_DATE__}T12:00:00`));
/** giorno reale di chi sta visitando */
const realToday = () => fmt(new Date());

const FORMAT_LINKS = [
  { to: '/checklist', label: 'Checklist' },
  { to: '/domande', label: 'Domande' },
  { to: '/top-5', label: 'Top 5' },
  { to: '/top-10', label: 'Top 10' },
  { to: '/news', label: 'News' },
];

const TESTATA_LINKS = [
  { to: '/archivio', label: 'Archivio articoli' },
  { to: '/chi-siamo', label: 'Chi siamo' },
  { to: '/diventa-autore', label: 'Diventa autore' },
  { to: '/contatti', label: 'Contatti e pubblicità' },
];

/** Nel menu il campo della testata viene prima: sicurezza, cantieri, materiali in opera. */
const ORDINE: CategorySlug[] = ['sicurezza', 'progetti', 'materiali', 'innovazione', 'normativa-bonus', 'mercato', 'sostenibilita', 'eventi'];
const SEZIONI = [...CATEGORIES].sort((a, b) => ORDINE.indexOf(a.slug) - ORDINE.indexOf(b.slug));

export default function SiteHeader() {
  const { pathname } = useLocation();
  const inPrima = pathname === '/';
  const [open, setOpen] = useState(false);
  // la data prerenderizzata è quella della build: la porto al giorno reale lato client
  const [today, setToday] = useState(buildDate);
  useEffect(() => {
    setToday(realToday());
  }, []);
  const chiudi = () => setOpen(false);

  const servizio = 'whitespace-nowrap py-2 font-semibold hover:bg-giallo';
  const icona = 'flex h-11 w-11 items-center justify-center hover:bg-giallo';

  const strumenti = (
    <div className="flex items-center">
      <nav aria-label="Rubriche" className="hidden items-center gap-4 text-[15px] lg:flex xl:gap-5">
        {FORMAT_LINKS.map((l) => (
          <NavLink key={l.to} to={l.to} className={({ isActive }) => `${servizio} ${isActive ? 'bg-giallo px-1.5' : ''}`}>
            {l.label}
          </NavLink>
        ))}
        <a href="#newsletter" className={servizio}>Newsletter</a>
      </nav>
      <Link to="/ricerca" onClick={chiudi} aria-label="Cerca nel sito" className={`${icona} -mr-1 lg:ml-2 lg:-mr-3`}>
        <Search className="h-[22px] w-[22px]" strokeWidth={2.6} />
      </Link>
      <button
        type="button"
        className={`${icona} -mr-2 lg:hidden`}
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Chiudi menu' : 'Apri menu'}
        aria-expanded={open}
        aria-controls="menu-completo"
      >
        {open ? <X className="h-7 w-7" strokeWidth={2.6} /> : <Menu className="h-7 w-7" strokeWidth={2.6} />}
      </button>
    </div>
  );

  return (
    <header className="bg-white">
      {inPrima ? (
        /* prima pagina: la scritta prende tutta la larghezza */
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex min-h-[40px] items-center justify-between gap-4">
            {/* titolo della testata: unico h1 della prima pagina */}
            <h1 className="font-titolo text-[19px] font-extrabold leading-none lg:text-[21px]">Il Fatto Edile: cantiere e sicurezza</h1>
            <p className="ml-auto hidden whitespace-nowrap text-[15px] text-grigio lg:block xl:mx-auto">{today}</p>
            {strumenti}
          </div>
          <Link to="/" onClick={chiudi} aria-label="Il Fatto Edile — home" className="block pb-3 md:pb-3.5">
            <Marchio className="block h-[17.5vw] w-full md:h-[13.2vw] xl:h-[166px]" />
          </Link>
        </div>
      ) : (
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 lg:py-3.5">
          <Link to="/" onClick={chiudi} aria-label="Il Fatto Edile — home" className="block shrink-0">
            <Marchio className="block h-[42px] w-[min(212px,54vw)] lg:h-[70px] lg:w-[400px]" />
          </Link>
          <div className="flex flex-col items-end lg:gap-0.5">
            <p className="hidden text-[15px] text-grigio lg:block">
              {SITE.tagline} · {today}
            </p>
            {strumenti}
          </div>
        </div>
      )}

      {/* sezioni: una riga sola, sul telefono scorre */}
      <nav aria-label="Navigazione principale" onClick={chiudi} className="border-b-2 border-t-[6px] border-nero bg-giallo">
        <div className="scorre mx-auto max-w-7xl px-4">
          <ul className="flex min-w-max justify-between gap-4 lg:min-w-0 lg:gap-2">
            {SEZIONI.map((c) => (
              <li key={c.slug}>
                <NavLink
                  to={`/categoria/${c.slug}`}
                  className={({ isActive }) =>
                    `flex h-11 items-center whitespace-nowrap font-titolo text-[18px] font-extrabold leading-none lg:text-[clamp(16px,1.52vw,20px)] ${
                      isActive ? 'bg-nero px-2.5 text-white' : 'hover:underline hover:decoration-[3px] hover:underline-offset-4'
                    }`
                  }
                >
                  {c.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {open && (
        <nav id="menu-completo" aria-label="Tutte le pagine" onClick={chiudi} className="border-b-[6px] border-nero px-4 pb-4 pt-2 lg:hidden">
          <div className="grid grid-cols-2 gap-x-6">
            {[FORMAT_LINKS, TESTATA_LINKS].map((gruppo, i) => (
              <ul key={i}>
                {gruppo.map((l) => (
                  <li key={l.to} className="border-b border-filo">
                    <NavLink to={l.to} className="flex min-h-[44px] items-center font-titolo text-[20px] font-extrabold leading-none">
                      {l.label}
                    </NavLink>
                  </li>
                ))}
                {i === 1 && (
                  <li>
                    <a href="#newsletter" className="flex min-h-[44px] items-center font-titolo text-[20px] font-extrabold leading-none">
                      Newsletter
                    </a>
                  </li>
                )}
              </ul>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
