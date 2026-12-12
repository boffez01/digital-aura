"use client"

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react"
import Link from "next/link"
import { ArrowRight, Clock, Lock } from "lucide-react"
import { useLanguage } from "../contexts/language-context"
import { btnPrimary, container } from "./ui-kit"

const WEEKS = 46 // settimane lavorative in un anno
const TIME = "#0a9bd8"
const LOST = "#f5b544"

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
    intro: "Sposta i cursori con i tuoi numeri. Il calcolo avviene solo nel tuo browser.",
    groupTime: "Il tempo", groupLost: "Le richieste perse",
    hours: "Ore a settimana su attività ripetitive", hoursHint: "Ricopiare dati, rispondere sempre alle stesse domande, fissare appuntamenti",
    rate: "Costo orario di chi le svolge", missed: "Richieste perse al mese", missedHint: "Chiamate senza risposta, email lasciate indietro",
    value: "Valore medio di un cliente",
    total: "Stima del costo in un anno", perMonth: "circa {x} al mese",
    time: "Tempo speso", lost: "Richieste perse",
    hoursYear: "{h} ore all'anno, circa {d} giornate di lavoro",
    note: `Stima indicativa: ore × costo orario × ${WEEKS} settimane, più richieste perse × valore × 12 mesi. Non è una promessa di risultato: in consulenza vediamo insieme quanto di questo si può automatizzare.`,
    cta: "Parliamone in consulenza", h: "ore", m: "al mese",
  },
  en: {
    title: "What do manual tasks cost you today?",
    intro: "Move the sliders to match your numbers. The calculation happens only in your browser.",
    groupTime: "Time", groupLost: "Lost requests",
    hours: "Hours per week on repetitive tasks", hoursHint: "Copying data, answering the same questions, booking appointments",
    rate: "Hourly cost of whoever does them", missed: "Requests lost per month", missedHint: "Unanswered calls, emails left behind",
    value: "Average value of a customer",
    total: "Estimated cost per year", perMonth: "about {x} a month",
    time: "Time spent", lost: "Lost requests",
    hoursYear: "{h} hours a year, about {d} working days",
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
  const locale = language === "it" ? "it-IT" : "en-IE"
  const euro = (n: number) => new Intl.NumberFormat(locale, { style: "currency", currency: "EUR", maximumFractionDigits: 0, useGrouping: "always" } as unknown as Intl.NumberFormatOptions).format(n)
  const num = (n: number) => new Intl.NumberFormat(locale, { maximumFractionDigits: 0, useGrouping: "always" } as unknown as Intl.NumberFormatOptions).format(n)

  const timeTarget = hours * rate * WEEKS
  const lostTarget = missed * value * 12
  const timeCost = useTween(timeTarget)
  const lostValue = useTween(lostTarget)
  const total = timeCost + lostValue
  const share = timeTarget + lostTarget > 0 ? (timeTarget / (timeTarget + lostTarget)) * 100 : 50

  const slider = (key: string, label: string, hint: string | null, val: number, set: (n: number) => void, min: number, max: number, step: number, shown: string, color: string) => (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={`${id}-${key}`} className="font-semibold">{label}</label>
        <output htmlFor={`${id}-${key}`} className="shrink-0 font-display text-lg font-semibold tabular-nums" style={{ color }}>{shown}</output>
      </div>
      {hint && <p className="mt-0.5 text-sm text-haze">{hint}</p>}
      <input id={`${id}-${key}`} type="range" min={min} max={max} step={step} value={val} onChange={(e) => set(Number(e.target.value))}
        className="range mt-3" style={{ "--c": color, "--fill": `${((val - min) / (max - min)) * 100}%` } as CSSProperties} />
    </div>
  )

  const group = (title: string, color: string, children: ReactNode) => (
    <fieldset className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:p-6">
      <legend className="sr-only">{title}</legend>
      <p className="mb-5 flex items-center gap-2 text-sm font-semibold text-haze" aria-hidden>
        <span className="size-2.5 rounded-full" style={{ background: color, boxShadow: `0 0 12px ${color}` }} />{title}
      </p>
      <div className="space-y-6">{children}</div>
    </fieldset>
  )

  return (
    <section aria-labelledby={`${id}-title`} className="relative overflow-hidden bg-ink py-20 text-white md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(169,188,208,0.09)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" aria-hidden />
      <div className="pointer-events-none absolute -right-40 top-10 size-[520px] rounded-full bg-[radial-gradient(circle,rgba(10,155,216,0.22),transparent_65%)]" aria-hidden />
      <div className={`${container} relative grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14`}>
        <div>
          <h2 id={`${id}-title`} className="max-w-xl text-balance font-display text-3xl font-bold tracking-tight md:text-[2.5rem] md:leading-[1.15]">{t.title}</h2>
          <p className="mt-4 flex max-w-xl items-start gap-2 text-haze"><Lock className="mt-1 size-4 shrink-0 text-signal-soft" aria-hidden />{t.intro}</p>
          <div className="mt-8 space-y-4">
            {group(t.groupTime, TIME, <>
              {slider("hours", t.hours, t.hoursHint, hours, setHours, 1, 40, 1, `${hours} ${t.h}`, TIME)}
              {slider("rate", t.rate, null, rate, setRate, 10, 80, 1, `${euro(rate)}/h`, TIME)}
            </>)}
            {group(t.groupLost, LOST, <>
              {slider("missed", t.missed, t.missedHint, missed, setMissed, 0, 40, 1, `${missed} ${t.m}`, LOST)}
              {slider("value", t.value, null, value, setValue, 50, 5000, 50, euro(value), LOST)}
            </>)}
          </div>
        </div>

        <div className="lg:self-center">
          <div className="rounded-3xl bg-white p-7 text-ink shadow-2xl shadow-black/40 md:p-9" aria-live="polite">
            <p className="text-[#475569]">{t.total}</p>
            <p className="mt-1 font-display text-5xl font-bold tracking-tight tabular-nums md:text-6xl">{euro(total)}</p>
            <p className="mt-1 text-[#475569] tabular-nums">{t.perMonth.replace("{x}", euro(total / 12))}</p>

            <div className="mt-7 flex h-3 overflow-hidden rounded-full bg-[#eef2f6]" aria-hidden>
              <span className="h-full transition-[width] duration-500 ease-out" style={{ width: `${share}%`, background: TIME }} />
              <span className="h-full flex-1 transition-[width] duration-500 ease-out" style={{ background: LOST }} />
            </div>
            <dl className="mt-5 space-y-3">
              {([[t.time, timeCost, TIME], [t.lost, lostValue, LOST]] as const).map(([label, v, color]) => (
                <div key={label} className="flex items-center justify-between gap-4">
                  <dt className="flex items-center gap-2.5 text-[#334155]"><span className="size-2.5 rounded-full" style={{ background: color }} aria-hidden />{label}</dt>
                  <dd className="font-display text-xl font-bold tabular-nums">{euro(v)}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 flex items-start gap-2.5 rounded-xl bg-[#f1f7fc] p-3.5 text-[15px] text-[#334155]">
              <Clock className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
              {t.hoursYear.replace("{h}", num(hours * WEEKS)).replace("{d}", num((hours * WEEKS) / 8))}
            </p>
            <p className="mt-5 text-sm leading-relaxed text-[#475569]">{t.note}</p>
            <Link href="/appointments" className={`${btnPrimary} group mt-6 w-full`}>
              {t.cta}<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
