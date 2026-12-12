"use client"

import { useEffect, useState, type FormEvent } from "react"
import Link from "next/link"
import { getRecaptchaToken, loadRecaptcha } from "@/lib/recaptcha-client"
import { useLanguage } from "@/app/contexts/language-context"
import Navbar from "@/app/components/navbar"
import Footer from "@/app/components/footer"
import { SERVICES } from "@/lib/site"
import { ChevronLeft, ChevronRight } from "lucide-react"

const copy = {
  it: {
    title: "Prenota una consulenza gratuita",
    intro: "Indica quando preferisci: ti scriviamo per confermare.",
    name: "Nome e cognome",
    email: "Email",
    phone: "Telefono",
    service: "Servizio",
    date: "Giorno",
    time: "Orario",
    none: "Nessun orario libero: scegli un altro giorno (lun-ven).",
    conflict: "Orario appena occupato: scegline un altro.",
    notes: "Di cosa vuoi parlare?",
    send: "Invia richiesta",
    sending: "Invio in corso...",
    ok: "Richiesta inviata. Ti contatteremo per confermare.",
    error: "Invio non riuscito. Scrivici a info@praxisfutura.com",
    lead: "30 minuti su Google Meet per capire cosa si può automatizzare nella tua attività.",
    steps: ["Scegli giorno e orario", "Ti scriviamo per confermare", "Con la conferma ricevi l'invito per il calendario"],
    pickDay: "Scegli un giorno per vedere gli orari.",
    loading: "Cerco gli orari liberi…",
    morning: "Mattina",
    afternoon: "Pomeriggio",
    zone: "Orari italiani",
    details: "I tuoi dati",
    optional: "facoltativo",
    pickTime: "Scegli giorno e orario prima di inviare.",
    prev: "Mese precedente",
    privacy: "Usiamo i tuoi dati solo per gestire l'appuntamento.",
    privacyLink: "Leggi l'informativa privacy",
    recaptcha: "Modulo protetto da Google reCAPTCHA: si applicano privacy e termini di Google.",
    next: "Mese successivo",
  },
  en: {
    title: "Book a free consultation",
    intro: "Tell us when suits you: we will email you to confirm.",
    name: "Full name",
    email: "Email",
    phone: "Phone",
    service: "Service",
    date: "Day",
    time: "Time",
    none: "No free times: pick another day (Mon-Fri).",
    conflict: "That time was just taken: choose another one.",
    notes: "What would you like to discuss?",
    send: "Send request",
    sending: "Sending...",
    ok: "Request sent. We will contact you to confirm.",
    error: "Something went wrong. Email us at info@praxisfutura.com",
    lead: "30 minutes on Google Meet to work out what can be automated in your business.",
    steps: ["Pick a day and time", "We email you to confirm", "The confirmation includes a calendar invite"],
    pickDay: "Pick a day to see the free times.",
    loading: "Looking for free times…",
    morning: "Morning",
    afternoon: "Afternoon",
    zone: "Italy time",
    details: "Your details",
    optional: "optional",
    pickTime: "Pick a day and time before sending.",
    prev: "Previous month",
    privacy: "We only use your details to manage the appointment.",
    privacyLink: "Read the privacy notice",
    recaptcha: "Protected by Google reCAPTCHA: Google's privacy policy and terms apply.",
    next: "Next month",
  },
}


const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A9BD8]"
const field = `mt-1 w-full rounded-lg border border-[#CBD6E2] bg-white px-3 py-3 text-base text-[#0B1F33] ${focus}`
const heading = "mb-3 text-lg font-semibold"
const pad = (n: number) => String(n).padStart(2, "0")

export default function AppointmentsPage() {
  const { language } = useLanguage()
  const lang = language === "it" ? "it" : "en"
  const t = copy[lang]
  const locale = lang === "it" ? "it-IT" : "en-GB"
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error" | "conflict" | "missing">("idle")
  const [today, setToday] = useState("")
  const [month, setMonth] = useState({ year: 0, index: 0 })
  const [day, setDay] = useState("")
  const [slot, setSlot] = useState("")
  const [slots, setSlots] = useState<string[] | null>(null)
  const [version, setVersion] = useState(0)

  // La data si calcola nel browser, non durante il build
  useEffect(() => {
    const now = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Rome" })
    setToday(now)
    setMonth({ year: Number(now.slice(0, 4)), index: Number(now.slice(5, 7)) - 1 })
  }, [])

  useEffect(() => {
    setSlots(null)
    setSlot("")
    if (!day) return
    let stale = false
    fetch(`/api/availability?day=${day}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("availability"))))
      .then((data) => !stale && setSlots(data.slots ?? []))
      .catch(() => !stale && setStatus("error"))
    return () => {
      stale = true
    }
  }, [day, version])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!day || !slot) return setStatus("missing")
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    setStatus("sending")
    try {
      const recaptchaToken = await getRecaptchaToken("appointment")
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, day, slot, message: data.notes, lang, recaptchaToken }),
      })
      if (response.status === 409) {
        setVersion((v) => v + 1)
        return setStatus("conflict")
      }
      if (!response.ok) throw new Error("request failed")
      form.reset()
      setDay("")
      setStatus("ok")
    } catch {
      setStatus("error")
    }
  }

  const utc = (d: number) => new Date(Date.UTC(month.year, month.index, d, 12))
  const format = (date: Date, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" }).format(date)
  const length = new Date(Date.UTC(month.year, month.index + 1, 0)).getUTCDate()
  const offset = (utc(1).getUTCDay() + 6) % 7
  const isFirstMonth = `${month.year}-${pad(month.index + 1)}` <= today.slice(0, 7)
  const move = (n: number) =>
    setMonth(({ year, index }) => {
      const date = new Date(Date.UTC(year, index + n, 1))
      return { year: date.getUTCFullYear(), index: date.getUTCMonth() }
    })

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F7FA] text-[#0B1F33]">
      <Navbar />
      <main id="main" className="flex-grow">
        <header className="bg-[#0B1F33] px-4 pb-28 pt-14 text-white md:pt-16">
          <div className="mx-auto max-w-5xl">
            <h1 className="text-balance font-display text-3xl font-bold tracking-tight [font-stretch:108%] md:text-5xl">{t.title}</h1>
            <p className="mt-3 max-w-xl text-pretty text-lg text-[#A9BCD0]">{t.lead}</p>
            <ol className="mt-6 flex flex-col gap-3 text-sm md:flex-row md:gap-8">
              {t.steps.map((step, i) => (
                <li key={step} className="flex items-center gap-2">
                  <span className="flex size-6 items-center justify-center rounded-full border border-[#0A9BD8] text-xs font-semibold text-[#6FD0F5]">{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </header>

        <div className="mx-auto -mt-16 max-w-5xl px-4 pb-16">
          <form onSubmit={handleSubmit} onFocus={() => loadRecaptcha().catch(() => {})} className="overflow-hidden rounded-2xl border border-[#DCE4EC] bg-white shadow-xl shadow-[#0B1F33]/10">
            {status === "ok" ? (
              <p role="status" className="px-6 py-20 text-center text-xl font-semibold">{t.ok}</p>
            ) : (
              <div className="grid lg:grid-cols-2">
                <div className="border-b border-[#DCE4EC] p-5 md:p-8 lg:border-b-0 lg:border-r">
                  <fieldset>
                    <legend className={heading}>{t.service}</legend>
                    <div className="grid grid-cols-2 gap-2">
                      {SERVICES.map((service, i) => (
                        <label key={service.slug} className="cursor-pointer">
                          <input type="radio" name="service" value={service.it} defaultChecked={i === 0} className="peer sr-only" />
                          <span className="flex h-full items-center rounded-lg border border-[#CBD6E2] px-3 py-3 text-sm font-medium peer-checked:border-[#08569C] peer-checked:bg-[#EAF4FC] peer-checked:text-[#08569C] peer-focus-visible:outline-2 peer-focus-visible:outline-[#0A9BD8]">
                            {service[lang]}
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="mt-8">
                    <div className="mb-3 flex items-center justify-between">
                      <h2 className="text-lg font-semibold first-letter:uppercase">{today && format(utc(1), { month: "long", year: "numeric" })}</h2>
                      <div className="flex gap-1">
                        <button type="button" aria-label={t.prev} disabled={isFirstMonth} onClick={() => move(-1)} className={`rounded-lg border border-[#CBD6E2] p-2 disabled:opacity-30 ${focus}`}>
                          <ChevronLeft className="size-4" aria-hidden />
                        </button>
                        <button type="button" aria-label={t.next} onClick={() => move(1)} className={`rounded-lg border border-[#CBD6E2] p-2 ${focus}`}>
                          <ChevronRight className="size-4" aria-hidden />
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center">
                      {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                        <span key={n} aria-hidden className="pb-1 text-xs text-[#475569]">{format(new Date(Date.UTC(2024, 0, 1 + n, 12)), { weekday: "short" })}</span>
                      ))}
                      {today && Array.from({ length }, (_, i) => {
                        const value = `${month.year}-${pad(month.index + 1)}-${pad(i + 1)}`
                        const weekday = utc(i + 1).getUTCDay()
                        const off = value < today || weekday === 0 || weekday === 6
                        return (
                          <button key={value} type="button" disabled={off} aria-pressed={day === value} aria-label={format(utc(i + 1), { weekday: "long", day: "numeric", month: "long" })}
                            onClick={() => { setDay(value); setStatus("idle") }} style={i === 0 ? { gridColumnStart: offset + 1 } : undefined}
                            className={`aspect-square rounded-lg text-sm tabular-nums ${focus} ${day === value ? "bg-[#08569C] font-semibold text-white" : off ? "text-[#8a9aab]" : "bg-[#F4F7FA] font-medium hover:bg-[#DCEEFA]"}`}>
                            {i + 1}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>

                <div className="p-5 md:p-8">
                  <div aria-live="polite">
                    <div className="mb-3 flex items-baseline justify-between gap-3">
                      <h2 className="text-lg font-semibold first-letter:uppercase">{day ? format(new Date(`${day}T12:00:00Z`), { weekday: "long", day: "numeric", month: "long" }) : t.time}</h2>
                      <span className="text-sm text-[#475569]">{t.zone}</span>
                    </div>
                    {!day ? (
                      <p className="rounded-lg border border-dashed border-[#CBD6E2] px-4 py-6 text-sm text-[#64748B]">{t.pickDay}</p>
                    ) : slots === null ? (
                      <p className="py-6 text-sm text-[#64748B]">{status === "error" ? t.error : t.loading}</p>
                    ) : slots.length === 0 ? (
                      <p className="py-6 text-sm text-[#9A5B00]">{t.none}</p>
                    ) : (
                      [[t.morning, slots.filter((s) => s < "13:00")], [t.afternoon, slots.filter((s) => s >= "13:00")]].map(([label, list]) =>
                        list.length ? (
                          <div key={String(label)} className="mb-3">
                            <p className="mb-1.5 text-sm text-[#475569]">{label}</p>
                            <div className="grid grid-cols-4 gap-2">
                              {(list as string[]).map((s) => (
                                <button key={s} type="button" aria-pressed={slot === s} onClick={() => { setSlot(s); setStatus("idle") }}
                                  className={`rounded-lg border py-2 text-sm font-semibold tabular-nums ${focus} ${slot === s ? "border-[#08569C] bg-[#08569C] text-white" : "border-[#CBD6E2] hover:border-[#08569C]"}`}>
                                  {s}
                                </button>
                              ))}
                            </div>
                          </div>
                        ) : null,
                      )
                    )}
                  </div>

                  <h2 className={`${heading} mt-6`}>{t.details}</h2>
                  <div className="space-y-3 text-sm font-medium">
                    <label className="block">{t.name}<input name="name" required autoComplete="name" className={field} /></label>
                    <label className="block">{t.email}<input name="email" type="email" required autoComplete="email" spellCheck={false} className={field} /></label>
                    <label className="block">{t.phone} <span className="font-normal text-[#64748B]">({t.optional})</span><input name="phone" type="tel" autoComplete="tel" className={field} /></label>
                    <label className="block">{t.notes} <span className="font-normal text-[#64748B]">({t.optional})</span><textarea name="notes" rows={3} className={field} /></label>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                    {t.privacy} <Link href="/privacy" className="font-medium text-[#08569C] underline">{t.privacyLink}</Link>. {t.recaptcha}
                  </p>
                  <button type="submit" disabled={status === "sending"} className={`mt-5 w-full rounded-lg bg-[#08569C] px-4 py-3.5 font-semibold text-white hover:bg-[#06457D] disabled:opacity-50 ${focus}`}>
                    {status === "sending" ? t.sending : slot ? `${t.send}: ${day.slice(8)}/${day.slice(5, 7)}, ${slot}` : t.send}
                  </button>
                  {status === "missing" && <p role="alert" className="mt-3 text-sm text-[#9A5B00]">{t.pickTime}</p>}
                  {status === "conflict" && <p role="alert" className="mt-3 text-sm text-[#9A5B00]">{t.conflict}</p>}
                  {status === "error" && <p role="alert" className="mt-3 text-sm text-[#B42318]">{t.error}</p>}
                </div>
              </div>
            )}
          </form>
        </div>
      </main>
      <Footer />
    </div>
  )
}
