"use client"

import ServicePage, { type ServiceCopy } from "../../components/service-page"
import ChatSimulator from "../../components/visuals/chat-simulator"

const it: ServiceCopy = {
  exampleTitle: "Prova come risponde",
  exampleIntro: "Simulazione dell'assistente di uno studio: tocca una domanda e guarda la risposta. Prova anche a chiedere uno sconto. L'assistente vero di questo sito è nel pulsante in basso a destra.",
  title: "Un assistente AI che risponde ai clienti quando tu non puoi",
  lead: "Sul sito, su WhatsApp o al telefono: risponde alle domande frequenti con le tue informazioni, raccoglie le richieste e fissa appuntamenti nel tuo calendario. Quando non sa rispondere, passa la conversazione a te.",
  featuresTitle: "Cosa fa l'assistente",
  features: [
    { title: "Risponde con le tue informazioni", text: "Lo prepariamo con orari, servizi, prezzi e domande frequenti della tua attività, così risponde come faresti tu." },
    { title: "Fissa appuntamenti", text: "Propone gli orari liberi e salva la prenotazione nel tuo calendario o gestionale." },
    { title: "Raccoglie richieste complete", text: "Chiede nome, contatto e motivo della richiesta e ti manda un riepilogo per email o WhatsApp." },
    { title: "Passa la parola a una persona", text: "Se la domanda è delicata o fuori dalle sue informazioni, lo dice chiaramente e ti inoltra la conversazione." },
    { title: "Sito, WhatsApp e telefono", text: "Lo stesso assistente può lavorare in chat sul sito, su WhatsApp Business o come risponditore telefonico." },
    { title: "Trasparente con i clienti", text: "Si presenta sempre come assistente AI, come prevede l'AI Act europeo, e raccoglie solo i dati che servono." },
  ],
  examplesTitle: "Dove è più utile",
  examples: [
    { who: "Artigiani e imprese edili", text: "Raccoglie le richieste di preventivo con indirizzo e descrizione del lavoro, anche mentre sei in cantiere." },
    { who: "Studi professionali", text: "Risponde su orari, documenti da portare e costi, e fissa il primo appuntamento." },
    { who: "Ristoranti e strutture ricettive", text: "Gestisce domande su menu, orari e servizi e raccoglie le richieste di prenotazione." },
    { who: "Negozi online", text: "Risponde su spedizioni, resi e taglie e passa a te i casi particolari." },
  ],
  stepsTitle: "Come lo costruiamo",
  steps: [
    { title: "Raccogliamo le informazioni", text: "Domande frequenti, servizi, orari e i casi in cui vuoi essere avvisato." },
    { title: "Configuriamo e proviamo", text: "Prepariamo l'assistente con il tuo tono e lo testiamo insieme su domande reali." },
    { title: "Colleghiamo i canali", text: "Sito, WhatsApp, calendario o gestionale, a seconda di cosa ti serve." },
    { title: "Lo miglioriamo con l'uso", text: "Nelle prime settimane controlliamo insieme le risposte e correggiamo quelle da migliorare." },
  ],
  faq: [
    { q: "Sembrerà un robot?", a: "Si presenta come assistente AI, ma risponde in modo naturale e con il tono che scegli tu, più formale o più amichevole." },
    { q: "Cosa succede se non sa rispondere?", a: "Lo dice, chiede i contatti del cliente e ti inoltra la richiesta, invece di inventare una risposta." },
    { q: "Posso collegarlo al mio calendario?", a: "Sì, per esempio con Google Calendar o Outlook. Se usi un gestionale, in consulenza verifichiamo se offre un collegamento." },
    { q: "Ci sono costi oltre allo sviluppo?", a: "Sì: i servizi usati (modello AI, WhatsApp Business, hosting) hanno costi che dipendono dal numero di conversazioni. Li trovi indicati nel preventivo, separati dal nostro compenso." },
  ],
}

const en: ServiceCopy = {
  exampleTitle: "See how it answers",
  exampleIntro: "A simulation of a firm's assistant: tap a question and watch the answer. Try asking for a discount too. This site's real assistant is behind the button at the bottom right.",
  title: "An AI assistant that answers customers when you can't",
  lead: "On your website, WhatsApp or phone: it answers common questions with your information, collects requests and books appointments in your calendar. When it doesn't know the answer, it hands the conversation to you.",
  featuresTitle: "What the assistant does",
  features: [
    { title: "Answers with your information", text: "We set it up with your hours, services, prices and common questions, so it answers the way you would." },
    { title: "Books appointments", text: "It offers free slots and saves the booking in your calendar or management software." },
    { title: "Collects complete requests", text: "It asks for name, contact and reason and sends you a summary by email or WhatsApp." },
    { title: "Hands over to a person", text: "If a question is sensitive or outside its information, it says so clearly and forwards the conversation to you." },
    { title: "Website, WhatsApp and phone", text: "The same assistant can work as website chat, on WhatsApp Business or as a phone answering service." },
    { title: "Transparent with customers", text: "It always introduces itself as an AI assistant, as the EU AI Act requires, and only collects the data needed." },
  ],
  examplesTitle: "Where it helps most",
  examples: [
    { who: "Tradespeople and builders", text: "It collects quote requests with address and job description, even while you are on site." },
    { who: "Professional firms", text: "It answers about hours, documents to bring and fees, and books the first appointment." },
    { who: "Restaurants and accommodation", text: "It handles questions about menu, hours and services and collects booking requests." },
    { who: "Online shops", text: "It answers about shipping, returns and sizes and passes special cases to you." },
  ],
  stepsTitle: "How we build it",
  steps: [
    { title: "We gather the information", text: "Common questions, services, hours and the cases where you want to be notified." },
    { title: "We set it up and test it", text: "We configure the assistant in your tone and test it together on real questions." },
    { title: "We connect the channels", text: "Website, WhatsApp, calendar or management software, depending on what you need." },
    { title: "We improve it with use", text: "In the first weeks we review the answers together and fix the ones that need it." },
  ],
  faq: [
    { q: "Will it sound like a robot?", a: "It introduces itself as an AI assistant, but answers naturally and in the tone you choose, more formal or more friendly." },
    { q: "What if it doesn't know the answer?", a: "It says so, asks for the customer's details and forwards the request to you, instead of making something up." },
    { q: "Can it connect to my calendar?", a: "Yes, for example Google Calendar or Outlook. If you use management software, we check in the consultation whether it can be connected." },
    { q: "Are there costs beyond development?", a: "Yes: the services used (AI model, WhatsApp Business, hosting) have costs that depend on the number of conversations. They are listed in the quote, separate from our fee." },
  ],
}

export default function ChatbotPage() {
  return <ServicePage slug="chatbot" content={{ it, en }} visual={<ChatSimulator mode="auto" />} example={<ChatSimulator mode="interactive" />} tryChat />
}
