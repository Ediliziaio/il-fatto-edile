/** House advertising: static assets, no tracking scripts or third-party cookies. */
export type AdFormat = 'leaderboard' | 'rectangle' | 'halfpage' | 'inarticle' | 'wide-skyscraper';

/** logo: riquadro bianco col marchio originale sopra la creatività; le strisce lo hanno già dentro */
type Creative = { src: string; width: number; height: number; maxWidth: string; logo?: { left: string; top: string; width: string; height: string } };

const CREATIVES: Record<'rectangle' | 'vertical' | 'striscia' | 'telefono' | 'articolo', Creative> = {
  rectangle: {
    src: '/images/ads/eic-cantiere-rectangle.webp', width: 900, height: 750, maxWidth: '300px',
    logo: { left: '4%', top: '3%', width: '61%', height: '16%' },
  },
  vertical: {
    src: '/images/ads/eic-cantiere-vertical.webp', width: 600, height: 1200, maxWidth: '300px',
    logo: { left: '4%', top: '3%', width: '92%', height: '10.5%' },
  },
  striscia: { src: '/images/ads/eic-cantiere-striscia.webp', width: 1248, height: 104, maxWidth: '1248px' },
  telefono: { src: '/images/ads/eic-cantiere-striscia-telefono.webp', width: 358, height: 104, maxWidth: '430px' },
  articolo: { src: '/images/ads/eic-cantiere-articolo.webp', width: 660, height: 140, maxWidth: '660px' },
};

const CAMPAIGN_URL = 'https://www.ediliziaincloud.com/';
const ALT = 'Edilizia in Cloud — Il cantiere, sotto controllo. Lavori, costi e documenti in un’unica piattaforma. Scopri la piattaforma.';

function Banner({ creative, format, className = '' }: { creative: Creative; format: AdFormat; className?: string }) {
  const url = new URL(CAMPAIGN_URL);
  url.searchParams.set('utm_source', 'ilfattoedile');
  url.searchParams.set('utm_medium', 'banner');
  url.searchParams.set('utm_campaign', 'cantiere-sotto-controllo');
  url.searchParams.set('utm_content', format);
  return (
    <a
      href={url.toString()}
      target="_blank"
      rel="sponsored nofollow noopener noreferrer"
      aria-label={ALT}
      className={`relative w-full ${className}`}
      style={{ maxWidth: creative.maxWidth }}
    >
      <img src={creative.src} alt={ALT} width={creative.width} height={creative.height} loading="lazy" decoding="async" className="block h-auto w-full" />
      {/* Original, unmodified brand asset: generated art never redraws the logo. */}
      {creative.logo && (
        <span aria-hidden="true" className="absolute flex items-center justify-center bg-white" style={{ ...creative.logo, padding: '1.2%' }}>
          <img src="/images/ads/edilizia-in-cloud-logo-original.webp" alt="" width={720} height={174} loading="lazy" decoding="async" className="block h-full w-full object-contain" />
        </span>
      )}
    </a>
  );
}

/** dal tablet in su; sul telefono questi formati diventano tutti la striscia bassa */
const GRANDI: Record<string, Creative> = { leaderboard: CREATIVES.striscia, inarticle: CREATIVES.articolo, rectangle: CREATIVES.rectangle };

export default function AdSlot({ format, className = '' }: { format: AdFormat; className?: string }) {
  const tall = format === 'halfpage' || format === 'wide-skyscraper';
  return (
    <aside
      data-ad-slot={format}
      aria-label="Pubblicità: Edilizia in Cloud"
      // il formato verticale sul telefono occuperebbe uno schermo intero: lì restano le strisce
      className={`w-full ${tall ? 'hidden md:block' : ''} ${className}`}
    >
      <span className="mb-1 block text-[13px] leading-4 text-grigio">Pubblicità</span>
      {tall ? (
        <Banner creative={CREATIVES.vertical} format={format} className="block" />
      ) : (
        <>
          <Banner creative={GRANDI[format]} format={format} className="hidden md:block" />
          <Banner creative={CREATIVES.telefono} format={format} className="block md:hidden" />
        </>
      )}
    </aside>
  );
}
