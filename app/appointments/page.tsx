"use client"

import { useEffect, useState, type FormEvent } from "react"
import { useGoogleReCaptcha } from "react-google-recaptcha-v3"
import { useLanguage } from "@/app/contexts/language-context"
import Navbar from "@/app/components/navbar"

const copy = {
  it: {
    title: "Prenota una Consulenza",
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
  },
  en: {
    title: "Book a Consultation",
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
  },
}

const SERVICES = ["AI Automation", "Intelligent Chatbots", "Web Development", "AI Marketing"]

const field = "w-full rounded-lg border border-gray-300 px-4 py-3 text-base focus:border-gray-900 focus:outline-none"

export default function AppointmentsPage() {
  const { language } = useLanguage()
  const { executeRecaptcha } = useGoogleReCaptcha()
  const t = copy[language === "it" ? "it" : "en"]
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error" | "conflict">("idle")
  const [day, setDay] = useState("")
  const [slots, setSlots] = useState<string[] | null>(null)
  const [version, setVersion] = useState(0)

  useEffect(() => {
    setSlots(null)
    if (!day) return
    let stale = false
    fetch(`/api/availability?day=${day}`)
      .then((r) => r.json())
      .then((data) => !stale && setSlots(data.slots ?? []))
      .catch(() => !stale && setStatus("error"))
    return () => {
      stale = true
    }
  }, [day, version])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    if (!executeRecaptcha) return setStatus("error")
    setStatus("sending")
    try {
      const recaptchaToken = await executeRecaptcha("appointment")
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, message: data.notes, recaptchaToken }),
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

  return (
    <div className="bg-white text-gray-900 min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-xl">
            <h1 className="text-3xl font-bold mb-2">{t.title}</h1>
            <p className="text-gray-600 mb-8">{t.intro}</p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input name="name" required placeholder={t.name} aria-label={t.name} className={field} />
              <input name="email" type="email" required placeholder={t.email} aria-label={t.email} className={field} />
              <input name="phone" type="tel" placeholder={t.phone} aria-label={t.phone} className={field} />
              <select name="service" required aria-label={t.service} className={field}>
                {SERVICES.map((s) => <option key={s}>{s}</option>)}
              </select>
              <div className="grid grid-cols-2 gap-4">
                <label className="text-sm text-gray-600">
                  {t.date}
                  <input name="day" type="date" required value={day} onChange={(e) => setDay(e.target.value)}
                    min={new Date().toLocaleDateString("sv-SE")} className={field} />
                </label>
                <label className="text-sm text-gray-600">
                  {t.time}
                  <select name="slot" required disabled={!slots?.length} className={field}>
                    {slots?.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </label>
              </div>
              {slots?.length === 0 && <p className="text-sm text-amber-700">{t.none}</p>}
              <textarea name="notes" rows={4} placeholder={t.notes} aria-label={t.notes} className={field} />
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full rounded-lg bg-gray-900 px-4 py-3 font-semibold text-white disabled:opacity-50"
              >
                {status === "sending" ? t.sending : t.send}
              </button>
              {status === "ok" && <p role="status" className="text-green-700">{t.ok}</p>}
              {status === "conflict" && <p role="alert" className="text-amber-700">{t.conflict}</p>}
              {status === "error" && <p role="alert" className="text-red-700">{t.error}</p>}
            </form>
          </div>
        </section>
      </main>
    </div>
  )
}
