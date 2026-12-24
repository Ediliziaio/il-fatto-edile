import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { X } from 'lucide-react';

const CONSENT_KEY = 'ife-cookie-consent-v1';

export interface ConsentState {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
}

export function getConsent(): ConsentState | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    const parsed = raw ? (JSON.parse(raw) as Partial<ConsentState>) : null;
    return parsed && typeof parsed.analytics === 'boolean' && typeof parsed.marketing === 'boolean' ? parsed as ConsentState : null;
  } catch {
    return null;
  }
}

function saveConsent(c: Omit<ConsentState, 'timestamp'>) {
  const state: ConsentState = { ...c, timestamp: new Date().toISOString() };
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(state));
  } catch {
    // The explicit choice still reaches the adapter for this page.
  }
  // hook per il consenso: qui attivare gli script di analytics/marketing
  window.dispatchEvent(new CustomEvent('ife-consent-updated', { detail: state }));
}

function Toggle({
  label,
  desc,
  checked,
  disabled,
  onChange,
}: {
  label: string;
  desc: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (v: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-nero py-2.5 last:border-0">
      <div>
        <p className="text-[16px] font-semibold leading-tight">{label}</p>
        <p className="mt-0.5 text-[14px] leading-snug text-grigio">{desc}</p>
      </div>
      <button
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange?.(!checked)}
        className={`relative mt-0.5 h-8 w-14 shrink-0 border-[3px] border-nero ${
          checked ? 'bg-giallo' : 'bg-white'
        } ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}
      >
        <span
          className={`absolute top-[3px] h-5 w-5 bg-nero ${checked ? 'right-[3px]' : 'left-[3px]'}`}
        />
      </button>
    </div>
  );
}

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    if (!getConsent()) {
      const t = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(t);
    }
  }, []);

  // riapertura del banner da Cookie Policy ("Modifica preferenze")
  useEffect(() => {
    const reopen = () => {
      const current = getConsent();
      setAnalytics(current?.analytics ?? false);
      setMarketing(current?.marketing ?? false);
      setVisible(true);
    };
    window.addEventListener('ife-open-cookie-banner', reopen);
    return () => window.removeEventListener('ife-open-cookie-banner', reopen);
  }, []);

  const close = (c: Omit<ConsentState, 'timestamp'>) => {
    saveConsent(c);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Consenso cookie"
      className="fixed inset-x-0 bottom-0 z-50 border-t-[6px] border-nero bg-white"
    >
      <div className="mx-auto max-h-[85vh] max-w-7xl overflow-y-auto px-4 py-2.5 md:py-4">
        {!customizing ? (
          <div className="grid gap-x-10 gap-y-2.5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            {/* sul telefono titolo e testo stanno in un solo capoverso: il banner non copre la pagina */}
            <div className="text-[13px] leading-[1.3] md:text-[15px] md:leading-[1.45]">
              <h2 className="inline font-semibold md:titolo md:mb-1 md:block md:text-[24px]">Questo sito usa i cookie</h2>{' '}
              <p className="inline max-w-[95ch] md:block">
                Utilizziamo cookie tecnici necessari al funzionamento e — previo consenso — cookie di analisi e di
                marketing, anche per mostrarti pubblicità pertinente con i contenuti de Il Fatto Edile. Puoi
                accettare tutto, rifiutare i cookie non necessari o personalizzare le preferenze. Dettagli nella{' '}
                <Link to="/cookie-policy" className="collegamento">Cookie Policy</Link> e
                nella <Link to="/privacy" className="collegamento">Privacy Policy</Link>.
              </p>
            </div>
            <div className="grid grid-cols-[auto_1fr_1fr] gap-2 md:flex">
              <button onClick={() => setCustomizing(true)} className="pulsante-vuoto !px-2.5 !text-[17px] md:!px-5 md:!text-[19px]">
                Personalizza
              </button>
              <button
                onClick={() => close({ necessary: true, analytics: false, marketing: false })}
                className="pulsante !px-2.5 !text-[17px] md:!px-5 md:!text-[19px]"
              >
                Rifiuta
              </button>
              <button
                onClick={() => close({ necessary: true, analytics: true, marketing: true })}
                className="pulsante !px-2.5 !text-[17px] md:!px-5 md:!text-[19px]"
              >
                Accetta tutti
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between">
              <h2 className="titolo text-[26px]">Preferenze cookie</h2>
              <button onClick={() => setCustomizing(false)} aria-label="Chiudi preferenze" className="-mr-2 flex h-11 w-11 items-center justify-center hover:bg-giallo">
                <X className="h-6 w-6" strokeWidth={2.6} />
              </button>
            </div>
            <div className="max-w-3xl">
              <Toggle
                label="Cookie tecnici (necessari)"
                desc="Indispensabili per navigazione, sicurezza e salvataggio di questa preferenza. Non richiedono consenso."
                checked
                disabled
              />
              <Toggle
                label="Cookie di analisi"
                desc="Statistiche di utilizzo per migliorare contenuti e navigazione."
                checked={analytics}
                onChange={setAnalytics}
              />
              <Toggle
                label="Cookie di marketing e profilazione"
                desc="Usati per mostrarti annunci pertinenti e misurare le campagne pubblicitarie, anche da parte di partner."
                checked={marketing}
                onChange={setMarketing}
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button onClick={() => close({ necessary: true, analytics, marketing })} className="pulsante">
                Salva preferenze
              </button>
              <button onClick={() => close({ necessary: true, analytics: true, marketing: true })} className="pulsante-vuoto">
                Accetta tutti
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
