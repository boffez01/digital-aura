"use client"

import { useEffect, useId, useRef, useState } from "react"
import Link from "next/link"
import { useLanguage } from "../contexts/language-context"
import { btnPrimary, container, focusRing } from "./ui-kit"

const WEEKS = 46 // settimane lavorative in un anno

/** Il numero scorre verso il nuovo valore invece di cambiare di colpo. */
function useTween(target: number, ms = 450) {
  const [value, setValue] = useState(target)
  const from = useRef(target)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setValue(target)
    const start = performance.now()
    const begin = from.current
    let frame = 0
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / ms)
      const next = begin + (target - begin) * (1 - Math.pow(1 - t, 3))
      from.current = next
      setValue(next)
      if (t < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [target, ms])
  return value
}

const copy = {
  it: {
    title: "Quanto ti costano oggi le attività manuali?",
    intro: "Inserisci i tuoi numeri: il calcolo resta nel tuo browser, non viene inviato a nessuno.",
    hours: "Ore a settimana su attività ripetitive", hoursHint: "Ricopiare dati, rispondere sempre alle stesse domande, fissare appuntamenti",
    rate: "Costo orario di chi le svolge", missed: "Richieste perse al mese", missedHint: "Chiamate senza risposta, email lasciate indietro",
    value: "Valore medio di un cliente", time: "Costo annuo del tempo", lost: "Valore annuo delle richieste perse",
    note: `Stima indicativa: ore × costo orario × ${WEEKS} settimane, più richieste perse × valore × 12 mesi. Non è una promessa di risultato: in consulenza vediamo insieme quanto di questo si può automatizzare.`,
    cta: "Parliamone in consulenza", h: "ore", m: "al mese",
  },
  en: {
    title: "What do manual tasks cost you today?",
    intro: "Enter your numbers: the calculation stays in your browser and is not sent anywhere.",
    hours: "Hours per week on repetitive tasks", hoursHint: "Copying data, answering the same questions, booking appointments",
    rate: "Hourly cost of whoever does them", missed: "Requests lost per month", missedHint: "Unanswered calls, emails left behind",
    value: "Average value of a customer", time: "Yearly cost of the time", lost: "Yearly value of lost requests",
    note: `Rough estimate: hours × hourly cost × ${WEEKS} weeks, plus lost requests × value × 12 months. Not a promise of results: in the consultation we look at how much of it can really be automated.`,
    cta: "Let's talk about it", h: "hours", m: "per month",
  },
}

export default function ROICalculatorSection() {
  const { language } = useLanguage()
  const t = copy[language]
  const id = useId()
  const [hours, setHours] = useState(8)
  const [rate, setRate] = useState(25)
  const [missed, setMissed] = useState(4)
  const [value, setValue] = useState(400)
  const euro = (n: number) => new Intl.NumberFormat(language === "it" ? "it-IT" : "en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0, useGrouping: "always" } as unknown as Intl.NumberFormatOptions).format(n)
  const timeCost = useTween(hours * rate * WEEKS)
  const lostValue = useTween(missed * value * 12)

  const slider = (key: string, label: string, hint: string | null, val: number, set: (n: number) => void, min: number, max: number, step: number, shown: string) => (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={`${id}-${key}`} className="font-semibold">{label}</label>
        <output htmlFor={`${id}-${key}`} className="shrink-0 font-display text-lg font-semibold tabular-nums text-signal-soft">{shown}</output>
      </div>
      {hint && <p className="mt-0.5 text-sm text-haze">{hint}</p>}
      <input id={`${id}-${key}`} type="range" min={min} max={max} step={step} value={val} onChange={(e) => set(Number(e.target.value))}
        className={`mt-3 w-full accent-signal ${focusRing}`} />
    </div>
  )

  return (
    <section aria-labelledby={`${id}-title`} className="bg-ink py-20 text-white md:py-24">
      <div className={`${container} grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center`}>
        <div>
          <h2 id={`${id}-title`} className="max-w-xl text-balance font-display text-3xl font-bold tracking-tight md:text-4xl">{t.title}</h2>
          <p className="mt-3 max-w-xl text-haze">{t.intro}</p>
          <div className="mt-8 space-y-7">
            {slider("hours", t.hours, t.hoursHint, hours, setHours, 1, 40, 1, `${hours} ${t.h}`)}
            {slider("rate", t.rate, null, rate, setRate, 10, 80, 1, `${euro(rate)}/h`)}
            {slider("missed", t.missed, t.missedHint, missed, setMissed, 0, 40, 1, `${missed} ${t.m}`)}
            {slider("value", t.value, null, value, setValue, 50, 5000, 50, euro(value))}
          </div>
        </div>
        <div className="rounded-2xl bg-white p-7 text-ink md:p-9" aria-live="polite">
          <dl className="space-y-6">
            <div>
              <dt className="text-[#475569]">{t.time}</dt>
              <dd className="font-display text-4xl font-bold tabular-nums md:text-5xl">{euro(timeCost)}</dd>
            </div>
            <div className="border-t border-line pt-6">
              <dt className="text-[#475569]">{t.lost}</dt>
              <dd className="font-display text-4xl font-bold tabular-nums md:text-5xl">{euro(lostValue)}</dd>
            </div>
          </dl>
          <p className="mt-6 text-sm leading-relaxed text-[#475569]">{t.note}</p>
          <Link href="/appointments" className={`${btnPrimary} mt-6 w-full`}>{t.cta}</Link>
        </div>
      </div>
    </section>
  )
}
