import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"
import { ensureSchema } from "@/lib/db"
import { notifyOwner } from "@/lib/mail"

const sql = neon(process.env.DATABASE_URL!)

export async function POST(request: NextRequest) {
  try {
    console.log("🚀 Contact API called")

    const body = await request.json()
    
    const { name, email, phone, company, service_type, message, recaptchaToken } = body

    if (!recaptchaToken) {
      console.log("❌ Missing reCAPTCHA token")
      return NextResponse.json({ error: "Verifica reCAPTCHA mancante" }, { status: 400 })
    }

    // Verify reCAPTCHA token with Google
    const verifyUrl = `https://www.google.com/recaptcha/api/siteverify?secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${recaptchaToken}`
    const recaptchaRes = await fetch(verifyUrl, { method: "POST" })
    const recaptchaJson = await recaptchaRes.json()

    console.log("🔒 reCAPTCHA verification:", recaptchaJson)

    if (!recaptchaJson.success || recaptchaJson.score < 0.5) {
      console.error("❌ Bot detected or low score:", recaptchaJson)
      return NextResponse.json({ error: "Verifica di sicurezza fallita" }, { status: 400 })
    }

    // Validation
    if (!name || !email || !message) {
      console.log("❌ Missing required fields")
      return NextResponse.json({ error: "Nome, email e messaggio sono obbligatori" }, { status: 400 })
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      console.log("❌ Invalid email format")
      return NextResponse.json({ error: "Formato email non valido" }, { status: 400 })
    }

    await ensureSchema()
    console.log("💾 Saving to database...")

    // Insert into database
    await sql`
      INSERT INTO contacts (
        name, 
        email, 
        phone, 
        company, 
        service_type, 
        message, 
        status,
        created_at
      )
      VALUES (
        ${name.trim()},
        ${email.trim()},
        ${phone?.trim() || null},
        ${company?.trim() || null},
        ${service_type || null},
        ${message.trim()},
        'pending',
        NOW()
      )
    `

    await notifyOwner(
      `Nuovo contatto: ${name}`,
      `Nome: ${name}\nEmail: ${email}\nTelefono: ${phone || "-"}\nAzienda: ${company || "-"}\nServizio: ${service_type || "-"}\n\n${message}`,
    )

    return NextResponse.json({
      success: true,
      message: "Messaggio inviato con successo!",
    })
  } catch (error) {
    console.error("❌ Contact API Error:", error)
    return NextResponse.json({ error: "Errore interno del server" }, { status: 500 })
  }
}
