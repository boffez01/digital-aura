import { NextResponse } from "next/server"
import { sql, ensureSchema } from "@/lib/db"
import { adminRoute } from "@/lib/admin-route"
import { calendarFile, calendarUrl, cancelUrl, googleCalendarUrl } from "@/lib/bookings"
import { sendMail } from "@/lib/mail"
import { asLang, bookingCancelled, bookingConfirmed, siteUrl } from "@/lib/emails"

export const dynamic = "force-dynamic"

export const GET = adminRoute(async () => {
  await ensureSchema()
  const bookings = await sql`SELECT id, service, day, slot, name, email, phone, message, status
    FROM bookings ORDER BY day DESC, slot DESC LIMIT 500`
  return NextResponse.json({ bookings })
})

export const PATCH = adminRoute(async (request) => {
  const { id, status } = await request.json()
  if (!["confirmed", "cancelled", "done"].includes(status))
    return NextResponse.json({ error: "Stato non valido" }, { status: 400 })
  await ensureSchema()
  const [booking] = await sql`UPDATE bookings SET status = ${status} WHERE id = ${id} AND status <> 'cancelled' RETURNING *`
  if (!booking) return NextResponse.json({ error: "Non trovata" }, { status: 404 })
  const lang = asLang(booking.lang)
  let emailed: boolean | null = null
  if (status === "confirmed")
    emailed = await sendMail(
      booking.email,
      bookingConfirmed(booking as any, lang, { calendar: calendarUrl(booking.token), google: googleCalendarUrl(booking as any), cancel: cancelUrl(booking.token) }),
      { ics: calendarFile(booking as any) },
    )
  if (status === "cancelled")
    emailed = await sendMail(booking.email, bookingCancelled(booking as any, lang, `${siteUrl()}/appointments`))
  return NextResponse.json({ success: true, emailed })
})

export const DELETE = adminRoute(async (request) => {
  const { id } = await request.json()
  await ensureSchema()
  await sql`DELETE FROM bookings WHERE id = ${Number(id)}`
  return NextResponse.json({ success: true })
})
