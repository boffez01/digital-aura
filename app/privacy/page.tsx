"use client"

import LegalPage, { type LegalCopy } from "../components/legal-page"
import { ADDRESS, BUSINESS } from "@/lib/site"

const owner = `${BUSINESS.name}, ${ADDRESS}, P.IVA ${BUSINESS.vat}`
const mail = `[${BUSINESS.email}](mailto:${BUSINESS.email})`

const it: LegalCopy = {
  title: "Informativa privacy",
  updated: "Ultimo aggiornamento: 12 dicembre 2026",
  intro: "Questa informativa spiega, ai sensi degli articoli 13 e 14 del Regolamento (UE) 2016/679 (GDPR), come trattiamo i dati personali di chi visita praxisfutura.com, ci scrive, prenota una consulenza o usa l'assistente in chat.",
  sections: [
    { title: "Chi è il titolare del trattamento", body: [`Il titolare è ${owner}. Per qualsiasi richiesta sulla privacy puoi scrivere a ${mail}. Non abbiamo nominato un responsabile della protezione dei dati (DPO), perché non è obbligatorio per la nostra attività.`] },
    { title: "Quali dati trattiamo e perché", body: [[
      "Dati di navigazione: indirizzo IP, browser, pagine richieste e orari, registrati automaticamente dal servizio di hosting per far funzionare il sito e proteggerlo da abusi. Base giuridica: legittimo interesse alla sicurezza (art. 6.1.f GDPR).",
      "Modulo di contatto: nome, email, messaggio e, se li inserisci, telefono, azienda e servizio di interesse. Li usiamo solo per rispondere alla tua richiesta. Base giuridica: misure precontrattuali richieste da te (art. 6.1.b GDPR).",
      "Prenotazione della consulenza: nome, email, servizio, giorno e orario e, se li inserisci, telefono e note. Li usiamo per gestire l'appuntamento e inviarti conferme o avvisi di annullamento. Base giuridica: art. 6.1.b GDPR.",
      "Assistente in chat: i messaggi che scrivi e i dati che fornisci durante la conversazione (per esempio per prenotare). Servono a risponderti e, se lo chiedi, a fissare un appuntamento. Base giuridica: art. 6.1.b GDPR. Ti chiediamo di non inserire dati sensibili, come informazioni sulla salute.",
      "Protezione anti-spam dei moduli: quando usi un modulo viene caricato Google reCAPTCHA, che analizza alcuni dati tecnici del dispositivo per distinguere le persone dai programmi automatici. Base giuridica: legittimo interesse alla sicurezza (art. 6.1.f GDPR).",
      "Statistiche: solo se le accetti, raccogliamo dati aggregati e anonimi sulle pagine visitate con Vercel Web Analytics, senza cookie. Base giuridica: consenso (art. 6.1.a GDPR), revocabile in qualsiasi momento dal link \"Preferenze cookie\" in fondo a ogni pagina.",
    ]] },
    { title: "Dati obbligatori e facoltativi", body: ["Nei moduli sono obbligatori solo i campi indicati come tali: senza questi dati non possiamo risponderti o fissare l'appuntamento. Gli altri campi sono facoltativi."] },
    { title: "Assistente AI", body: ["L'assistente in chat è un sistema di intelligenza artificiale e si presenta come tale, come previsto dal Regolamento (UE) 2024/1689 (AI Act). Le risposte sono generate automaticamente e possono contenere errori: preventivi e impegni sono validi solo se confermati per iscritto da noi. L'assistente non prende decisioni che producono effetti giuridici su di te."] },
    { title: "A chi comunichiamo i dati", body: [
      "Non vendiamo i dati e non li usiamo per pubblicità. Li trattano per nostro conto, come responsabili del trattamento, solo i fornitori necessari al funzionamento del sito:",
      [
        "Vercel Inc. (hosting del sito e statistiche, se accettate);",
        "Neon Inc. (database in cui salviamo richieste e prenotazioni);",
        "Resend Inc. (invio delle email di conferma e degli avvisi);",
        "Google Ireland Ltd e Google LLC (reCAPTCHA, API Gemini, il modello che genera le risposte dell'assistente in chat, e Google Meet per le consulenze in videochiamata);",
        "il fornitore della nostra casella di posta, per la corrispondenza via email.",
      ],
      "I dati possono essere comunicati ad autorità pubbliche solo quando lo impone la legge.",
    ] },
    { title: "Trasferimenti fuori dall'Unione europea", body: ["Alcuni fornitori hanno sede negli Stati Uniti. In questi casi il trasferimento avviene sulla base della decisione di adeguatezza della Commissione europea per le società aderenti all'EU-U.S. Data Privacy Framework oppure delle clausole contrattuali standard approvate dalla Commissione (art. 45 e 46 GDPR)."] },
    { title: "Per quanto tempo conserviamo i dati", body: [[
      "Richieste dal modulo di contatto: fino a 24 mesi dall'ultimo scambio, salvo che nasca un rapporto di lavoro.",
      "Prenotazioni: fino a 24 mesi dalla data dell'appuntamento.",
      "Conversazioni con l'assistente in chat: cancellate automaticamente entro 24 ore; se durante la chat prenoti un appuntamento, i dati della prenotazione seguono la regola precedente.",
      "Se diventi cliente, i documenti contabili e fiscali sono conservati per 10 anni, come previsto dalla legge (art. 2220 del Codice civile).",
      "Dati di navigazione: per il breve periodo previsto dalle impostazioni del fornitore di hosting.",
    ]] },
    { title: "I tuoi diritti", body: [
      "Puoi chiederci in qualsiasi momento di accedere ai tuoi dati, correggerli, cancellarli, limitarne il trattamento, riceverli in un formato leggibile (portabilità) e opporti al trattamento basato sul legittimo interesse (articoli 15-22 GDPR). Puoi revocare il consenso alle statistiche senza conseguenze.",
      `Per esercitare i diritti scrivi a ${mail}: rispondiamo entro un mese. Puoi anche presentare reclamo al Garante per la protezione dei dati personali ([garanteprivacy.it](https://www.garanteprivacy.it)).`,
    ] },
    { title: "Minori", body: ["Il sito si rivolge ad aziende e professionisti. Non raccogliamo consapevolmente dati di minori di 14 anni; se ritieni che sia successo, scrivici e li cancelleremo."] },
    { title: "Sicurezza", body: ["Il sito usa una connessione cifrata (HTTPS). L'area di gestione di richieste e prenotazioni è protetta da password ed è accessibile solo al titolare."] },
    { title: "Modifiche", body: ["Se cambiamo il modo in cui trattiamo i dati aggiorniamo questa pagina e la data in alto. Per i cookie vedi anche la [cookie policy](/cookies)."] },
  ],
}

const en: LegalCopy = {
  title: "Privacy notice",
  updated: "Last updated: 12 December 2026",
  intro: "Under Articles 13 and 14 of Regulation (EU) 2016/679 (GDPR), this notice explains how we process the personal data of people who visit praxisfutura.com, write to us, book a consultation or use the chat assistant. The Italian version prevails in case of differences.",
  sections: [
    { title: "Data controller", body: [`The controller is ${owner}. For any privacy request write to ${mail}. We have not appointed a data protection officer (DPO), as it is not required for our activity.`] },
    { title: "What data we process and why", body: [[
      "Browsing data: IP address, browser, requested pages and times, logged automatically by the hosting service to run the site and protect it from abuse. Legal basis: legitimate interest in security (Art. 6(1)(f) GDPR).",
      "Contact form: name, email, message and, if you enter them, phone, company and service of interest. We only use them to reply to your request. Legal basis: pre-contractual steps at your request (Art. 6(1)(b) GDPR).",
      "Consultation booking: name, email, service, day and time and, if you enter them, phone and notes. We use them to manage the appointment and send confirmations or cancellation notices. Legal basis: Art. 6(1)(b) GDPR.",
      "Chat assistant: the messages you write and the data you provide in the conversation (for example to book). They are used to answer you and, if you ask, to book an appointment. Legal basis: Art. 6(1)(b) GDPR. Please do not enter sensitive data, such as health information.",
      "Form spam protection: when you use a form, Google reCAPTCHA is loaded and analyses some technical device data to tell people from automated programs. Legal basis: legitimate interest in security (Art. 6(1)(f) GDPR).",
      "Statistics: only if you accept them, we collect aggregated, anonymous data about visited pages with Vercel Web Analytics, without cookies. Legal basis: consent (Art. 6(1)(a) GDPR), which you can withdraw at any time from the \"Cookie preferences\" link at the bottom of every page.",
    ]] },
    { title: "Mandatory and optional data", body: ["Only the fields marked as required are mandatory: without them we cannot reply or book the appointment. The other fields are optional."] },
    { title: "AI assistant", body: ["The chat assistant is an artificial intelligence system and introduces itself as such, as required by Regulation (EU) 2024/1689 (AI Act). Answers are generated automatically and may contain errors: quotes and commitments are only valid once we confirm them in writing. The assistant takes no decisions with legal effects on you."] },
    { title: "Who we share data with", body: [
      "We do not sell data or use it for advertising. Only the providers needed to run the site process it on our behalf, as processors:",
      [
        "Vercel Inc. (website hosting and statistics, if accepted);",
        "Neon Inc. (database storing requests and bookings);",
        "Resend Inc. (confirmation and notice emails);",
        "Google Ireland Ltd and Google LLC (reCAPTCHA, the Gemini API, the model that generates the chat assistant's answers, and Google Meet for video consultations);",
        "our email provider, for email correspondence.",
      ],
      "Data may be disclosed to public authorities only when required by law.",
    ] },
    { title: "Transfers outside the European Union", body: ["Some providers are based in the United States. In those cases transfers rely on the European Commission's adequacy decision for companies certified under the EU-U.S. Data Privacy Framework or on the Commission's standard contractual clauses (Articles 45 and 46 GDPR)."] },
    { title: "How long we keep data", body: [[
      "Contact form requests: up to 24 months after the last exchange, unless a working relationship starts.",
      "Bookings: up to 24 months after the appointment date.",
      "Chat assistant conversations: deleted automatically within 24 hours; if you book through the chat, the booking follows the rule above.",
      "If you become a client, accounting and tax records are kept for 10 years, as required by Italian law (Art. 2220 Civil Code).",
      "Browsing data: for the short period set by the hosting provider.",
    ]] },
    { title: "Your rights", body: [
      "You can ask us at any time to access, correct or delete your data, restrict processing, receive it in a readable format (portability) and object to processing based on legitimate interest (Articles 15-22 GDPR). You can withdraw consent to statistics without consequences.",
      `To exercise your rights write to ${mail}: we reply within one month. You can also lodge a complaint with the Italian data protection authority ([garanteprivacy.it](https://www.garanteprivacy.it)).`,
    ] },
    { title: "Children", body: ["The site is aimed at businesses and professionals. We do not knowingly collect data from children under 14; if you believe this happened, write to us and we will delete it."] },
    { title: "Security", body: ["The site uses an encrypted connection (HTTPS). The area where requests and bookings are managed is password-protected and only the controller can access it."] },
    { title: "Changes", body: ["If we change how we process data we update this page and the date above. For cookies see also the [cookie policy](/cookies)."] },
  ],
}

export default function PrivacyPage() {
  return <LegalPage content={{ it, en }} />
}
