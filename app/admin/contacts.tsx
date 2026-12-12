"use client"

import { useState, type FormEvent } from "react"
import { Download, Plus, Search } from "lucide-react"
import { Drawer, danger, field, focus, primary, secondary, type Contact, type Run } from "./shared"

const STATUS: Record<string, { label: string; dot: string }> = {
  pending: { label: "Nuovo", dot: "bg-[#F0B429]" },
  contacted: { label: "Contattato", dot: "bg-[#0A9BD8]" },
  client: { label: "Cliente", dot: "bg-[#12A150]" },
  closed: { label: "Chiuso", dot: "bg-[#94A3B8]" },
}
// I contatti salvati in passato possono avere lo stato "new"
const statusOf = (c: Contact) => (c.status && STATUS[c.status] ? c.status : "pending")
const date = (value: string | null) =>
  value ? new Intl.DateTimeFormat("it-IT", { day: "numeric", month: "short", year: "numeric" }).format(new Date(value)) : ""

function exportCsv(contacts: Contact[]) {
  const columns = ["name", "email", "phone", "company", "service_type", "status", "notes", "created_at"] as const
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

export default function Contacts({ contacts, run }: { contacts: Contact[]; run: Run }) {
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("all")
  const [openId, setOpenId] = useState<Contact["id"] | null>(null)
  const [adding, setAdding] = useState(false)

  const open = contacts.find((c) => c.id === openId)
  const visible = contacts.filter(
    (c) =>
      (filter === "all" || statusOf(c) === filter) &&
      `${c.name} ${c.email} ${c.company ?? ""} ${c.phone ?? ""}`.toLowerCase().includes(search.toLowerCase()),
  )

  async function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const body = Object.fromEntries(new FormData(event.currentTarget))
    if (await run("contacts", "POST", body, "Contatto aggiunto")) setAdding(false)
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <label className="relative min-w-52 flex-1">
          <span className="sr-only">Cerca contatti</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#8494A7]" aria-hidden />
          <input type="search" name="search" autoComplete="off" value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Cerca per nome, email, azienda…" className={`${field} pl-9`} />
        </label>
        <button type="button" className={secondary} onClick={() => exportCsv(contacts)} disabled={!contacts.length}>
          <Download className="size-4" aria-hidden /> Esporta CSV
        </button>
        <button type="button" className={primary} onClick={() => setAdding(true)}>
          <Plus className="size-4" aria-hidden /> Nuovo contatto
        </button>
      </div>

      <div className="mb-3 flex flex-wrap gap-1">
        {[["all", "Tutti"], ...Object.entries(STATUS).map(([value, s]) => [value, s.label])].map(([value, label]) => (
          <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}
            className={`rounded-full px-3 py-1.5 text-sm font-medium ${focus} ${filter === value ? "bg-[#0B1F33] text-white" : "text-[#475569] hover:bg-white"}`}>
            {label} <span className="tabular-nums opacity-60">{value === "all" ? contacts.length : contacts.filter((c) => statusOf(c) === value).length}</span>
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border border-[#DCE4EC] bg-white">
        {visible.length === 0 ? (
          <p className="px-4 py-10 text-center text-sm text-[#64748B]">
            {contacts.length ? "Nessun contatto con questi filtri." : "Ancora nessun contatto. Arrivano dal modulo del sito, oppure aggiungili a mano."}
          </p>
        ) : (
          <ul className="divide-y divide-[#EEF2F6]">
            {visible.map((c) => (
              <li key={c.id}>
                <button type="button" onClick={() => setOpenId(c.id)}
                  className={`grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 px-4 py-3 text-left hover:bg-[#F8FAFC] md:grid-cols-[minmax(0,1.2fr)_minmax(0,1.4fr)_8rem_7rem] ${focus}`}>
                  <span className="min-w-0">
                    <span className="block truncate font-semibold">{c.name}</span>
                    {c.company && <span className="block truncate text-sm text-[#64748B]">{c.company}</span>}
                  </span>
                  <span className="hidden min-w-0 md:block">
                    <span className="block truncate text-sm">{c.email}</span>
                    <span className="block truncate text-sm text-[#64748B]">{c.phone}</span>
                  </span>
                  <span className="flex items-center gap-2 text-sm">
                    <span className={`size-2 rounded-full ${STATUS[statusOf(c)].dot}`} aria-hidden />
                    {STATUS[statusOf(c)].label}
                  </span>
                  <span className="hidden text-right text-sm tabular-nums text-[#64748B] md:block">{date(c.created_at)}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {open && (
        <Drawer key={String(open.id)} title={open.name} onClose={() => setOpenId(null)}>
          <div className="space-y-1 text-sm">
            {open.company && <p className="text-base font-medium">{open.company}</p>}
            <p className="break-all"><a className={`text-[#08569C] underline ${focus}`} href={`mailto:${open.email}`}>{open.email}</a></p>
            {open.phone && <p><a className={`text-[#08569C] underline ${focus}`} href={`tel:${open.phone}`}>{open.phone}</a></p>}
            <p className="text-[#64748B]">{[open.service_type, date(open.created_at)].filter(Boolean).join(", ")}</p>
          </div>
          {open.message && <p className="mt-5 whitespace-pre-wrap break-words rounded-lg bg-[#F4F7FA] p-4 text-sm">{open.message}</p>}
          <label className="mt-6 block text-sm font-medium">
            Stato
            <select className={`${field} mt-1`} value={statusOf(open)} onChange={(e) => run("contacts", "PATCH", { id: open.id, status: e.target.value }, "Stato aggiornato")}>
              {Object.entries(STATUS).map(([value, s]) => <option key={value} value={value}>{s.label}</option>)}
            </select>
          </label>
          <form className="mt-4" onSubmit={(e) => {
            e.preventDefault()
            run("contacts", "PATCH", { id: open.id, notes: new FormData(e.currentTarget).get("notes") }, "Note salvate")
          }}>
            <label className="block text-sm font-medium">
              Note
              <textarea name="notes" rows={6} defaultValue={open.notes ?? ""} className={`${field} mt-1`} />
            </label>
            <button className={`${primary} mt-2`}>Salva note</button>
          </form>
          <div className="mt-8 border-t border-[#DCE4EC] pt-4">
            <button type="button" className={danger} onClick={async () => {
              if (confirm(`Eliminare definitivamente ${open.name}?`) && (await run("contacts", "DELETE", { id: open.id }, "Contatto eliminato"))) setOpenId(null)
            }}>Elimina contatto</button>
          </div>
        </Drawer>
      )}

      {adding && (
        <Drawer title="Nuovo contatto" onClose={() => setAdding(false)}>
          <form onSubmit={add} className="space-y-4">
            {[["name", "Nome", "text", true], ["email", "Email", "email", true], ["phone", "Telefono", "tel", false], ["company", "Azienda", "text", false]].map(([name, label, type, required]) => (
              <label key={String(name)} className="block text-sm font-medium">
                {label}{!required && <span className="font-normal text-[#64748B]"> (facoltativo)</span>}
                <input name={String(name)} type={String(type)} required={Boolean(required)} autoComplete="off" spellCheck={type === "email" ? false : undefined} className={`${field} mt-1`} />
              </label>
            ))}
            <label className="block text-sm font-medium">
              Note<span className="font-normal text-[#64748B]"> (facoltativo)</span>
              <textarea name="notes" rows={4} className={`${field} mt-1`} />
            </label>
            <button className={`${primary} w-full`}>Aggiungi contatto</button>
          </form>
        </Drawer>
      )}
    </div>
  )
}
