import { NextResponse } from "next/server"
import { sql, ensureSchema } from "@/lib/db"
import { adminRoute } from "@/lib/admin-route"

export const dynamic = "force-dynamic"

export const GET = adminRoute(async () => {
  await ensureSchema()
  const contacts = await sql`SELECT id, name, email, phone, company, service_type, message, status, notes, created_at
    FROM contacts ORDER BY created_at DESC LIMIT 500`
  return NextResponse.json({ contacts })
})

export const POST = adminRoute(async (request) => {
  const { name, email, phone, company, notes } = await request.json()
  if (!name || !email) return NextResponse.json({ error: "Nome ed email obbligatori" }, { status: 400 })
  await ensureSchema()
  await sql`INSERT INTO contacts (name, email, phone, company, message, status, notes, created_at)
    VALUES (${name}, ${email}, ${phone || null}, ${company || null}, 'Inserito a mano', 'pending', ${notes || null}, NOW())`
  return NextResponse.json({ success: true })
})

export const PATCH = adminRoute(async (request) => {
  const { id, status, notes } = await request.json()
  await ensureSchema()
  await sql`UPDATE contacts SET status = COALESCE(${status ?? null}, status), notes = COALESCE(${notes ?? null}, notes)
    WHERE id::text = ${String(id)}`
  return NextResponse.json({ success: true })
})

export const DELETE = adminRoute(async (request) => {
  const { id } = await request.json()
  await ensureSchema()
  await sql`DELETE FROM contacts WHERE id::text = ${String(id)}`
  return NextResponse.json({ success: true })
})
