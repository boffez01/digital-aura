"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowRight, MessageCircle } from "lucide-react"
import Navbar from "./navbar"
import Footer from "./footer"
import Faq, { type FaqItem } from "./faq"
import { btnLight, btnOnDark, container, focusRing } from "./ui-kit"
import { useLanguage } from "../contexts/language-context"
import type { CSSProperties } from "react"
import { SERVICES } from "@/lib/site"

type Item = { title: string; text: string }
export type ServiceCopy = {
  title: string
  lead: string
  featuresTitle: string
  features: Item[]
  examplesTitle: string
  examples: { who: string; text: string }[]
  stepsTitle: string
  steps: Item[]
  faq: FaqItem[]
  exampleTitle: string
  exampleIntro: string
}

const labels = {
  it: { book: "Prenota una consulenza gratuita", tryChat: "Prova l'assistente di questo sito", faq: "Domande frequenti",
    ctaTitle: "Vuoi capire se fa per te?", ctaText: "In una consulenza gratuita di 30 minuti guardiamo insieme la tua situazione. Dopo, se ha senso, ricevi un preventivo scritto.",
    write: "Oppure scrivici", others: "Altri servizi" },
  en: { book: "Book a free consultation", tryChat: "Try this website's assistant", faq: "Frequently asked questions",
    ctaTitle: "Want to see if it fits your business?", ctaText: "In a free 30-minute consultation we look at your situation together. Then, if it makes sense, you get a written quote.",
    write: "Or write to us", others: "Other services" },
}

export default function ServicePage({ slug, content, tryChat = false, visual, example, exampleDark = false }: {
  slug: string
  content: { it: ServiceCopy; en: ServiceCopy }
  tryChat?: boolean
  visual: ReactNode
  example: ReactNode
  exampleDark?: boolean
}) {
  const { language } = useLanguage()
  const c = content[language]
  const l = labels[language]
  const h2 = "text-balance font-display text-3xl font-bold tracking-tight md:text-[2.5rem] md:leading-[1.15]"

  return (
    <>
      <Navbar />
      <main id="main">
        <section className="relative overflow-hidden bg-ink text-white">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(169,188,208,0.16)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_60%_70%_at_75%_50%,black,transparent)]" aria-hidden />
          <div className="pointer-events-none absolute -right-40 top-0 size-[640px] rounded-full bg-[radial-gradient(circle,rgba(10,155,216,0.2),transparent_62%)]" aria-hidden />
          <div className={`${container} relative grid grid-cols-1 gap-12 py-14 md:py-20 lg:grid-cols-2 lg:items-center lg:gap-12`}>
          <div>
            <h1 className="text-balance font-display text-[2.2rem] font-bold leading-[1.08] tracking-tight [font-stretch:108%] md:text-[3.2rem]">
              {c.title.split(" ").map((word, i) => (
                <span key={i}><span className="reveal-word"><span style={{ "--i": i } as CSSProperties}>{word}</span></span>{" "}</span>
              ))}
            </h1>
            <p className="reveal-late mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-haze md:text-xl" style={{ "--d": "0.5s" } as CSSProperties}>{c.lead}</p>
            <div className="reveal-late mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={{ "--d": "0.65s" } as CSSProperties}>
              <Link href="/appointments" className={`${btnLight} whitespace-nowrap`}>{l.book} <ArrowRight className="size-4" aria-hidden /></Link>
              {tryChat && (
                <button type="button" onClick={() => window.dispatchEvent(new Event("open-chatbot"))} className={`${btnOnDark} whitespace-nowrap`}>
                  <MessageCircle className="size-4" aria-hidden /> {l.tryChat}
                </button>
              )}
            </div>
          </div>
          {/* Animazione decorativa: nascosta ai lettori di schermo e non raggiungibile con il tab */}
          <div className="reveal-late min-w-0" style={{ "--d": "0.3s" } as CSSProperties} aria-hidden="true" {...({ inert: "" } as object)}>
            {visual}
          </div>
          </div>
        </section>

        <section aria-labelledby="example-title" className={`py-20 md:py-28 ${exampleDark ? "bg-ink text-white" : "bg-mist"}`}>
          <div className={container}>
            <div className="mx-auto max-w-2xl text-center">
              <h2 id="example-title" className={`${h2}`}>{c.exampleTitle}</h2>
              <p className={`mt-4 text-lg leading-relaxed ${exampleDark ? "text-haze" : "text-[#334155]"}`}>{c.exampleIntro}</p>
            </div>
            <div className="mt-12">{example}</div>
          </div>
        </section>

        <section aria-labelledby="features-title" className="py-20 md:py-28">
          <div className={container}>
            <h2 id="features-title" className={`${h2} max-w-2xl`}>{c.featuresTitle}</h2>
            <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
              {c.features.map((f) => (
                <div key={f.title} className="border-t-2 border-brand pt-5">
                  <h3 className="font-display text-xl font-semibold">{f.title}</h3>
                  <p className="mt-2 leading-relaxed text-[#334155]">{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="examples-title" className="bg-mist py-20 md:py-24">
          <div className={container}>
            <h2 id="examples-title" className={`${h2} max-w-2xl`}>{c.examplesTitle}</h2>
            <dl className="mt-10 grid gap-4 md:grid-cols-2">
              {c.examples.map((e) => (
                <div key={e.who} className="rounded-xl border border-line bg-white p-6">
                  <dt className="font-display text-lg font-semibold">{e.who}</dt>
                  <dd className="mt-1.5 leading-relaxed text-[#475569]">{e.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="steps-title" className="py-20 md:py-28">
          <div className={container}>
            <h2 id="steps-title" className={h2}>{c.stepsTitle}</h2>
            <ol className="mt-12 grid gap-8 md:grid-cols-4 md:gap-6">
              {c.steps.map((step, i) => (
                <li key={step.title}>
                  <span className="flex size-10 items-center justify-center rounded-full bg-ink font-display font-bold text-white" aria-hidden>{i + 1}</span>
                  <h3 className="mt-4 font-display text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-[#334155]">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="faq-title" className="border-t border-line py-20 md:py-24">
          <div className={`${container} grid gap-10 lg:grid-cols-[1fr_2fr]`}>
            <h2 id="faq-title" className={h2}>{l.faq}</h2>
            <Faq items={c.faq} />
          </div>
        </section>

        <section aria-labelledby="cta-title" className="bg-ink py-16 text-white md:py-20">
          <div className={`${container} grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end`}>
            <div>
              <h2 id="cta-title" className={h2}>{l.ctaTitle}</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-haze">{l.ctaText}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Link href="/appointments" className={`${btnLight} whitespace-nowrap`}>{l.book}</Link>
              <Link href="/#contatti" className={`${btnOnDark} whitespace-nowrap`}>{l.write}</Link>
            </div>
          </div>
          <div className={container}>
          <nav aria-label={l.others} className="mt-12 border-t border-white/10 pt-6">
            <p className="text-sm text-haze">{l.others}</p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              {SERVICES.filter((s) => s.slug !== slug).map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`} className={`rounded font-semibold text-white underline-offset-4 hover:underline ${focusRing}`}>{s[language]}</Link></li>
              ))}
            </ul>
          </nav>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
