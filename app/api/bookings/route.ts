import { type NextRequest, NextResponse } from "next/server"
import { createBooking } from "@/lib/bookings"
import { verifyRecaptcha } from "@/lib/recaptcha"
import { rateLimited } from "@/lib/rate-limit"
import { asLang } from "@/lib/emails"
import { SERVICES } from "@/lib/site"

export async function POST(request: NextRequest) {
  if (rateLimited(request, "booking", 5, 10 * 60_000))
    return NextResponse.json({ error: "Troppe richieste, riprova tra qualche minuto." }, { status: 429 })
  try {
    const body = await request.json()
    const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "")
    const data = {
      service: text(body.service, 100),
      day: text(body.day, 10),
      slot: text(body.slot, 5),
      name: text(body.name, 120),
      email: text(body.email, 200),
      phone: text(body.phone, 40),
      message: text(body.message, 2000),
      lang: asLang(body.lang),
    }
    if (!(await verifyRecaptcha(body.recaptchaToken)))
      return NextResponse.json({ error: "recaptcha" }, { status: 400 })
    if (!SERVICES.some((s) => s.it === data.service) || !data.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
      return NextResponse.json({ error: "invalid" }, { status: 400 })
    await createBooking(data)
    return NextResponse.json({ success: true })
  } catch (error: any) {
    if (error.message === "BOOKING_CONFLICT") return NextResponse.json({ error: "conflict" }, { status: 409 })
    console.error("Booking error:", error)
    return NextResponse.json({ error: "Errore interno" }, { status: 500 })
  }
}
