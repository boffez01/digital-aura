"use client"

import LegalPage, { type LegalCopy } from "../components/legal-page"
import { ADDRESS, BUSINESS } from "@/lib/site"

const mail = `[${BUSINESS.email}](mailto:${BUSINESS.email})`

const it: LegalCopy = {
  title: "Termini e note legali",
  updated: "Ultimo aggiornamento: 12 dicembre 2026",
  sections: [
    { title: "Chi gestisce il sito", body: [[
      `Denominazione: ${BUSINESS.name}`,
      `Sede: ${ADDRESS}, Italia`,
      `Partita IVA: ${BUSINESS.vat}`,
      `Email: ${mail}`,
      `Telefono: [${BUSINESS.phone}](tel:${BUSINESS.phoneHref})`,
    ]] },
    { title: "A cosa serve il sito", body: ["Il sito presenta i nostri servizi (chatbot, automazioni, siti web e marketing con l'AI) e permette di contattarci o prenotare una consulenza. Sul sito non si acquistano prodotti né servizi: nessun pagamento avviene online."] },
    { title: "Consulenza gratuita", body: ["La consulenza prenotata dal sito è gratuita, dura circa 30 minuti e non comporta alcun impegno. Puoi annullarla in qualsiasi momento con il link ricevuto via email o scrivendoci. Ci riserviamo di proporre un altro orario se quello scelto non è più disponibile."] },
    { title: "Preventivi e prezzi", body: ["I servizi vengono svolti solo dopo l'accettazione di un preventivo scritto, che indica attività, tempi, prezzo finale e condizioni di pagamento. I costi ricorrenti di servizi esterni (per esempio hosting, dominio, modelli AI o piattaforme email) sono indicati separatamente. Le informazioni sul sito non costituiscono un'offerta contrattuale."] },
    { title: "Assistente AI", body: ["L'assistente in chat è un sistema di intelligenza artificiale. Le sue risposte sono indicative e possono contenere errori; prezzi, tempi e impegni valgono solo se confermati per iscritto da noi."] },
    { title: "Contenuti e marchi", body: ["Testi, grafica, codice e logo del sito appartengono a Praxis Futura, salvo dove indicato diversamente. Non è consentito copiarli per scopi commerciali senza autorizzazione. I marchi di terzi citati appartengono ai rispettivi titolari."] },
    { title: "Responsabilità", body: ["Curiamo i contenuti con attenzione, ma non garantiamo che siano sempre completi o aggiornati. I link a siti esterni sono forniti per comodità: non siamo responsabili dei loro contenuti."] },
    { title: "Legge applicabile", body: ["Questi termini sono regolati dalla legge italiana. Per i rapporti con aziende e professionisti è competente il foro di Brescia; per i consumatori resta competente il giudice del luogo di residenza, come previsto dal Codice del consumo."] },
    { title: "Privacy e cookie", body: ["Per il trattamento dei dati personali leggi l'[informativa privacy](/privacy) e la [cookie policy](/cookies)."] },
  ],
}

const en: LegalCopy = {
  title: "Terms and legal notice",
  updated: "Last updated: 12 December 2026",
  sections: [
    { title: "Who runs this website", body: [[
      `Business name: ${BUSINESS.name}`,
      `Registered address: ${ADDRESS}, Italy`,
      `VAT number: IT${BUSINESS.vat}`,
      `Email: ${mail}`,
      `Phone: [${BUSINESS.phone}](tel:${BUSINESS.phoneHref})`,
    ]] },
    { title: "What the site is for", body: ["The site presents our services (chatbots, automations, websites and AI-assisted marketing) and lets you contact us or book a consultation. Nothing is sold on the site: no payment takes place online."] },
    { title: "Free consultation", body: ["The consultation booked on the site is free, lasts about 30 minutes and involves no commitment. You can cancel it at any time with the link received by email or by writing to us. We may suggest another time if the chosen one is no longer available."] },
    { title: "Quotes and prices", body: ["Services are only carried out after you accept a written quote stating the work, timing, final price and payment terms. Recurring costs of external services (for example hosting, domain, AI models or email platforms) are listed separately. Information on the site is not a contractual offer."] },
    { title: "AI assistant", body: ["The chat assistant is an artificial intelligence system. Its answers are indicative and may contain errors; prices, timing and commitments only apply once we confirm them in writing."] },
    { title: "Content and trademarks", body: ["The site's text, graphics, code and logo belong to Praxis Futura unless stated otherwise. They may not be copied for commercial purposes without permission. Third-party trademarks belong to their owners."] },
    { title: "Liability", body: ["We take care over the content but cannot guarantee it is always complete or up to date. Links to external sites are provided for convenience: we are not responsible for their content."] },
    { title: "Governing law", body: ["These terms are governed by Italian law. For businesses and professionals the court of Brescia has jurisdiction; consumers keep the right to their local court under the Italian Consumer Code. The Italian version prevails."] },
    { title: "Privacy and cookies", body: ["For personal data see the [privacy notice](/privacy) and the [cookie policy](/cookies)."] },
  ],
}

export default function TermsPage() {
  return <LegalPage content={{ it, en }} />
}
