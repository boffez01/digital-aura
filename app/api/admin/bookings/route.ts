import { NextResponse } from "next/server"
import { sql, ensureSchema } from "@/lib/db"
import { adminRoute } from "@/lib/admin-route"
import { calendarFile, calendarUrl, cancelUrl, googleCalendarUrl } from "@/lib/bookings"
import { sendMail } from "@/lib/mail"
import { asLang, bookingCancelled, bookingConfirmed, siteUrl } from "@/lib/emails"

export const dynamic = "force-dynamic"

export const GET = adminRoute(async () => {
  await ensureSchema()
  const bookings = await sql`SELECT id, service, day, slot, name, email, phone, message, status, meet_url
    FROM bookings ORDER BY day DESC, slot DESC LIMIT 500`
  return NextResponse.json({ bookings })
})

const MEET_LINK = /^https:\/\/meet\.google\.com\/[a-z0-9-]{6,40}(\?[^\s"<>]*)?$/i

export const PATCH = adminRoute(async (request) => {
  const { id, status, meetUrl } = await request.json()
  if (!["confirmed", "cancelled", "done"].includes(status))
    return NextResponse.json({ error: "Stato non valido" }, { status: 400 })
  const meet = typeof meetUrl === "string" ? meetUrl.trim() : ""
  if (meet && !MEET_LINK.test(meet))
    return NextResponse.json({ error: "Link Google Meet non valido: deve iniziare con https://meet.google.com/" }, { status: 400 })
  await ensureSchema()
  const [booking] = await sql`UPDATE bookings SET status = ${status}, meet_url = COALESCE(${meet || null}, meet_url)
    WHERE id = ${id} AND status <> 'cancelled' RETURNING *`
  if (!booking) return NextResponse.json({ error: "Non trovata" }, { status: 404 })
  const lang = asLang(booking.lang)
  let emailed: boolean | null = null
  if (status === "confirmed")
    emailed = await sendMail(
      booking.email,
      bookingConfirmed(booking as any, lang, { meet: booking.meet_url, calendar: calendarUrl(booking.token), google: googleCalendarUrl(booking as any), cancel: cancelUrl(booking.token) }),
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
