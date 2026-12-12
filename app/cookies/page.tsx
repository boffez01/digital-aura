"use client"

import LegalPage, { type LegalCopy } from "../components/legal-page"
import { openCookiePreferences } from "@/lib/consent"
import { useLanguage } from "../contexts/language-context"
import { btnPrimary } from "../components/ui-kit"

const it: LegalCopy = {
  title: "Cookie policy",
  updated: "Ultimo aggiornamento: 12 dicembre 2026",
  intro: "Questa pagina spiega quali cookie e strumenti simili usa praxisfutura.com, secondo le Linee guida del Garante privacy del 10 giugno 2021. Non usiamo cookie di profilazione né strumenti pubblicitari.",
  sections: [
    { title: "Strumenti tecnici (sempre attivi)", body: [
      "Servono a far funzionare il sito e non richiedono il consenso. Sono salvati nella memoria del browser (localStorage), non vengono inviati a terzi e non servono a riconoscerti:",
      [
        "language: ricorda la lingua scelta (italiano o inglese). Resta finché non cancelli i dati del browser.",
        "cookie-consent: ricorda le tue scelte su questa pagina. Ti chiediamo di nuovo il consenso dopo 6 mesi.",
      ],
    ] },
    { title: "Protezione anti-spam: Google reCAPTCHA", body: [
      "Quando compili il modulo di contatto o la prenotazione carichiamo Google reCAPTCHA, che può impostare cookie di Google (per esempio _GRECAPTCHA) per distinguere le persone dai programmi automatici. Il servizio non viene caricato se visiti soltanto le pagine.",
      "Fornitore: Google Ireland Ltd. Maggiori informazioni nella [privacy policy di Google](https://policies.google.com/privacy).",
    ] },
    { title: "Statistiche (solo con il tuo consenso)", body: [
      "Se le accetti, usiamo Vercel Web Analytics per contare in forma anonima le pagine visitate. Lo strumento non usa cookie e non crea profili: i dati sono aggregati e servono solo a capire quali pagine migliorare.",
      "Fornitore: Vercel Inc. Maggiori informazioni nella [documentazione sulla privacy di Vercel](https://vercel.com/docs/analytics/privacy-policy).",
    ] },
    { title: "Area riservata", body: ["L'area di gestione del sito chiede una password al titolare: il browser la ricorda per la sessione. Non riguarda chi visita il sito."] },
    { title: "Come cambiare le tue scelte", body: [
      "Puoi cambiare idea in qualsiasi momento con il pulsante qui sotto o dal link \"Preferenze cookie\" in fondo a ogni pagina. Puoi anche cancellare i dati salvati dalle impostazioni del browser.",
      "Per sapere come trattiamo i dati personali leggi l'[informativa privacy](/privacy).",
    ] },
  ],
}

const en: LegalCopy = {
  title: "Cookie policy",
  updated: "Last updated: 12 December 2026",
  intro: "This page explains which cookies and similar tools praxisfutura.com uses, following the Italian data protection authority's guidelines of 10 June 2021. We use no profiling cookies or advertising tools.",
  sections: [
    { title: "Technical tools (always on)", body: [
      "They make the site work and need no consent. They are stored in your browser (localStorage), are not sent to third parties and are not used to identify you:",
      [
        "language: remembers the chosen language (Italian or English). It stays until you clear your browser data.",
        "cookie-consent: remembers your choices on this page. We ask again after 6 months.",
      ],
    ] },
    { title: "Spam protection: Google reCAPTCHA", body: [
      "When you fill in the contact or booking form we load Google reCAPTCHA, which may set Google cookies (for example _GRECAPTCHA) to tell people from automated programs. It is not loaded if you only browse the pages.",
      "Provider: Google Ireland Ltd. More in [Google's privacy policy](https://policies.google.com/privacy).",
    ] },
    { title: "Statistics (only with your consent)", body: [
      "If you accept, we use Vercel Web Analytics to count visited pages anonymously. It uses no cookies and builds no profiles: data is aggregated and only shows which pages to improve.",
      "Provider: Vercel Inc. More in [Vercel's privacy documentation](https://vercel.com/docs/analytics/privacy-policy).",
    ] },
    { title: "Restricted area", body: ["The site's management area asks the owner for a password, which the browser remembers for the session. It does not concern visitors."] },
    { title: "How to change your choices", body: [
      "You can change your mind at any time with the button below or the \"Cookie preferences\" link at the bottom of every page. You can also clear stored data from your browser settings.",
      "To learn how we process personal data read the [privacy notice](/privacy).",
    ] },
  ],
}

export default function CookiesPage() {
  const { language } = useLanguage()
  return (
    <LegalPage content={{ it, en }}>
      <button type="button" onClick={openCookiePreferences} className={`${btnPrimary} mt-8`}>
        {language === "it" ? "Cambia le preferenze cookie" : "Change cookie preferences"}
      </button>
    </LegalPage>
  )
}
