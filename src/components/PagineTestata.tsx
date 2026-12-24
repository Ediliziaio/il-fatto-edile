import { NavLink } from 'react-router';

const VOCI = [
  ['/chi-siamo', 'Chi siamo'],
  ['/diventa-autore', 'Diventa autore'],
  ['/contatti', 'Contatti e pubblicità'],
  ['/archivio', 'Archivio articoli'],
  ['/privacy', 'Privacy Policy'],
  ['/cookie-policy', 'Cookie Policy'],
];

/** Colonna di servizio delle pagine della testata: si passa dall'una all'altra senza scendere in fondo. */
export default function PagineTestata() {
  return (
    <nav aria-label="Pagine della testata" className="hidden border-t-[6px] border-nero lg:sticky lg:top-6 lg:block lg:self-start">
      <ul>
        {VOCI.map(([to, label]) => (
          <li key={to} className="border-b border-nero">
            <NavLink
              to={to}
              className={({ isActive }) => `flex min-h-[48px] items-center font-titolo text-[21px] font-extrabold leading-none hover:bg-giallo ${isActive ? 'bg-giallo px-3' : ''}`}
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
