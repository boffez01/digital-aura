"use client"

import { useEffect, useState } from "react"
import { ChevronLeft, ChevronRight, ExternalLink, Lock, LockOpen, Video } from "lucide-react"
import { Drawer, danger, field, focus, longDate, primary, secondary, type Booking, type Run } from "./shared"

const SLOTS = [9, 10, 11, 14, 15, 16, 17].flatMap((h) => [`${String(h).padStart(2, "0")}:00`, `${String(h).padStart(2, "0")}:30`])
const STATUS = {
  pending: { label: "Da confermare", chip: "border-[#F0B429] bg-[#FFF6E0] text-[#7A4A00]" },
  confirmed: { label: "Confermato", chip: "border-[#08569C] bg-[#08569C] text-white" },
  done: { label: "Fatto", chip: "border-[#CBD6E2] bg-[#EEF2F6] text-[#475569]" },
  cancelled: { label: "Annullato", chip: "border-[#CBD6E2] bg-white text-[#64748B] line-through" },
}

const toDate = (day: string) => new Date(`${day}T12:00:00Z`)
const addDays = (day: string, n: number) => {
  const date = toDate(day)
  date.setUTCDate(date.getUTCDate() + n)
  return date.toISOString().slice(0, 10)
}
export const todayInItaly = () => new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Rome" })
const mondayOf = (day: string) => addDays(day, -((toDate(day).getUTCDay() + 6) % 7))
const short = (day: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("it-IT", { ...options, timeZone: "UTC" }).format(toDate(day))

export default function Agenda({ bookings, blocked, run }: { bookings: Booking[]; blocked: string[]; run: Run }) {
  const today = todayInItaly()
  // Nel weekend si apre direttamente la settimana successiva
  const firstDay = [0, 6].includes(toDate(today).getUTCDay()) ? addDays(mondayOf(today), 7) : today
  const [week, setWeek] = useState(mondayOf(firstDay))
  const [day, setDay] = useState(firstDay)
  const [openId, setOpenId] = useState<number | null>(null)

  const days = [0, 1, 2, 3, 4].map((n) => addDays(week, n))
  const pending = bookings.filter((b) => b.status === "pending").sort((a, b) => `${a.day}${a.slot}`.localeCompare(`${b.day}${b.slot}`))
  const cancelled = bookings.filter((b) => b.status === "cancelled" && days.includes(b.day))
  const at = (d: string, slot: string) => bookings.find((b) => b.day === d && b.slot === slot && b.status !== "cancelled")
  const open = bookings.find((b) => b.id === openId)
  const [meet, setMeet] = useState("")
  useEffect(() => setMeet(open?.meet_url || ""), [open?.id, open?.meet_url])
  const meetValid = /^https:\/\/meet\.google\.com\/[a-z0-9-]{6,40}(\?\S*)?$/i.test(meet.trim())

  function goTo(monday: string) {
    setWeek(monday)
    setDay(monday)
  }

  function show(booking: Booking) {
    setWeek(mondayOf(booking.day))
    setDay(booking.day)
    setOpenId(booking.id)
  }

  async function setStatus(booking: Booking, status: string, done: string, meetUrl?: string) {
    if (await run("bookings", "PATCH", { id: booking.id, status, meetUrl }, done)) setOpenId(null)
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_19rem]">
      <section aria-label="Settimana" className="min-w-0">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">
            {short(days[0], { day: "numeric", month: "long" })} – {short(days[4], { day: "numeric", month: "long", year: "numeric" })}
          </h2>
          <div className="flex gap-2">
            <button type="button" className={secondary} aria-label="Settimana precedente" onClick={() => goTo(addDays(week, -7))}>
              <ChevronLeft className="size-4" aria-hidden />
            </button>
            <button type="button" className={secondary} onClick={() => goTo(mondayOf(firstDay))}>Oggi</button>
            <button type="button" className={secondary} aria-label="Settimana successiva" onClick={() => goTo(addDays(week, 7))}>
              <ChevronRight className="size-4" aria-hidden />
            </button>
          </div>
        </div>

        {/* Su telefono si vede un giorno alla volta */}
        <div className="mb-3 grid grid-cols-5 gap-1 md:hidden">
          {days.map((d) => (
            <button key={d} type="button" onClick={() => setDay(d)} aria-pressed={d === day}
              className={`rounded-lg border py-2 text-sm ${focus} ${d === day ? "border-[#0B1F33] bg-[#0B1F33] text-white" : "border-[#DCE4EC] bg-white"}`}>
              {short(d, { weekday: "short" })}
              <span className="block text-base font-semibold tabular-nums">{short(d, { day: "numeric" })}</span>
            </button>
          ))}
        </div>

        <div className="overflow-hidden rounded-xl border border-[#DCE4EC] bg-white">
          <div className="grid grid-cols-[3.75rem_1fr] md:grid-cols-[3.75rem_repeat(5,minmax(0,1fr))]">
            <div className="border-b border-[#DCE4EC]" />
            {days.map((d) => {
              const closed = blocked.includes(d)
              return (
                <div key={d} className={`${d === day ? "flex" : "hidden md:flex"} items-center justify-between gap-1 border-b border-l border-[#DCE4EC] px-3 py-2`}>
                  <p className="min-w-0 truncate text-sm">
                    <span className={`font-semibold ${d === today ? "text-[#08569C]" : ""}`}>{short(d, { weekday: "short", day: "numeric" })}</span>
                    {closed && <span className="block text-xs text-[#64748B]">Chiuso</span>}
                  </p>
                  <button type="button" className={`rounded-md p-1.5 text-[#64748B] hover:bg-[#F4F7FA] hover:text-[#0B1F33] ${focus}`}
                    aria-label={`${closed ? "Riapri" : "Chiudi"} ${longDate(d)}`} title={closed ? "Riapri il giorno" : "Chiudi il giorno (ferie, impegni)"}
                    onClick={() => run("blocked", "POST", { day: d, blocked: !closed }, closed ? "Giorno riaperto" : "Giorno chiuso alle prenotazioni")}>
                    {closed ? <Lock className="size-4" aria-hidden /> : <LockOpen className="size-4" aria-hidden />}
                  </button>
                </div>
              )
            })}
            {SLOTS.map((slot, row) => (
              <div key={slot} className="contents">
                <div className={`px-2 py-1 text-right text-xs tabular-nums text-[#64748B] ${row === 6 ? "border-t-4 border-[#DCE4EC]" : slot.endsWith(":00") ? "border-t border-[#DCE4EC]" : ""}`}>
                  {slot}
                </div>
                {days.map((d) => {
                  const booking = at(d, slot)
                  return (
                    <div key={d}
                      className={`${d === day ? "block" : "hidden md:block"} min-h-11 border-l border-[#DCE4EC] p-1 ${row === 6 ? "border-t-4" : slot.endsWith(":00") ? "border-t" : "border-t border-t-[#EEF2F6]"} ${blocked.includes(d) ? "bg-[repeating-linear-gradient(135deg,#EEF2F6_0_6px,#F8FAFC_6px_12px)]" : ""}`}>
                      {booking && (
                        <button type="button" onClick={() => setOpenId(booking.id)}
                          className={`h-full w-full truncate rounded-md border px-2 py-1 text-left text-sm font-medium ${focus} ${STATUS[booking.status].chip}`}>
                          {booking.name}
                          <span className="sr-only">, {longDate(d)} {slot}, {STATUS[booking.status].label}</span>
                        </button>
                      )}
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        </div>

        {cancelled.length > 0 && (
          <p className="mt-3 text-sm text-[#64748B]">
            Annullati in questa settimana:{" "}
            {cancelled.map((b) => `${b.name} (${b.day.slice(8)}/${b.day.slice(5, 7)} ${b.slot})`).join(", ")}
          </p>
        )}
      </section>

      <aside aria-label="Richieste da confermare" className="xl:pt-[3.25rem]">
        <h2 className="mb-3 text-lg font-semibold">Da confermare</h2>
        {pending.length === 0 ? (
          <p className="rounded-xl border border-dashed border-[#CBD6E2] px-4 py-5 text-sm text-[#64748B]">
            Sei in pari. Le nuove richieste compaiono qui.
          </p>
        ) : (
          <ul className="space-y-2">
            {pending.map((b) => (
              <li key={b.id} className="rounded-xl border border-[#DCE4EC] bg-white p-3">
                <button type="button" onClick={() => show(b)} className={`block w-full rounded text-left ${focus}`}>
                  <span className="block truncate font-semibold">{b.name}</span>
                  <span className="block text-sm text-[#475569] first-letter:uppercase">{longDate(b.day)}, {b.slot}</span>
                  <span className="block truncate text-sm text-[#64748B]">{b.service}</span>
                </button>
                <button type="button" className={`${primary} mt-3 w-full`} onClick={() => show(b)}>
                  Apri e conferma
                </button>
              </li>
            ))}
          </ul>
        )}
      </aside>

      {open && (
        <Drawer title={open.name} onClose={() => setOpenId(null)}>
          <p className={`inline-block rounded-md border px-2 py-0.5 text-sm font-medium ${STATUS[open.status].chip}`}>{STATUS[open.status].label}</p>
          <p className="mt-4 text-2xl font-semibold first-letter:uppercase">{longDate(open.day)}</p>
          <p className="text-lg tabular-nums text-[#475569]">ore {open.slot} · 30 minuti</p>
          <dl className="mt-6 space-y-4 text-sm">
            <div><dt className="text-[#64748B]">Servizio</dt><dd className="text-base">{open.service}</dd></div>
            <div><dt className="text-[#64748B]">Email</dt><dd className="break-all text-base"><a className={`text-[#08569C] underline ${focus}`} href={`mailto:${open.email}`}>{open.email}</a></dd></div>
            {open.phone && <div><dt className="text-[#64748B]">Telefono</dt><dd className="text-base"><a className={`text-[#08569C] underline ${focus}`} href={`tel:${open.phone}`}>{open.phone}</a></dd></div>}
            {open.message && <div><dt className="text-[#64748B]">Messaggio</dt><dd className="whitespace-pre-wrap break-words text-base">{open.message}</dd></div>}
            {open.meet_url && <div><dt className="text-[#64748B]">Google Meet</dt><dd className="break-all text-base"><a className={`text-[#08569C] underline ${focus}`} href={open.meet_url} target="_blank" rel="noopener noreferrer">{open.meet_url}</a></dd></div>}
          </dl>
          {(open.status === "pending" || open.status === "confirmed") && (
            <div className="mt-6 rounded-xl border border-[#DCE4EC] bg-[#F7FAFC] p-4">
              <label htmlFor="meet-link" className="flex items-center gap-2 font-semibold"><Video className="size-4 text-[#08569C]" aria-hidden />Link Google Meet</label>
              <p id="meet-help" className="mt-1 text-sm text-[#475569]">Su Google Meet scegli «Nuova riunione» → «Crea una riunione per un secondo momento», copia il link e incollalo qui. Il cliente lo riceve nell'email di conferma.</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <input id="meet-link" type="url" inputMode="url" autoComplete="off" value={meet} onChange={(e) => setMeet(e.target.value)} aria-describedby="meet-help"
                  placeholder="https://meet.google.com/abc-defg-hij" className={`${field} min-w-0 flex-1`} />
                <a href="https://meet.google.com/" target="_blank" rel="noopener noreferrer" className={secondary}>Apri Meet <ExternalLink className="size-4" aria-hidden /></a>
              </div>
              {meet.trim() !== "" && !meetValid && <p className="mt-2 text-sm text-[#B42318]">Il link deve iniziare con https://meet.google.com/</p>}
            </div>
          )}
          {open.status !== "cancelled" && (
            <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-[#DCE4EC] pt-5">
              {open.status === "pending" && (
                <button type="button" className={primary} disabled={meet.trim() !== "" && !meetValid}
                  onClick={() => (meetValid || confirm("Confermare senza link Meet? Il cliente riceverà l'email con scritto che il link arriva prima dell'appuntamento.")) && setStatus(open, "confirmed", "Appuntamento confermato", meetValid ? meet.trim() : undefined)}>
                  {meetValid ? "Conferma e invia il link" : "Conferma appuntamento"}
                </button>
              )}
              {open.status === "confirmed" && meetValid && meet.trim() !== (open.meet_url || "") && (
                <button type="button" className={primary} onClick={() => setStatus(open, "confirmed", "Link inviato al cliente", meet.trim())}>Invia il link al cliente</button>
              )}
              {open.status === "confirmed" && <button type="button" className={secondary} onClick={() => setStatus(open, "done", "Segnato come fatto")}>Segna come fatto</button>}
              <button type="button" className={danger} onClick={() => confirm(`Annullare l'appuntamento con ${open.name}?`) && setStatus(open, "cancelled", "Appuntamento annullato")}>Annulla appuntamento</button>
            </div>
          )}
          <div className="mt-8 border-t border-[#DCE4EC] pt-4">
            <p className="text-sm text-[#475569]">Usa l'eliminazione solo se il cliente chiede la cancellazione dei suoi dati.</p>
            <button type="button" className={`${danger} mt-2`} onClick={async () => {
              if (confirm(`Eliminare definitivamente i dati della prenotazione di ${open.name}? Non si può annullare.`) && (await run("bookings", "DELETE", { id: open.id }, "Prenotazione eliminata"))) setOpenId(null)
            }}>Elimina dati della prenotazione</button>
          </div>
        </Drawer>
      )}
    </div>
  )
}
