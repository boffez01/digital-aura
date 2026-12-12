"use client"

import ServicePage, { type ServiceCopy } from "../../components/service-page"
import ContentComposer from "../../components/visuals/content-composer"

const it: ServiceCopy = {
  exampleTitle: "Dall'idea al post in calendario",
  exampleIntro: "Scegli un argomento: l'AI prepara una bozza per un forno di esempio, tu la rigeneri o la approvi e finisce in calendario.",
  title: "Marketing con l'AI, sotto il tuo controllo",
  lead: "Usiamo l'intelligenza artificiale per preparare più in fretta contenuti, email e messaggi. Ogni cosa viene rivista e approvata da te prima di essere pubblicata o inviata.",
  featuresTitle: "Cosa prepariamo",
  features: [
    { title: "Piano editoriale", text: "Un calendario di argomenti per social e sito, basato su quello che chiedono i tuoi clienti." },
    { title: "Bozze di post e articoli", text: "Testi e idee per le immagini pronti da rivedere, nel tuo stile." },
    { title: "Email automatiche", text: "Benvenuto, follow-up dopo una richiesta e promemoria, inviati solo a chi può riceverli." },
    { title: "Risposte più rapide", text: "Modelli di risposta per recensioni e messaggi, che personalizzi prima di inviare." },
    { title: "Statistiche chiare", text: "Un riepilogo periodico con pochi numeri che contano: visite, contatti, richieste." },
    { title: "Regole rispettate", text: "Consensi per le newsletter, link per disiscriversi e contenuti generati con l'AI dichiarati quando serve." },
  ],
  examplesTitle: "Per chi è pensato",
  examples: [
    { who: "Attività locali", text: "Post regolari su Instagram e sulla scheda Google dell'attività, senza passarci le serate." },
    { who: "Studi professionali", text: "Articoli e newsletter che rispondono alle domande più frequenti dei clienti." },
    { who: "Negozi online", text: "Email dopo l'acquisto e richieste di recensione ai clienti." },
    { who: "Aziende che vendono ad altre aziende", text: "Follow-up ordinati dei contatti raccolti in fiera o dal sito." },
  ],
  stepsTitle: "Come lavoriamo",
  steps: [
    { title: "Obiettivi e pubblico", text: "Capiamo a chi parli, con quali canali e cosa vuoi ottenere." },
    { title: "Piano e strumenti", text: "Scegliamo argomenti, frequenza e strumenti, con i relativi costi." },
    { title: "Produzione con revisione", text: "L'AI prepara le bozze, noi le sistemiamo, tu le approvi." },
    { title: "Misura e correzione", text: "Guardiamo i risultati e cambiamo ciò che non funziona." },
  ],
  faq: [
    { q: "I contenuti li scrive l'AI?", a: "L'AI prepara le bozze; noi le rivediamo e tu le approvi. Nulla viene pubblicato o inviato senza revisione." },
    { q: "Garantite più clienti?", a: "No: nessuno può garantire risultati nel marketing. Garantiamo un lavoro costante, misurato e spiegato con chiarezza." },
    { q: "Posso mandare email a tutti i miei contatti?", a: "Solo a chi ha dato il consenso, oppure ai clienti per prodotti o servizi simili a quelli già acquistati, con la possibilità di disiscriversi. Ti aiutiamo a impostarlo correttamente." },
    { q: "Quanto costa?", a: "Dipende da canali e frequenza. Il preventivo indica il nostro compenso e, a parte, i costi degli strumenti, come la piattaforma per le email." },
  ],
}

const en: ServiceCopy = {
  exampleTitle: "From idea to scheduled post",
  exampleIntro: "Pick a topic: AI drafts a post for a sample bakery, you regenerate or approve it and it lands in the calendar.",
  title: "AI-assisted marketing, under your control",
  lead: "We use artificial intelligence to prepare content, emails and messages faster. Everything is reviewed and approved by you before it is published or sent.",
  featuresTitle: "What we prepare",
  features: [
    { title: "Editorial plan", text: "A calendar of topics for social media and your website, based on what your customers ask." },
    { title: "Draft posts and articles", text: "Copy and image ideas ready to review, in your style." },
    { title: "Automatic emails", text: "Welcome emails, follow-ups after a request and reminders, sent only to people who may receive them." },
    { title: "Faster replies", text: "Reply templates for reviews and messages that you personalize before sending." },
    { title: "Clear statistics", text: "A regular summary with the few numbers that matter: visits, leads, requests." },
    { title: "Rules respected", text: "Newsletter consents, unsubscribe links and AI-generated content disclosed when required." },
  ],
  examplesTitle: "Who it's for",
  examples: [
    { who: "Local businesses", text: "Regular posts on Instagram and your Google business profile, without spending your evenings on it." },
    { who: "Professional firms", text: "Articles and newsletters that answer your clients' most common questions." },
    { who: "Online shops", text: "Post-purchase emails and review requests to customers." },
    { who: "B2B companies", text: "Organized follow-ups of leads collected at trade fairs or on the website." },
  ],
  stepsTitle: "How we work",
  steps: [
    { title: "Goals and audience", text: "We understand who you talk to, on which channels and what you want to achieve." },
    { title: "Plan and tools", text: "We choose topics, frequency and tools, with their costs." },
    { title: "Production with review", text: "AI drafts, we refine, you approve." },
    { title: "Measure and adjust", text: "We look at the results and change what doesn't work." },
  ],
  faq: [
    { q: "Is the content written by AI?", a: "AI prepares the drafts; we review them and you approve them. Nothing is published or sent without review." },
    { q: "Do you guarantee more customers?", a: "No: nobody can guarantee marketing results. We guarantee steady work, measured and explained clearly." },
    { q: "Can I email all my contacts?", a: "Only people who gave consent, or existing customers about products or services similar to what they bought, always with a way to unsubscribe. We help you set this up correctly." },
    { q: "How much does it cost?", a: "It depends on channels and frequency. The quote shows our fee and, separately, the cost of tools such as the email platform." },
  ],
}

export default function MarketingPage() {
  return <ServicePage slug="ai-marketing" content={{ it, en }} visual={<ContentComposer mode="auto" />} example={<ContentComposer mode="interactive" />} />
}
