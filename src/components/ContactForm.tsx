"use client";
import {useEffect, useRef} from "react";
import {inviaLead} from "../lib/eicLead";

const motivi = [
  ["articolo", "Proporre un articolo", "Quale tema vuoi approfondire e perché interessa ai lettori?", "Redazione"],
  ["autore", "Candidarmi come autore o giornalista", "", "Candidature"],
  ["notizia", "Segnalare una notizia o inviare un comunicato", "Che cosa è successo, dove e quando?", "Redazione"],
  ["rettifica", "Segnalare un errore", "Quale passaggio va corretto e perché?", "Redazione"],
  ["pubblicita", "Pubblicità o articolo sponsorizzato", "Che cosa vuoi promuovere e in quale periodo?", "Commerciale"],
  ["partnership", "Proporre una partnership", "Che iniziativa hai in mente e con quale organizzazione?", "Partnership"],
  ["altro", "Altra richiesta", "Come possiamo aiutarti?", "Informazioni"]
];

function collega(form: HTMLFormElement) {
  const motivo = form.elements.namedItem("motivo") as HTMLSelectElement;
  const telefono = form.elements.namedItem("telefono") as HTMLInputElement;
  const risposta = form.elements.namedItem("risposta") as HTMLSelectElement;
  const pulsante = form.querySelector("button[type=submit]") as HTMLButtonElement;
  const errore = form.querySelector<HTMLElement>("[role=alert]")!;
  const campi = form.querySelector("fieldset")!;
  const richiesta = new URLSearchParams(location.search).get("motivo");
  if (motivi.some(m=>m[0]===richiesta)) motivo.value=richiesta!;
  function aggiorna(){
    const codice=motivo.value;
    const attivo=codice!=="autore";
    campi.hidden=campi.disabled=!attivo;
    form.querySelectorAll<HTMLElement>("[data-per]").forEach(el=>{
      el.hidden=!el.dataset.per!.split(" ").includes(codice);
      const input=el.querySelector("input");
      if(input) input.disabled=el.hidden;
    });
    form.querySelector("[data-domanda]")!.textContent=motivi.find(m=>m[0]===codice)?.[2] || "";
    telefono.required=risposta.value==="Telefono";
    form.querySelector("[data-tel]")!.textContent=telefono.required?"Telefono *":"Telefono (facoltativo)";
    errore.hidden=true;
  }
  function promuovi(){motivo.value="pubblicita"; aggiorna(); motivo.focus()}
  const promo=form.querySelector("button[type=button]")!;
  async function invia(e: Event){
    e.preventDefault();
    if(campi.disabled || pulsante.disabled) return;
    const dati: Record<string,string>={};
    new FormData(form).forEach((v,k)=>{if(String(v).trim()) dati[k]=String(v).trim()});
    const tipo=motivi.find(m=>m[0]===motivo.value);
    if(!tipo || dati.sito_web) return;
    errore.hidden=true;
    if(!dati.nome || !dati.messaggio || (motivo.value==="rettifica" && !dati.articolo) ||
       (dati.telefono && !/^[+() .0-9-]+$/.test(dati.telefono)) ||
       (dati.telefono && dati.telefono.replace(/\D/g,"").length<6) ||
       (dati.link && !/^https?:\/\//i.test(dati.link))){
      errore.textContent="Controlla i campi obbligatori, il numero di telefono e gli eventuali link (http o https).";
      errore.hidden=false;return;
    }
    pulsante.disabled=motivo.disabled=campi.disabled=true;
    pulsante.textContent="Invio in corso…";
    try{
      await inviaLead("602f4126-99bd-49c5-b978-4144eb327533",{...dati,tipo:"contatto",testata:"Il Fatto Edile",reparto:tipo[3],pagina:location.origin+location.pathname});
      form.hidden=true;
      const ok=form.nextElementSibling as HTMLElement;
      ok.hidden=false;ok.focus();
    }catch{
      pulsante.disabled=motivo.disabled=campi.disabled=false;
      pulsante.textContent="Invia richiesta";
      errore.textContent="Invio non riuscito. I dati sono rimasti nel modulo. Riprova tra poco.";
      errore.hidden=false;
    }
  }
  aggiorna();
  form.addEventListener("change",aggiorna);
  promo.addEventListener("click",promuovi);
  form.addEventListener("submit",invia);
  return ()=>{
    form.removeEventListener("change",aggiorna);
    promo.removeEventListener("click",promuovi);
    form.removeEventListener("submit",invia);
  };
}

export default function ContactForm(){
  const ref=useRef<HTMLFormElement>(null);
  useEffect(()=>{if(ref.current) return collega(ref.current)},[]);
  return <div className="richiesta-testata">
    <style>{`
.richiesta-testata{max-width:760px;font-size:17px;line-height:1.5}
.richiesta-testata form{display:grid;gap:16px;border:3px solid #111;border-top-width:10px;padding:clamp(16px,3vw,28px);background:#fff;min-width:0}
.richiesta-testata fieldset{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;min-width:0;padding:0;border:0;margin:0}
.richiesta-testata label{display:block;font-weight:600;font-size:16px;line-height:1.4;min-width:0}
.richiesta-testata :is(input:not([type=checkbox]),textarea,select){display:block;font:400 17px/1.4 Barlow,system-ui,sans-serif;border:2px solid #111;border-radius:0;width:100%;min-width:0;max-width:100%;min-height:48px;box-sizing:border-box;padding:10px 12px;background-color:#fff;color:#111;margin-top:5px}
.richiesta-testata input[type=checkbox]{margin:0 8px 0 0;vertical-align:-6px}
.richiesta-testata ::placeholder{color:#54544F;opacity:1}
.richiesta-testata button[type=submit],.richiesta-testata a.autore{display:block;background:#111;color:#fff;padding:14px 20px;font:800 21px/1 "Barlow Condensed",sans-serif;cursor:pointer;text-align:center;text-decoration:none;border:0}
.richiesta-testata button[type=submit]:hover,.richiesta-testata a.autore:hover{background:#FBBA00;color:#111}
.richiesta-testata a:not(.autore),.richiesta-testata button[type=button]{color:#111;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:3px;cursor:pointer;font:inherit;font-weight:600}
.richiesta-testata button[type=button]{background:none;border:0;padding:0}
.richiesta-testata small{display:block;font-weight:400;font-size:15px;line-height:1.45}
.richiesta-testata [role=alert]{color:#B3261E;font-weight:600}
.richiesta-testata [role=status]{background:#FBBA00;padding:20px;font-weight:600}
.richiesta-testata [hidden]{display:none!important}
`}</style>
    <form ref={ref} method="post" aria-label="Scrivi alla testata">
      <label>Perché ci scrivi? *
        <select name="motivo" required defaultValue=""><option value="" disabled>Scegli il motivo</option>
          {motivi.map(([id,nome])=><option key={id} value={id}>{nome}</option>)}
        </select>
      </label>
      <a hidden data-per="autore" className="autore" href="/diventa-autore">Vai a Diventa autore →</a>
      <fieldset disabled>
        <small data-per="articolo" hidden>La redazione valuterà la proposta. La pubblicazione non è garantita. Vuoi promuovere un prodotto? <button type="button">Scegli pubblicità</button></small>
        <label data-per="rettifica" hidden>Titolo o link dell’articolo *<input name="articolo" required maxLength={500}/></label>
        <label>Messaggio *<small data-domanda=""></small><textarea name="messaggio" rows={5} required maxLength={5000}/></label>
        <label data-per="notizia articolo rettifica pubblicita partnership" hidden>Link a materiali o sito (facoltativo)<input name="link" type="url" maxLength={1000} placeholder="https://…"/></label>
        <label>Nome e cognome *<input name="nome" autoComplete="name" required maxLength={120}/></label>
        <label data-per="pubblicita partnership notizia" hidden>Azienda o ente (facoltativo)<input name="azienda" autoComplete="organization" maxLength={160}/></label>
        <label>Email *<input name="email" type="email" autoComplete="email" required maxLength={200}/></label>
        <label>Come preferisci ricevere risposta?<select name="risposta"><option>Email</option><option>Telefono</option></select></label>
        <label><span data-tel="">Telefono (facoltativo)</span><input name="telefono" type="tel" autoComplete="tel" maxLength={30} pattern=".*[0-9].*"/></label>
        <input hidden tabIndex={-1} autoComplete="off" name="sito_web" aria-hidden="true"/>
        <label><input className="casella" type="checkbox" name="privacy" value="si" required/> Ho letto l’<a href="/privacy" target="_blank" rel="noopener">informativa privacy</a> e acconsento al trattamento dei dati per ricevere risposta. *</label>
        <small>* Campi obbligatori</small>
        <div role="alert" hidden></div>
        <button type="submit">Invia richiesta</button>
      </fieldset>
    </form>
    <div role="status" hidden tabIndex={-1}>Grazie, Il Fatto Edile ha ricevuto la tua richiesta.</div>
  </div>
}
