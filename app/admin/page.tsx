"use client"

import { useCallback, useEffect, useState } from "react"
import Image from "next/image"
import { CalendarDays, ExternalLink, Users } from "lucide-react"
import Agenda from "./agenda"
import Contacts from "./contacts"
import { focus, secondary, type Booking, type Contact, type Run } from "./shared"

async function api(path: string, method = "GET", body?: unknown) {
  const response = await fetch(`/api/admin/${path}`, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.error || `Errore ${response.status}`)
  return data
}

export default function AdminPage() {
  const [tab, setTab] = useState<"agenda" | "contacts">("agenda")
  const [data, setData] = useState<{ bookings: Booking[]; contacts: Contact[]; blocked: string[] } | null>(null)
  const [error, setError] = useState("")
  const [notice, setNotice] = useState("")

  const load = useCallback(async () => {
    try {
      // La prima richiesta prepara il database, poi le altre partono insieme
      const b = await api("bookings")
      const [c, d] = await Promise.all([api("contacts"), api("blocked")])
      setData({ bookings: b.bookings, contacts: c.contacts, blocked: d.days })
      setError("")
    } catch (e: any) {
      setError(e.message)
    }
  }, [])

  useEffect(() => {
    load()
    const timer = setInterval(load, 60_000)
    return () => clearInterval(timer)
  }, [load])

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(""), 6000)
    return () => clearTimeout(timer)
  }, [notice])

  const run: Run = async (path, method, body, done) => {
    try {
      const result = await api(path, method, body)
      setNotice(result.emailed === false ? `${done}, ma l'email al cliente non è partita` : done)
      await load()
      return true
    } catch (e: any) {
      // alert resta visibile anche sopra il pannello laterale aperto
      alert(`Operazione non riuscita: ${e.message}`)
      return false
    }
  }

  const pending = data?.bookings.filter((b) => b.status === "pending").length ?? 0
  const nav = [
    { id: "agenda" as const, label: "Agenda", icon: CalendarDays, count: pending },
    { id: "contacts" as const, label: "Contatti", icon: Users, count: data?.contacts.filter((c) => c.status === "pending" || c.status === "new").length ?? 0 },
  ]

  return (
    <div className="min-h-dvh bg-[#F4F7FA] text-[#0B1F33] lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
      <header className="flex flex-wrap items-center gap-3 bg-[#0B1F33] px-4 py-3 text-white lg:sticky lg:top-0 lg:h-dvh lg:flex-col lg:items-stretch lg:gap-8 lg:p-5">
        <Image src="/praxis-futura-logo-white.png" alt="Praxis Futura" width={190} height={32} className="h-6 w-auto object-contain object-left brightness-0 invert lg:h-auto lg:w-full" priority />
        <nav aria-label="Sezioni" className="order-last flex w-full gap-1 lg:order-none lg:flex-col">
          {nav.map((item) => (
            <button key={item.id} type="button" onClick={() => setTab(item.id)} aria-current={tab === item.id ? "page" : undefined}
              className={`flex flex-1 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold lg:flex-none ${focus} ${tab === item.id ? "bg-white/12 text-white" : "text-[#A9BCD0] hover:bg-white/8 hover:text-white"}`}>
              <item.icon className="size-4" aria-hidden />
              {item.label}
              {item.count > 0 && <span className="ml-auto rounded-full bg-[#F0B429] px-2 text-xs font-bold tabular-nums text-[#3D2500]">{item.count}</span>}
            </button>
          ))}
        </nav>
        <a href="/" target="_blank" rel="noreferrer" className={`ml-auto flex items-center gap-2 rounded text-sm text-[#A9BCD0] hover:text-white lg:ml-0 lg:mt-auto ${focus}`}>
          Apri il sito <ExternalLink className="size-3.5" aria-hidden />
        </a>
      </header>

      <main className="min-w-0 p-4 md:p-8">
        <h1 className="mb-6 text-2xl font-bold tracking-tight md:text-3xl">{tab === "agenda" ? "Agenda" : "Contatti"}</h1>
        {error && (
          <div role="alert" className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#FDA29B] bg-[#FEF3F2] px-4 py-3 text-sm text-[#7A271A]">
            <span className="min-w-0 break-words">Non riesco a leggere i dati: {error}</span>
            <button type="button" className={secondary} onClick={load}>Riprova</button>
          </div>
        )}
        {!data ? (
          !error && <p className="text-sm text-[#64748B]">Caricamento…</p>
        ) : tab === "agenda" ? (
          <Agenda bookings={data.bookings} blocked={data.blocked} run={run} />
        ) : (
          <Contacts contacts={data.contacts} run={run} />
        )}
      </main>

      <p role="status" aria-live="polite" className={notice ? "fixed bottom-5 left-1/2 z-50 w-max max-w-[90vw] -translate-x-1/2 rounded-lg bg-[#0B1F33] px-4 py-3 text-sm font-medium text-white shadow-lg" : "sr-only"}>
        {notice}
      </p>
    </div>
  )
}
