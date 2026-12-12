import { type NextRequest, NextResponse } from "next/server"
import { sql, ensureSchema } from "@/lib/db"
import { notifyOwner, sendMail } from "@/lib/mail"
import { asLang, contactReceived, ownerNewContact, siteUrl } from "@/lib/emails"
import { verifyRecaptcha } from "@/lib/recaptcha"
import { rateLimited } from "@/lib/rate-limit"

export async function POST(request: NextRequest) {
  if (rateLimited(request, "contact", 5, 10 * 60_000))
    return NextResponse.json({ error: "Troppe richieste, riprova tra qualche minuto." }, { status: 429 })
  try {
    const body = await request.json()
    const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "")
    const data = {
      name: text(body.name, 120),
      email: text(body.email, 200),
      phone: text(body.phone, 40),
      company: text(body.company, 160),
      service: text(body.service_type, 100),
      message: text(body.message, 4000),
    }
    if (!(await verifyRecaptcha(body.recaptchaToken)))
      return NextResponse.json({ error: "Verifica di sicurezza non riuscita" }, { status: 400 })
    if (!data.name || !data.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
      return NextResponse.json({ error: "Nome, email e messaggio sono obbligatori" }, { status: 400 })

    await ensureSchema()
    await sql`INSERT INTO contacts (name, email, phone, company, service_type, message, status, created_at)
      VALUES (${data.name}, ${data.email}, ${data.phone || null}, ${data.company || null}, ${data.service || null}, ${data.message}, 'pending', NOW())`
    const lang = asLang(body.lang)
    await Promise.all([
      notifyOwner(ownerNewContact(data, lang), data.email),
      sendMail(data.email, contactReceived(data.name, lang, `${siteUrl()}/appointments`)),
    ])
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Errore modulo contatti:", error)
    return NextResponse.json({ error: "Errore interno" }, { status: 500 })
  }
}
