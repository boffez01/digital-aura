"use client"

import { useCallback, useEffect, useState, type FormEvent } from "react"

const CONTACT_STATUS: Record<string, string> = { pending: "Nuovo", contacted: "Contattato", client: "Cliente", closed: "Chiuso" }
const BOOKING_STATUS: Record<string, string> = { pending: "In attesa", confirmed: "Confermato", done: "Fatto", cancelled: "Annullato" }
const input = "rounded border border-gray-300 px-3 py-2 text-sm"
const button = "rounded bg-gray-900 px-3 py-2 text-sm font-medium text-white"

async function api(path: string, method = "GET", body?: unknown) {
  const response = await fetch(`/api/admin/${path}`, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!response.ok) throw new Error(`Errore ${response.status}`)
  return response.json()
}

export default function AdminPage() {
  const [tab, setTab] = useState<"bookings" | "contacts">("bookings")
  const [bookings, setBookings] = useState<any[]>([])
  const [contacts, setContacts] = useState<any[]>([])
  const [blocked, setBlocked] = useState<string[]>([])
  const [search, setSearch] = useState("")
  const [notice, setNotice] = useState("")

  const load = useCallback(async () => {
    try {
      const [b, c, d] = await Promise.all([api("bookings"), api("contacts"), api("blocked")])
      setBookings(b.bookings)
      setContacts(c.contacts)
      setBlocked(d.days)
    } catch (error: any) {
      setNotice(error.message)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  async function run(path: string, method: string, body: unknown) {
    try {
      const result = await api(path, method, body)
      setNotice(result.emailed === false ? "Salvato, ma l'email al cliente NON è partita." : "Salvato.")
      await load()
    } catch (error: any) {
      setNotice(error.message)
    }
  }

  function addContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    run("contacts", "POST", Object.fromEntries(new FormData(form))).then(() => form.reset())
  }

  function block(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const day = new FormData(event.currentTarget).get("day")
    run("blocked", "POST", { day, blocked: true })
  }

  function exportCsv() {
    const columns = ["name", "email", "phone", "company", "service_type", "status", "notes", "created_at"]
    const cell = (value: unknown) => {
      let text = String(value ?? "")
      if (/^[=+\-@]/.test(text)) text = `'${text}` // evita formule in Excel
      return `"${text.replace(/"/g, '""')}"`
    }
    const csv = [columns.join(";"), ...contacts.map((c) => columns.map((k) => cell(c[k])).join(";"))].join("\r\n")
    const link = document.createElement("a")
    link.href = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv" }))
    link.download = "contatti.csv"
    link.click()
  }

  const visible = contacts.filter((c) =>
    `${c.name} ${c.email} ${c.company ?? ""} ${c.phone ?? ""}`.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <main className="min-h-screen bg-white p-4 text-gray-900 md:p-8">
      <div className="mx-auto max-w-5xl space-y-4">
        <h1 className="text-2xl font-bold">Gestionale Praxis Futura</h1>
        <div className="flex gap-2">
          <button className={tab === "bookings" ? button : input} onClick={() => setTab("bookings")}>
            Appuntamenti ({bookings.filter((b) => b.status === "pending").length} in attesa)
          </button>
          <button className={tab === "contacts" ? button : input} onClick={() => setTab("contacts")}>
            Contatti ({contacts.length})
          </button>
        </div>
        {notice && <p role="status" className="text-sm text-blue-700">{notice}</p>}

        {tab === "bookings" ? (
          <>
            <form onSubmit={block} className="flex flex-wrap items-center gap-2">
              <span className="text-sm">Blocca un giorno (ferie, impegni):</span>
              <input type="date" name="day" required className={input} />
              <button className={button}>Blocca</button>
              {blocked.map((day) => (
                <button type="button" key={day} className={input} onClick={() => run("blocked", "POST", { day, blocked: false })}>
                  {day.split("-").reverse().join("/")} ✕
                </button>
              ))}
            </form>
            {bookings.length === 0 && <p>Nessuna richiesta.</p>}
            {bookings.map((b) => (
              <article key={b.id} className="rounded-lg border p-4">
                <p className="font-semibold">
                  {b.day.split("-").reverse().join("/")} alle {b.slot} · {b.name} · {BOOKING_STATUS[b.status]}
                </p>
                <p className="text-sm text-gray-600">{b.service} · {b.email} · {b.phone}</p>
                {b.message && <p className="mt-1 whitespace-pre-wrap text-sm">{b.message}</p>}
                {b.status !== "cancelled" && (
                  <div className="mt-2 flex gap-2">
                    {b.status === "pending" && <button className={button} onClick={() => run("bookings", "PATCH", { id: b.id, status: "confirmed" })}>Conferma</button>}
                    {b.status === "confirmed" && <button className={button} onClick={() => run("bookings", "PATCH", { id: b.id, status: "done" })}>Fatto</button>}
                    <button className={input} onClick={() => confirm("Annullare l'appuntamento?") && run("bookings", "PATCH", { id: b.id, status: "cancelled" })}>Annulla</button>
                  </div>
                )}
              </article>
            ))}
          </>
        ) : (
          <>
            <div className="flex flex-wrap gap-2">
              <input className={input} placeholder="Cerca..." value={search} onChange={(e) => setSearch(e.target.value)} />
              <button className={input} onClick={exportCsv}>Esporta CSV</button>
            </div>
            <form onSubmit={addContact} className="flex flex-wrap gap-2">
              <input name="name" required placeholder="Nome" className={input} />
              <input name="email" type="email" required placeholder="Email" className={input} />
              <input name="phone" placeholder="Telefono" className={input} />
              <input name="company" placeholder="Azienda" className={input} />
              <button className={button}>Aggiungi</button>
            </form>
            {visible.map((c) => (
              <article key={c.id} className="rounded-lg border p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold">{c.name} {c.company && `· ${c.company}`}</p>
                  <select className={input} value={c.status ?? "pending"} onChange={(e) => run("contacts", "PATCH", { id: c.id, status: e.target.value })}>
                    {Object.entries(CONTACT_STATUS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                  </select>
                </div>
                <p className="text-sm text-gray-600">{c.email} · {c.phone} · {c.service_type}</p>
                <p className="mt-1 whitespace-pre-wrap text-sm">{c.message}</p>
                <textarea className={`${input} mt-2 w-full`} placeholder="Note (si salvano quando esci dal campo)" defaultValue={c.notes ?? ""}
                  onBlur={(e) => e.target.value !== (c.notes ?? "") && run("contacts", "PATCH", { id: c.id, notes: e.target.value })} />
                <button className="text-sm text-red-700" onClick={() => confirm(`Eliminare definitivamente ${c.name}?`) && run("contacts", "DELETE", { id: c.id })}>Elimina</button>
              </article>
            ))}
          </>
        )}
      </div>
    </main>
  )
}
