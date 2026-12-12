import { NextResponse } from "next/server"
import { sql, ensureSchema } from "@/lib/db"
import { adminRoute } from "@/lib/admin-route"

export const dynamic = "force-dynamic"

export const GET = adminRoute(async () => {
  await ensureSchema()
  const rows = await sql`SELECT day FROM blocked_days ORDER BY day`
  return NextResponse.json({ days: rows.map((row) => row.day) })
})

export const POST = adminRoute(async (request) => {
  const { day, blocked } = await request.json()
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return NextResponse.json({ error: "Data non valida" }, { status: 400 })
  await ensureSchema()
  if (blocked) await sql`INSERT INTO blocked_days (day) VALUES (${day}) ON CONFLICT (day) DO NOTHING`
  else await sql`DELETE FROM blocked_days WHERE day = ${day}`
  return NextResponse.json({ success: true })
})
