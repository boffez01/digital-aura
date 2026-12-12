import { randomBytes } from "crypto"
import { sql, ensureSchema } from "@/lib/db"
import { sendMail, notifyOwner } from "@/lib/mail"
import { bookingReceived, ownerNewBooking, siteUrl, type Lang } from "@/lib/emails"

export const TIME_ZONE = "Europe/Rome"
export const SLOT_MINUTES = 30
export const SLOTS = [9, 10, 11, 14, 15, 16, 17].flatMap((h) => {
  const hour = String(h).padStart(2, "0")
  return [`${hour}:00`, `${hour}:30`]
})

/** Data e ora attuali in Italia, come "AAAA-MM-GG HH:MM" (il server lavora in UTC). */
function nowInItaly() {
  return new Date().toLocaleString("sv-SE", { timeZone: TIME_ZONE }).slice(0, 16)
}

function isWorkingDay(day: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return false
  const date = new Date(`${day}T12:00:00Z`)
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== day) return false
  return date.getUTCDay() !== 0 && date.getUTCDay() !== 6
}

export async function availableSlots(day: string): Promise<string[]> {
  if (!isWorkingDay(day)) return []
  await ensureSchema()
  const blocked = await sql`SELECT day FROM blocked_days WHERE day = ${day}`
  if (blocked.length) return []
  const taken = await sql`SELECT slot FROM bookings WHERE day = ${day} AND status IN ('pending','confirmed')`
  const busy = new Set(taken.map((row) => row.slot))
  const now = nowInItaly()
  return SLOTS.filter((slot) => !busy.has(slot) && `${day} ${slot}` > now)
}

export interface NewBooking {
  service: string
  day: string
  slot: string
  name: string
  email: string
  phone?: string
  message?: string
  lang: Lang
}

export async function createBooking(data: NewBooking) {
  const free = await availableSlots(data.day)
  if (!free.includes(data.slot)) throw new Error("BOOKING_CONFLICT")
  const token = randomBytes(24).toString("hex")
  try {
    await sql`INSERT INTO bookings (service, day, slot, name, email, phone, message, token, lang)
      VALUES (${data.service}, ${data.day}, ${data.slot}, ${data.name}, ${data.email},
              ${data.phone || null}, ${data.message || null}, ${token}, ${data.lang})`
  } catch (error: any) {
    if (error?.code === "23505") throw new Error("BOOKING_CONFLICT")
    throw error
  }
  await Promise.all([
    notifyOwner(ownerNewBooking(data, data.lang, `${siteUrl()}/admin`), data.email),
    sendMail(data.email, bookingReceived(data, data.lang, cancelUrl(token))),
  ])
}

export const cancelUrl = (token: string) => `${siteUrl()}/appointments/cancel?token=${token}`
export const calendarUrl = (token: string) => `${siteUrl()}/api/bookings/calendar?token=${token}`

/** Link "aggiungi a Google Calendar" con data e ora già compilate. */
export function googleCalendarUrl(booking: { day: string; slot: string; service: string; meet_url?: string | null }) {
  const stamp = (date: Date) => date.toISOString().replace(/[-:]|\.\d{3}/g, "")
  const start = toUtc(booking.day, booking.slot)
  const end = new Date(start.getTime() + SLOT_MINUTES * 60_000)
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: "Consulenza Praxis Futura",
    dates: `${stamp(start)}/${stamp(end)}`,
    details: booking.meet_url ? `${booking.service}\nGoogle Meet: ${booking.meet_url}` : `${booking.service}\nGoogle Meet: il link arriva via email`,
    location: booking.meet_url || "Google Meet",
  })
  return `https://calendar.google.com/calendar/render?${params}`
}

export function italianDate(day: string) {
  return day.split("-").reverse().join("/")
}

/** Converte un orario italiano in UTC, tenendo conto dell'ora legale. */
function toUtc(day: string, slot: string) {
  const guess = new Date(`${day}T${slot}:00Z`)
  const shown = new Date(`${guess.toLocaleString("sv-SE", { timeZone: TIME_ZONE }).replace(" ", "T")}Z`)
  return new Date(guess.getTime() - (shown.getTime() - guess.getTime()))
}

export function calendarFile(booking: { id: number | string; day: string; slot: string; service: string; meet_url?: string | null }) {
  const stamp = (date: Date) => date.toISOString().replace(/[-:]|\.\d{3}/g, "")
  const start = toUtc(booking.day, booking.slot)
  const end = new Date(start.getTime() + SLOT_MINUTES * 60_000)
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Praxis Futura//Agenda//IT",
    "BEGIN:VEVENT",
    `UID:booking-${booking.id}@praxisfutura.com`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:Consulenza Praxis Futura - ${booking.service.replace(/[\r\n,;]/g, " ")}`,
    `LOCATION:${booking.meet_url ? booking.meet_url.replace(/[\r\n,;]/g, "") : "Google Meet"}`,
    ...(booking.meet_url ? [`URL:${booking.meet_url.replace(/[\r\n]/g, "")}`, `DESCRIPTION:Google Meet: ${booking.meet_url.replace(/[\r\n,;]/g, "")}`] : []),
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n")
}
