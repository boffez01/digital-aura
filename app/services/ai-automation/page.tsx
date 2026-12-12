"use client"

import ServicePage, { type ServiceCopy } from "../../components/service-page"
import WorkflowRun from "../../components/visuals/workflow-run"
import DocExtract from "../../components/visuals/doc-extract"

const it: ServiceCopy = {
  exampleTitle: "Un preventivo, zero copia-incolla",
  exampleIntro: "Arriva un preventivo in PDF: l'automazione legge i dati e li scrive nel foglio di calcolo mentre tu fai altro. Dati di esempio.",
  title: "Automazioni che tolgono il copia-incolla dalla tua giornata",
  lead: "Colleghiamo email, fogli di calcolo, gestionali e CRM perché i dati passino da un programma all'altro da soli. Tu controlli i risultati, invece di ricopiarli.",
  featuresTitle: "Cosa automatizziamo",
  features: [
    { title: "Programmi collegati tra loro", text: "Un contatto dal sito finisce nel CRM, un ordine nel gestionale, una fattura nel foglio dei conti." },
    { title: "Documenti letti dall'AI", text: "Da preventivi, fatture e moduli in PDF estraiamo i dati in automatico, con un controllo umano dove serve." },
    { title: "Comunicazioni al momento giusto", text: "Conferme, promemoria e solleciti partono da soli, con i tuoi testi." },
    { title: "Report senza fatica", text: "I numeri che ti servono arrivano in un riepilogo periodico o in una dashboard semplice." },
    { title: "Avvisi se qualcosa si blocca", text: "Se un passaggio non va a buon fine ricevi un avviso, invece di scoprirlo settimane dopo." },
    { title: "Dati trattati con attenzione", text: "Usiamo solo i dati necessari, accessi protetti e fornitori con le garanzie richieste dal GDPR." },
  ],
  examplesTitle: "Esempi per settore",
  examples: [
    { who: "Edilizia e impianti", text: "Richieste di preventivo raccolte in un unico posto, con promemoria per sopralluoghi e scadenze." },
    { who: "Agenzie immobiliari", text: "Risposta rapida ai contatti dai portali e raccolta delle informazioni prima della visita." },
    { who: "Studi professionali", text: "Raccolta dei documenti dai clienti, scadenze e promemoria automatici." },
    { who: "Ristorazione e ospitalità", text: "Prenotazioni, conferme e messaggi dopo il soggiorno gestiti senza lavoro manuale." },
    { who: "Centri estetici e benessere", text: "Promemoria degli appuntamenti e gestione delle disdette." },
    { who: "E-commerce", text: "Ordini e resi allineati tra negozio, magazzino e contabilità." },
  ],
  stepsTitle: "Come lavoriamo",
  steps: [
    { title: "Mappiamo il processo", text: "Guardiamo insieme come si svolge oggi un'attività, passo per passo." },
    { title: "Scegliamo cosa automatizzare", text: "Partiamo da ciò che fa risparmiare più tempo con meno rischi." },
    { title: "Costruiamo e proviamo", text: "Facciamo girare l'automazione su casi reali prima di attivarla." },
    { title: "Attiviamo e seguiamo", text: "La mettiamo in funzione e controlliamo che lavori come previsto." },
  ],
  faq: [
    { q: "Devo cambiare il mio software attuale?", a: "Di solito no: usiamo i collegamenti (API) dei programmi che hai già. Se un programma non li offre, valutiamo alternative e te lo diciamo prima del preventivo." },
    { q: "E se qualcosa si rompe?", a: "Le automazioni inviano un avviso quando un passaggio non riesce. Tempi e modalità dell'assistenza sono scritti nel preventivo." },
    { q: "È sicuro per i dati dei miei clienti?", a: "Trattiamo solo i dati necessari, con accessi protetti e fornitori che offrono garanzie GDPR. Quando serve, regoliamo il nostro ruolo con una nomina a responsabile del trattamento." },
    { q: "Quanto costa un'automazione?", a: "Dipende da quanti passaggi e programmi coinvolge. Dopo la consulenza ricevi un preventivo scritto, con gli eventuali costi ricorrenti dei servizi indicati a parte." },
  ],
}

const en: ServiceCopy = {
  exampleTitle: "A quote, zero copy and paste",
  exampleIntro: "A PDF quote arrives: the automation reads the data and writes it into the spreadsheet while you do something else. Sample data.",
  title: "Automations that take copy and paste out of your day",
  lead: "We connect email, spreadsheets, management software and CRMs so data flows from one tool to the next on its own. You check the results instead of retyping them.",
  featuresTitle: "What we automate",
  features: [
    { title: "Connected tools", text: "A website lead lands in your CRM, an order in your management software, an invoice in your accounts sheet." },
    { title: "Documents read by AI", text: "We extract data from quotes, invoices and PDF forms automatically, with a human check where needed." },
    { title: "Messages at the right time", text: "Confirmations, reminders and follow-ups go out on their own, with your wording." },
    { title: "Effortless reports", text: "The numbers you need arrive in a regular summary or a simple dashboard." },
    { title: "Alerts when something stops", text: "If a step fails you get an alert, instead of finding out weeks later." },
    { title: "Data handled with care", text: "We only use the data needed, with protected access and providers offering GDPR safeguards." },
  ],
  examplesTitle: "Examples by sector",
  examples: [
    { who: "Construction and installers", text: "Quote requests collected in one place, with reminders for site visits and deadlines." },
    { who: "Real estate agencies", text: "Quick replies to portal leads and information collected before the viewing." },
    { who: "Professional firms", text: "Document collection from clients, deadlines and automatic reminders." },
    { who: "Hospitality", text: "Bookings, confirmations and post-stay messages handled without manual work." },
    { who: "Beauty and wellness", text: "Appointment reminders and cancellation handling." },
    { who: "E-commerce", text: "Orders and returns kept in sync between shop, warehouse and accounting." },
  ],
  stepsTitle: "How we work",
  steps: [
    { title: "We map the process", text: "We look together at how a task is done today, step by step." },
    { title: "We pick what to automate", text: "We start with what saves the most time with the least risk." },
    { title: "We build and test", text: "We run the automation on real cases before switching it on." },
    { title: "We launch and follow up", text: "We put it live and check that it works as planned." },
  ],
  faq: [
    { q: "Do I need to change my current software?", a: "Usually not: we use the connections (APIs) of the tools you already have. If a tool doesn't offer them, we look at alternatives and tell you before the quote." },
    { q: "What if something breaks?", a: "Automations send an alert when a step fails. Support terms and response times are written in the quote." },
    { q: "Is it safe for my customers' data?", a: "We only process the data needed, with protected access and providers offering GDPR safeguards. Where needed, our role is set out in a data processing agreement." },
    { q: "How much does an automation cost?", a: "It depends on how many steps and tools are involved. After the consultation you get a written quote, with any recurring service costs listed separately." },
  ],
}

export default function AutomationPage() {
  return <ServicePage slug="ai-automation" content={{ it, en }} visual={<WorkflowRun />} example={<DocExtract />} />
}
