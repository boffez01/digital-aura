"use client"

import Link from "next/link"
import { ArrowRight, Check, FileCheck2, Mail, MapPin, MessageSquareText, Phone, ShieldCheck } from "lucide-react"
import OneContact from "./components/one-contact"
import Navbar from "./components/navbar"
import Footer from "./components/footer"
import { FaqSection } from "./components/faq"
import ContactForm from "./components/contact-form"
import ROICalculatorSection from "./components/roi-calculator"
import { btnLight, btnOnDark, btnPrimary, container, focusRing } from "./components/ui-kit"
import { useLanguage } from "./contexts/language-context"
import HeroFlow from "./components/hero-flow"
import InteractiveField from "./components/visuals/interactive-field"
import ProcessTimeline from "./components/process-timeline"
import { MiniBuild, MiniCall, MiniLaunch, MiniProposal } from "./components/visuals/method-minis"
import ScenarioExplorer from "./components/scenario-explorer"
import ServiceCards from "./components/service-cards"
import SpotlightCard from "./components/spotlight-card"
import type { CSSProperties } from "react"
import { ADDRESS, BUSINESS } from "@/lib/site"

const copy = {
  it: {
    title: "Meno lavoro manuale. Nessun cliente lasciato senza risposta.",
    lead: "Costruiamo chatbot, automazioni e siti web per piccole e medie imprese. Un unico referente, dalla prima chiamata alla messa online.",
    book: "Prenota una consulenza gratuita",
    seeServices: "Guarda i servizi",
    facts: ["Consulenza gratuita di 30 minuti", "Preventivo scritto prima di iniziare", "Sede a Brescia"],
    servicesTitle: "Cosa possiamo fare per la tua azienda",
    discover: "Scopri di più",
    services: [
      { href: "/services/chatbot", title: "Chatbot e assistenti AI", text: "Rispondono alle domande dei clienti sul sito e su WhatsApp, raccolgono le richieste e fissano appuntamenti nel tuo calendario.",
        points: ["Risposte basate sulle tue informazioni", "Passaggio a una persona quando serve", "Appuntamenti direttamente in agenda"] },
      { href: "/services/ai-automation", title: "Automazione dei processi", text: "Colleghiamo i programmi che usi già (email, fogli di calcolo, gestionali, CRM) perché i dati passino da uno all'altro senza copia-incolla.",
        points: ["Documenti e preventivi compilati in automatico", "Promemoria e avvisi ai clienti", "Report pronti senza lavoro manuale"] },
      { href: "/services/web-development", title: "Siti web", text: "Siti veloci, chiari e facili da aggiornare, pensati per farti contattare: prenotazioni online, moduli e pagine ottimizzate per Google.",
        points: ["Perfetti anche da telefono", "Prenotazioni e moduli collegati al gestionale", "Privacy e cookie a norma"] },
      { href: "/services/ai-marketing", title: "Marketing con l'AI", text: "Facciamo da social media manager per la tua azienda: contenuti, pubblicazioni e inserzioni, con le nuove tecnologie AI per darti più visibilità e farti conoscere da più persone.",
        points: ["Gestione completa dei profili social", "Foto, video e inserzioni pubblicitarie", "Report mensili su cosa funziona"] },
    ],
    methodTitle: "Come lavoriamo",
    steps: [
      { title: "Consulenza gratuita", text: "In 30 minuti su Google Meet ci racconti come lavori oggi e dove perdi più tempo." },
      { title: "Proposta scritta", text: "Ricevi cosa faremo, in quanto tempo e a che prezzo. Nessun costo nascosto." },
      { title: "Sviluppo e prova", text: "Costruiamo la soluzione e te la facciamo provare prima di andare online." },
      { title: "Messa online e assistenza", text: "La attiviamo, ti mostriamo come usarla e restiamo disponibili per modifiche." },
    ],
    examplesTitle: "Esempi di cosa si può automatizzare",
    examplesNote: "Scegli una situazione: vedi cosa cambia e il codice che la fa funzionare. Sono esempi tipici, non casi di clienti.",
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
    servicesTitle: "What we can do for your business",
    discover: "Learn more",
    services: [
      { href: "/services/chatbot", title: "Chatbots and AI assistants", text: "They answer customer questions on your website and WhatsApp, collect requests and book appointments in your calendar.",
        points: ["Answers based on your own information", "Hand-over to a person when needed", "Appointments straight into your calendar"] },
      { href: "/services/ai-automation", title: "Process automation", text: "We connect the tools you already use (email, spreadsheets, management software, CRM) so data flows between them without copy and paste.",
        points: ["Documents and quotes filled in automatically", "Reminders and notices to customers", "Reports ready without manual work"] },
      { href: "/services/web-development", title: "Websites", text: "Fast, clear websites that are easy to update and built to get you contacted: online booking, forms and pages optimized for Google.",
        points: ["Great on phones too", "Bookings and forms linked to your systems", "Privacy and cookies done right"] },
      { href: "/services/ai-marketing", title: "AI-assisted marketing", text: "We act as your company's social media manager: content, publishing and ads, using new AI tools to give you more visibility and reach more people.",
        points: ["Full management of your social profiles", "Photos, videos and paid ads", "Monthly reports on what works"] },
    ],
    methodTitle: "How we work",
    steps: [
      { title: "Free consultation", text: "In 30 minutes on Google Meet you tell us how you work today and where you lose the most time." },
      { title: "Written proposal", text: "You get what we will do, how long it takes and what it costs. No hidden costs." },
      { title: "Build and test", text: "We build the solution and let you try it before it goes live." },
      { title: "Launch and support", text: "We switch it on, show you how to use it and stay available for changes." },
    ],
    examplesTitle: "Examples of what can be automated",
    examplesNote: "Pick a situation: see what changes and the code that makes it work. These are typical examples, not client cases.",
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
          <InteractiveField className="[mask-image:radial-gradient(ellipse_75%_70%_at_65%_45%,black,transparent)]" />
          <div className="pointer-events-none absolute -right-40 top-10 size-[680px] rounded-full bg-[radial-gradient(circle,rgba(10,155,216,0.22),transparent_62%)]" aria-hidden />
          <div className={`${container} relative grid grid-cols-1 gap-12 pb-16 pt-14 md:pt-20 lg:grid-cols-[1fr_1.12fr] lg:items-center lg:gap-10 lg:pb-24`}>
            <div>
              <h1 className="text-balance font-display text-[2.4rem] font-bold leading-[1.08] tracking-tight [font-stretch:108%] md:text-6xl">
                {t.title.split(" ").map((word, i) => (
                  <span key={i}>
                    <span className="reveal-word"><span style={{ "--i": i } as CSSProperties}>{word}</span></span>{" "}
                  </span>
                ))}
              </h1>
              <p className="reveal-late mt-6 max-w-xl text-pretty text-lg leading-relaxed text-haze md:text-xl" style={{ "--d": "0.55s" } as CSSProperties}>{t.lead}</p>
              <div className="reveal-late mt-8 flex flex-col gap-3 sm:flex-row" style={{ "--d": "0.7s" } as CSSProperties}>
                <Link href="/appointments" className={btnLight}>
                  {t.book} <ArrowRight className="size-4" aria-hidden />
                </Link>
                <Link href="#servizi" className={btnOnDark}>{t.seeServices}</Link>
              </div>
              <ul className="reveal-late mt-9 flex flex-col gap-2.5 text-[15px] text-haze sm:flex-row sm:flex-wrap sm:gap-x-6" style={{ "--d": "0.85s" } as CSSProperties}>
                {t.facts.map((fact) => (
                  <li key={fact} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-signal-soft" aria-hidden />{fact}</li>
                ))}
              </ul>
            </div>
            <div className="reveal-late min-w-0" style={{ "--d": "0.35s" } as CSSProperties}>
              <HeroFlow />
            </div>
          </div>
        </section>

        <section id="servizi" aria-labelledby="servizi-title" className="py-20 md:py-28">
          <div className={container}>
            <h2 id="servizi-title" className={`${h2} max-w-2xl`}>{t.servicesTitle}</h2>
            <ServiceCards services={t.services} discover={t.discover} />
          </div>
        </section>

        <section id="metodo" aria-labelledby="metodo-title" className="bg-mist py-20 md:py-24">
          <div className={container}>
            <h2 id="metodo-title" className={h2}>{t.methodTitle}</h2>
            <ProcessTimeline steps={t.steps} visuals={[<MiniCall key="c" />, <MiniProposal key="p" />, <MiniBuild key="b" />, <MiniLaunch key="l" />]} />
          </div>
        </section>

        <section aria-labelledby="esempi-title" className="py-20 md:py-28">
          <div className={container}>
            <h2 id="esempi-title" className={`${h2} max-w-2xl`}>{t.examplesTitle}</h2>
            <p className="mt-4 max-w-2xl text-[#475569]">{t.examplesNote}</p>
            <ScenarioExplorer />
          </div>
        </section>

        <section aria-labelledby="chi-title" className="border-t border-line bg-mist py-20 md:py-28">
          <div className={`${container} grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-14`}>
            <div>
              <h2 id="chi-title" className={h2}>{t.aboutTitle}</h2>
              <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-[#334155]">{t.about}</p>
              <p className="mt-5 flex items-center gap-2 text-[#334155]"><MapPin className="size-5 text-brand" aria-hidden />{BUSINESS.street}, {BUSINESS.city}</p>
              <OneContact />
            </div>
            <ul className="space-y-4 lg:pt-2">
              {t.commitments.map((c, i) => {
                const Icon = [MessageSquareText, FileCheck2, ShieldCheck][i]
                return (
                  <li key={c.title}>
                    <SpotlightCard className="flex gap-5 rounded-2xl border border-line bg-white p-6 transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] hover:-translate-y-0.5 hover:border-[#cfe3f3] hover:shadow-xl hover:shadow-ink/[0.07] md:p-7">
                      <span className="relative flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#eaf4fc] text-brand transition-[background-color,color,transform] duration-300 group-hover:-rotate-6 group-hover:bg-brand group-hover:text-white" aria-hidden>
                        <Icon className="size-6" />
                      </span>
                      <div className="relative">
                        <h3 className="font-display text-xl font-semibold">{c.title}</h3>
                        <p className="mt-1.5 leading-relaxed text-[#475569]">{c.text}</p>
                      </div>
                    </SpotlightCard>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        <ROICalculatorSection />

        <FaqSection title={t.faqTitle} items={t.faq} />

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
