"use client"

import Link from "next/link"
import { Mail, MessageCircle, Plus } from "lucide-react"
import { useLanguage } from "../contexts/language-context"
import { btnPrimary, btnSecondary, focusRing } from "./ui-kit"

export type FaqItem = { q: string; a: string }

/** Domande frequenti con <details>: funziona da tastiera e senza JavaScript. */
export default function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <details key={item.q} className="faq-item group rounded-2xl border border-line bg-white transition-[border-color,box-shadow] duration-300 hover:border-[#b9d3e8] open:border-[#cfe3f3] open:shadow-xl open:shadow-ink/[0.06]">
          <summary className={`flex cursor-pointer list-none items-center justify-between gap-6 rounded-2xl px-5 py-5 text-left text-[17px] font-semibold md:px-6 md:text-lg [&::-webkit-details-marker]:hidden ${focusRing}`}>
            {item.q}
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#eaf4fc] text-brand transition-[transform,background-color,color] duration-300 group-open:rotate-45 group-open:bg-brand group-open:text-white" aria-hidden>
              <Plus className="size-4" />
            </span>
          </summary>
          <p className="max-w-3xl px-5 pb-6 text-[17px] leading-relaxed text-[#334155] md:px-6">{item.a}</p>
        </details>
      ))}
    </div>
  )
}

/** Sezione completa: titolo e aiuto a sinistra, domande a destra. */
export function FaqSection({ title, items, className = "" }: { title: string; items: FaqItem[]; className?: string }) {
  const it = useLanguage().language === "it"
  return (
    <section aria-labelledby="faq-title" className={`py-20 md:py-28 ${className}`}>
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 md:px-8 lg:grid-cols-[1fr_2fr] lg:gap-14">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 id="faq-title" className="text-balance font-display text-3xl font-bold tracking-tight md:text-[2.5rem] md:leading-[1.15]">{title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-[#334155]">
            {it ? "Non trovi la tua domanda? Chiedi all'assistente o scrivici: ti risponde chi segue il progetto." : "Can't find your question? Ask the assistant or write to us: the person running the project will reply."}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={() => window.dispatchEvent(new Event("open-chatbot"))} className={btnPrimary}>
              <MessageCircle className="size-4" aria-hidden />{it ? "Chiedi all'assistente" : "Ask the assistant"}
            </button>
            <Link href="/#contatti" className={btnSecondary}><Mail className="size-4" aria-hidden />{it ? "Scrivici" : "Write to us"}</Link>
          </div>
        </div>
        <Faq items={items} />
      </div>
    </section>
  )
}
