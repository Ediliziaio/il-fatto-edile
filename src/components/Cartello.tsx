import { Link } from 'react-router';

/** Intestazione di sezione: filetto nero a tutta larghezza e titolo sul giallo, col rimando a destra. */
export default function Cartello({ titolo, to, rimando, id }: { titolo: string; to?: string; rimando?: string; id?: string }) {
  return (
    <div className="asta mb-5">
      <h2 id={id} className="cartello text-[28px] leading-none md:text-[36px]">{titolo}</h2>
      {to && (
        <Link to={to} className="shrink-0 py-3 pl-3 font-titolo text-[18px] font-extrabold leading-none hover:underline hover:decoration-[3px] hover:underline-offset-4 md:text-[20px]">
          {rimando ?? 'Vedi tutti'}
        </Link>
      )}
    </div>
  );
}
