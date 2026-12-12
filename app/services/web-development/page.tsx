"use client"

import ServicePage, { type ServiceCopy } from "../../components/service-page"
import { ResponsiveExample, ResponsiveHero } from "../../components/visuals/responsive-site"

const it: ServiceCopy = {
  exampleTitle: "Lo stesso sito, su ogni schermo",
  exampleIntro: "Un sito di esempio per un forno: cambia la larghezza e guarda come si riorganizza da computer a telefono. È un solo sito che si adatta, non due versioni diverse.",
  title: "Siti web chiari, veloci e fatti per farti contattare",
  lead: "Progettiamo e sviluppiamo siti per aziende e professionisti: testi comprensibili, pagine veloci anche da telefono e modi semplici per chiederti un preventivo o prenotare.",
  featuresTitle: "Cosa trovi in ogni sito",
  features: [
    { title: "Pensato per il telefono", text: "Molte visite arrivano da smartphone: progettiamo partendo da lì, poi adattiamo al computer." },
    { title: "Veloce da caricare", text: "Immagini ottimizzate e codice leggero, verificati con gli strumenti di Google prima della consegna." },
    { title: "Trovabile su Google", text: "Titoli, descrizioni, dati strutturati e mappa del sito impostati correttamente dall'inizio." },
    { title: "Richieste che arrivano a destinazione", text: "Moduli e prenotazioni collegati alla tua email, al gestionale o a un pannello semplice, come quello di questo sito." },
    { title: "Accessibile", text: "Contrasti leggibili, navigazione da tastiera ed etichette corrette, per farlo usare a più persone possibile." },
    { title: "In regola", text: "Informativa privacy, gestione dei cookie e dati aziendali obbligatori impostati secondo le regole italiane ed europee." },
  ],
  examplesTitle: "Che tipo di sito ti serve",
  examples: [
    { who: "Sito aziendale", text: "Le pagine essenziali per presentare l'attività, i servizi e farti contattare." },
    { who: "Sito con prenotazioni", text: "Calendario online, conferme via email e un pannello per gestire gli appuntamenti." },
    { who: "Negozio online", text: "Catalogo, pagamenti sicuri, gestione ordini e le informazioni obbligatorie per la vendita online." },
    { who: "Applicazione web", text: "Strumenti su misura per la tua attività, come gestionali interni o aree riservate ai clienti." },
  ],
  stepsTitle: "Dalla bozza al sito online",
  steps: [
    { title: "Contenuti e struttura", text: "Decidiamo insieme pagine, testi e cosa deve fare chi visita il sito." },
    { title: "Bozza grafica", text: "Ti mostriamo l'aspetto delle pagine principali e lo sistemiamo con te." },
    { title: "Sviluppo", text: "Costruiamo il sito, lo colleghiamo ai tuoi strumenti e lo proviamo su più dispositivi." },
    { title: "Messa online", text: "Pubblichiamo, colleghiamo dominio e Google e ti spieghiamo come aggiornarlo." },
  ],
  faq: [
    { q: "Quanto costa un sito?", a: "Dipende da pagine e funzioni. Dopo la consulenza ricevi un preventivo scritto; dominio, hosting ed eventuali servizi esterni sono indicati a parte." },
    { q: "Chi scrive i testi?", a: "Possiamo partire dai tuoi materiali e sistemarli, oppure scriverli dopo un'intervista con te." },
    { q: "Dominio e account a chi sono intestati?", a: "Consigliamo che dominio e account principali siano intestati a te. Le condizioni su codice e accessi sono scritte nel preventivo." },
    { q: "Fate anche manutenzione?", a: "Sì, su richiesta: aggiornamenti, piccole modifiche e controlli periodici, alle condizioni del preventivo." },
  ],
}

const en: ServiceCopy = {
  exampleTitle: "The same site, on every screen",
  exampleIntro: "A sample website for a bakery: change the width and watch it rearrange from desktop to phone. It's one site that adapts, not two separate versions.",
  title: "Clear, fast websites built to get you contacted",
  lead: "We design and build websites for businesses and professionals: understandable copy, pages that load fast on phones too and simple ways to request a quote or book.",
  featuresTitle: "What every website includes",
  features: [
    { title: "Designed for phones", text: "Many visits come from smartphones: we design for them first, then adapt to desktop." },
    { title: "Fast to load", text: "Optimized images and lightweight code, checked with Google's tools before delivery." },
    { title: "Findable on Google", text: "Titles, descriptions, structured data and sitemap set up correctly from day one." },
    { title: "Requests that reach you", text: "Forms and bookings linked to your email, management software or a simple dashboard, like the one behind this site." },
    { title: "Accessible", text: "Readable contrast, keyboard navigation and correct labels, so as many people as possible can use it." },
    { title: "Compliant", text: "Privacy notice, cookie management and mandatory business details set up according to Italian and EU rules." },
  ],
  examplesTitle: "What kind of website you need",
  examples: [
    { who: "Business website", text: "The essential pages to present your business and services and get contacted." },
    { who: "Website with bookings", text: "Online calendar, email confirmations and a dashboard to manage appointments." },
    { who: "Online shop", text: "Catalogue, secure payments, order management and the information required for selling online." },
    { who: "Web application", text: "Tools built for your business, such as internal management software or customer areas." },
  ],
  stepsTitle: "From draft to live website",
  steps: [
    { title: "Content and structure", text: "We decide together the pages, copy and what visitors should do." },
    { title: "Design draft", text: "We show you the main pages and refine them with you." },
    { title: "Development", text: "We build the site, connect it to your tools and test it on several devices." },
    { title: "Launch", text: "We publish it, connect domain and Google and show you how to update it." },
  ],
  faq: [
    { q: "How much does a website cost?", a: "It depends on pages and features. After the consultation you get a written quote; domain, hosting and any external services are listed separately." },
    { q: "Who writes the copy?", a: "We can start from your materials and polish them, or write it after an interview with you." },
    { q: "Who owns the domain and accounts?", a: "We recommend that the domain and main accounts are in your name. Terms on code and access are written in the quote." },
    { q: "Do you offer maintenance?", a: "Yes, on request: updates, small changes and regular checks, under the terms of the quote." },
  ],
}

export default function WebDevelopmentPage() {
  return <ServicePage slug="web-development" content={{ it, en }} visual={<ResponsiveHero />} example={<ResponsiveExample />} />
}
