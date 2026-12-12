"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Check, Mail, MapPin, Phone } from "lucide-react"
import Navbar from "./components/navbar"
import Footer from "./components/footer"
import Faq from "./components/faq"
import ContactForm from "./components/contact-form"
import ROICalculatorSection from "./components/roi-calculator"
import { btnLight, btnOnDark, btnPrimary, container, focusRing } from "./components/ui-kit"
import { useLanguage } from "./contexts/language-context"
import { ADDRESS, BUSINESS } from "@/lib/site"

const copy = {
  it: {
    title: "Meno lavoro manuale. Nessun cliente lasciato senza risposta.",
    lead: "Costruiamo chatbot, automazioni e siti web per piccole e medie imprese. Un unico referente, dalla prima chiamata alla messa online.",
    book: "Prenota una consulenza gratuita",
    seeServices: "Guarda i servizi",
    facts: ["Consulenza gratuita di 30 minuti", "Preventivo scritto prima di iniziare", "Sede a Brescia"],
    shot: "Il gestionale prenotazioni di questo sito, sviluppato da noi (dati di esempio).",
    servicesTitle: "Cosa possiamo fare per la tua azienda",
    discover: "Scopri di più",
    services: [
      { href: "/services/chatbot", title: "Chatbot e assistenti AI", text: "Rispondono alle domande dei clienti sul sito e su WhatsApp, raccolgono le richieste e fissano appuntamenti nel tuo calendario.",
        points: ["Risposte basate sulle tue informazioni", "Passaggio a una persona quando serve", "Appuntamenti direttamente in agenda"] },
      { href: "/services/ai-automation", title: "Automazione dei processi", text: "Colleghiamo i programmi che usi già (email, fogli di calcolo, gestionali, CRM) perché i dati passino da uno all'altro senza copia-incolla.",
        points: ["Documenti e preventivi compilati in automatico", "Promemoria e avvisi ai clienti", "Report pronti senza lavoro manuale"] },
      { href: "/services/web-development", title: "Siti web", text: "Siti veloci, chiari e facili da aggiornare, pensati per farti contattare: prenotazioni online, moduli e pagine ottimizzate per Google.",
        points: ["Perfetti anche da telefono", "Prenotazioni e moduli collegati al gestionale", "Privacy e cookie a norma"] },
      { href: "/services/ai-marketing", title: "Marketing con l'AI", text: "Contenuti, email e messaggi automatici per restare in contatto con i clienti, sempre con la tua approvazione prima di pubblicare.",
        points: ["Piano editoriale e bozze dei post", "Email di follow-up automatiche", "Statistiche semplici da leggere"] },
    ],
    methodTitle: "Come lavoriamo",
    steps: [
      { title: "Consulenza gratuita", text: "In 30 minuti ci racconti come lavori oggi e dove perdi più tempo." },
      { title: "Proposta scritta", text: "Ricevi cosa faremo, in quanto tempo e a che prezzo. Nessun costo nascosto." },
      { title: "Sviluppo e prova", text: "Costruiamo la soluzione e te la facciamo provare prima di andare online." },
      { title: "Messa online e assistenza", text: "La attiviamo, ti mostriamo come usarla e restiamo disponibili per modifiche." },
    ],
    examplesTitle: "Esempi di cosa si può automatizzare",
    examplesNote: "Sono situazioni tipiche, non casi di clienti: servono a capire che tipo di problemi risolviamo.",
    before: "Oggi", after: "Con la soluzione",
    examples: [
      { who: "Impresa edile o artigiano", before: "Sei in cantiere e non puoi rispondere al telefono: chi chiama prova con un altro.", after: "Un assistente risponde, raccoglie nome, richiesta e urgenza e ti manda un riepilogo." },
      { who: "Studio professionale", before: "Ogni giorno arrivano per email le stesse domande su orari, documenti e costi.", after: "Un chatbot sul sito risponde alle domande frequenti e fissa gli appuntamenti in agenda." },
      { who: "Negozio online", before: "I clienti chiedono di spedizioni e taglie la sera, quando nessuno risponde.", after: "Un assistente risponde con le informazioni del tuo negozio e passa a te i casi particolari." },
      { who: "Ufficio amministrativo", before: "I dati dei preventivi vengono ricopiati a mano da un file all'altro.", after: "Un'automazione legge il preventivo e aggiorna foglio di calcolo e gestionale da sola." },
    ],
    aboutTitle: "Chi c'è dietro Praxis Futura",
    about: "Praxis Futura è una realtà giovane con sede a Brescia. Non ci sono passaggi tra commerciali e tecnici: chi ascolta il tuo problema è chi costruisce la soluzione e chi ti risponde dopo la consegna.",
    commitments: [
      { title: "Parliamo semplice", text: "Ti spieghiamo cosa facciamo e perché, senza gergo tecnico." },
      { title: "Prezzo chiaro prima di iniziare", text: "Preventivo scritto con tempi e costi. Non iniziamo senza la tua conferma." },
      { title: "Privacy pensata dall'inizio", text: "Raccogliamo solo i dati che servono e configuriamo privacy e cookie secondo le regole europee." },
    ],
    faqTitle: "Domande frequenti",
    faq: [
      { q: "Quanto costa?", a: "Dipende da cosa serve automatizzare. Dopo la consulenza gratuita ricevi un preventivo scritto con prezzo e tempi; non iniziamo nulla senza la tua conferma." },
      { q: "Quanto tempo serve?", a: "Dipende dal progetto. I tempi sono scritti nel preventivo, prima di iniziare, e durante lo sviluppo ti facciamo vedere i progressi." },
      { q: "Devo cambiare i programmi che uso?", a: "Di solito no: colleghiamo gli strumenti che hai già. Se qualcosa non si può collegare, te lo diciamo prima del preventivo." },
      { q: "E i dati dei miei clienti?", a: "Scegliamo fornitori che offrono le garanzie richieste dal GDPR, raccogliamo solo i dati necessari e prepariamo con te informativa privacy e consensi." },
      { q: "Cosa succede dopo la consegna?", a: "Ti mostriamo come usare la soluzione e restiamo disponibili per assistenza e modifiche, alle condizioni scritte nel preventivo." },
    ],
    contactTitle: "Raccontaci cosa ti serve",
    contactLead: "Scrivici due righe sul problema da risolvere. Se preferisci parlarne a voce, prenota direttamente la consulenza gratuita.",
    orBook: "Prenota la consulenza",
  },
  en: {
    title: "Less manual work. No customer left without an answer.",
    lead: "We build chatbots, automations and websites for small and medium businesses. One point of contact, from the first call to going live.",
    book: "Book a free consultation",
    seeServices: "See the services",
    facts: ["Free 30-minute consultation", "Written quote before we start", "Based in Brescia, Italy"],
    shot: "The booking manager behind this website, built by us (sample data).",
    servicesTitle: "What we can do for your business",
    discover: "Learn more",
    services: [
      { href: "/services/chatbot", title: "Chatbots and AI assistants", text: "They answer customer questions on your website and WhatsApp, collect requests and book appointments in your calendar.",
        points: ["Answers based on your own information", "Hand-over to a person when needed", "Appointments straight into your calendar"] },
      { href: "/services/ai-automation", title: "Process automation", text: "We connect the tools you already use (email, spreadsheets, management software, CRM) so data flows between them without copy and paste.",
        points: ["Documents and quotes filled in automatically", "Reminders and notices to customers", "Reports ready without manual work"] },
      { href: "/services/web-development", title: "Websites", text: "Fast, clear websites that are easy to update and built to get you contacted: online booking, forms and pages optimized for Google.",
        points: ["Great on phones too", "Bookings and forms linked to your systems", "Privacy and cookies done right"] },
      { href: "/services/ai-marketing", title: "AI-assisted marketing", text: "Content, emails and automatic messages to stay in touch with customers, always approved by you before anything is published.",
        points: ["Editorial plan and draft posts", "Automatic follow-up emails", "Statistics that are easy to read"] },
    ],
    methodTitle: "How we work",
    steps: [
      { title: "Free consultation", text: "In 30 minutes you tell us how you work today and where you lose the most time." },
      { title: "Written proposal", text: "You get what we will do, how long it takes and what it costs. No hidden costs." },
      { title: "Build and test", text: "We build the solution and let you try it before it goes live." },
      { title: "Launch and support", text: "We switch it on, show you how to use it and stay available for changes." },
    ],
    examplesTitle: "Examples of what can be automated",
    examplesNote: "These are typical situations, not client cases: they show the kind of problems we solve.",
    before: "Today", after: "With the solution",
    examples: [
      { who: "Builder or tradesperson", before: "You are on site and can't answer the phone, so callers try someone else.", after: "An assistant answers, collects name, request and urgency, and sends you a summary." },
      { who: "Professional firm", before: "Every day the same questions about hours, documents and fees arrive by email.", after: "A website chatbot answers common questions and books appointments in your calendar." },
      { who: "Online shop", before: "Customers ask about shipping and sizes in the evening, when nobody answers.", after: "An assistant answers using your shop's information and passes special cases to you." },
      { who: "Back office", before: "Quote data is copied by hand from one file to another.", after: "An automation reads the quote and updates the spreadsheet and management system on its own." },
    ],
    aboutTitle: "Who is behind Praxis Futura",
    about: "Praxis Futura is a young business based in Brescia, Italy. There is no hand-off between sales and engineers: whoever listens to your problem builds the solution and answers you after delivery.",
    commitments: [
      { title: "Plain language", text: "We explain what we do and why, without technical jargon." },
      { title: "Clear price before we start", text: "Written quote with timing and costs. Nothing starts without your approval." },
      { title: "Privacy from day one", text: "We only collect the data needed and set up privacy and cookies according to EU rules." },
    ],
    faqTitle: "Frequently asked questions",
    faq: [
      { q: "How much does it cost?", a: "It depends on what needs automating. After the free consultation you get a written quote with price and timing; nothing starts without your approval." },
      { q: "How long does it take?", a: "It depends on the project. Timing is written in the quote before we start, and we show you progress along the way." },
      { q: "Do I need to change my software?", a: "Usually not: we connect the tools you already have. If something can't be connected, we tell you before the quote." },
      { q: "What about my customers' data?", a: "We pick providers that offer the safeguards required by the GDPR, collect only the data needed and prepare privacy notices and consents with you." },
      { q: "What happens after delivery?", a: "We show you how to use the solution and stay available for support and changes, under the terms written in the quote." },
    ],
    contactTitle: "Tell us what you need",
    contactLead: "Write a few lines about the problem to solve. If you'd rather talk, book the free consultation directly.",
    orBook: "Book the consultation",
  },
}

export default function HomeClient() {
  const { language } = useLanguage()
  const t = copy[language]
  const h2 = "text-balance font-display text-3xl font-bold tracking-tight md:text-[2.5rem] md:leading-[1.15]"

  return (
    <>
      <Navbar />
      <main id="main">
        <section className="relative overflow-hidden bg-ink text-white">
          <div className={`${container} grid gap-12 pb-16 pt-14 md:pt-20 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-14 lg:pb-24`}>
            <div>
              <h1 className="text-balance font-display text-[2.4rem] font-bold leading-[1.08] tracking-tight [font-stretch:108%] md:text-6xl">{t.title}</h1>
              <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-haze md:text-xl">{t.lead}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/appointments" className={btnLight}>
                  {t.book} <ArrowRight className="size-4" aria-hidden />
                </Link>
                <Link href="#servizi" className={btnOnDark}>{t.seeServices}</Link>
              </div>
              <ul className="mt-9 flex flex-col gap-2.5 text-[15px] text-haze sm:flex-row sm:flex-wrap sm:gap-x-6">
                {t.facts.map((fact) => (
                  <li key={fact} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-signal-soft" aria-hidden />{fact}</li>
                ))}
              </ul>
            </div>
            <figure className="lg:-mr-24 xl:-mr-40">
              <div className="overflow-hidden rounded-xl border border-white/15 bg-white shadow-2xl shadow-black/40">
                <div className="flex items-center gap-1.5 border-b border-line bg-mist px-4 py-2.5" aria-hidden>
                  <span className="size-2.5 rounded-full bg-[#cbd5e1]" /><span className="size-2.5 rounded-full bg-[#cbd5e1]" /><span className="size-2.5 rounded-full bg-[#cbd5e1]" />
                </div>
                <Image src="/images/gestionale-agenda.webp" alt={t.shot} width={1440} height={900} priority sizes="(min-width: 1024px) 60vw, 100vw" className="h-auto w-full" />
              </div>
              <figcaption className="mt-3 text-sm text-haze">{t.shot}</figcaption>
            </figure>
          </div>
        </section>

        <section id="servizi" aria-labelledby="servizi-title" className="py-20 md:py-28">
          <div className={container}>
            <h2 id="servizi-title" className={`${h2} max-w-2xl`}>{t.servicesTitle}</h2>
            <div className="mt-12 grid gap-x-12 gap-y-14 md:grid-cols-2">
              {t.services.map((service) => (
                <article key={service.href} className="border-t-2 border-brand pt-6">
                  <h3 className="font-display text-2xl font-semibold">{service.title}</h3>
                  <p className="mt-3 text-[17px] leading-relaxed text-[#334155]">{service.text}</p>
                  <ul className="mt-5 space-y-2">
                    {service.points.map((point) => (
                      <li key={point} className="flex gap-2.5"><Check className="mt-1 size-4 shrink-0 text-brand" aria-hidden />{point}</li>
                    ))}
                  </ul>
                  <Link href={service.href} className={`mt-6 inline-flex items-center gap-1.5 rounded font-semibold text-brand hover:text-brand-deep ${focusRing}`}>
                    {t.discover}<span className="sr-only">: {service.title}</span> <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="metodo" aria-labelledby="metodo-title" className="bg-mist py-20 md:py-24">
          <div className={container}>
            <h2 id="metodo-title" className={h2}>{t.methodTitle}</h2>
            <ol className="mt-12 grid gap-8 md:grid-cols-4 md:gap-6">
              {t.steps.map((step, i) => (
                <li key={step.title} className="relative md:pt-14">
                  <span className="flex size-10 items-center justify-center rounded-full bg-ink font-display font-bold text-white md:absolute md:top-0" aria-hidden>{i + 1}</span>
                  {i < t.steps.length - 1 && <span className="absolute left-12 right-0 top-5 hidden h-px bg-[#b8c6d4] md:block" aria-hidden />}
                  <h3 className="mt-4 font-display text-xl font-semibold md:mt-0">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-[#334155]">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="esempi-title" className="py-20 md:py-28">
          <div className={container}>
            <h2 id="esempi-title" className={`${h2} max-w-2xl`}>{t.examplesTitle}</h2>
            <p className="mt-4 max-w-2xl text-[#475569]">{t.examplesNote}</p>
            <div className="mt-10 divide-y divide-line border-y border-line">
              <div className="hidden grid-cols-[14rem_1fr_1fr] gap-8 py-3 text-sm font-semibold text-[#475569] md:grid" aria-hidden>
                <span /><span>{t.before}</span><span>{t.after}</span>
              </div>
              {t.examples.map((ex) => (
                <div key={ex.who} className="grid gap-3 py-7 md:grid-cols-[14rem_1fr_1fr] md:gap-8">
                  <h3 className="font-display text-lg font-semibold">{ex.who}</h3>
                  <p className="leading-relaxed text-[#475569]"><span className="font-semibold text-ink md:sr-only">{t.before}: </span>{ex.before}</p>
                  <p className="leading-relaxed"><span className="font-semibold text-brand md:sr-only">{t.after}: </span>{ex.after}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="chi-title" className="border-t border-line bg-mist py-20 md:py-24">
          <div className={`${container} grid gap-12 lg:grid-cols-2`}>
            <div>
              <h2 id="chi-title" className={h2}>{t.aboutTitle}</h2>
              <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-[#334155]">{t.about}</p>
            </div>
            <ul className="space-y-6">
              {t.commitments.map((c) => (
                <li key={c.title} className="rounded-xl border border-line bg-white p-6">
                  <h3 className="font-display text-lg font-semibold">{c.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-[#475569]">{c.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ROICalculatorSection />

        <section aria-labelledby="faq-title" className="py-20 md:py-28">
          <div className={`${container} grid gap-10 lg:grid-cols-[1fr_2fr]`}>
            <h2 id="faq-title" className={h2}>{t.faqTitle}</h2>
            <Faq items={t.faq} />
          </div>
        </section>

        <section id="contatti" aria-labelledby="contatti-title" className="bg-mist py-20 md:py-28">
          <div className={`${container} grid gap-12 lg:grid-cols-[1fr_1.5fr]`}>
            <div>
              <h2 id="contatti-title" className={h2}>{t.contactTitle}</h2>
              <p className="mt-4 text-lg leading-relaxed text-[#334155]">{t.contactLead}</p>
              <ul className="mt-8 space-y-4 text-[17px]">
                <li className="flex gap-3"><Mail className="mt-1 size-5 shrink-0 text-brand" aria-hidden /><a href={`mailto:${BUSINESS.email}`} className={`rounded hover:text-brand ${focusRing}`}>{BUSINESS.email}</a></li>
                <li className="flex gap-3"><Phone className="mt-1 size-5 shrink-0 text-brand" aria-hidden />
                  <span><a href={`tel:${BUSINESS.phoneHref}`} className={`rounded hover:text-brand ${focusRing}`}>{BUSINESS.phone}</a><span className="block text-[15px] text-[#475569]">{BUSINESS.hours[language]}</span></span></li>
                <li className="flex gap-3"><MapPin className="mt-1 size-5 shrink-0 text-brand" aria-hidden />{ADDRESS}</li>
              </ul>
              <Link href="/appointments" className={`${btnPrimary} mt-8`}>{t.orBook} <ArrowRight className="size-4" aria-hidden /></Link>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6 md:p-8"><ContactForm /></div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
