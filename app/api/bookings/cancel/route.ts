import { type NextRequest, NextResponse } from "next/server"
import { sql, ensureSchema } from "@/lib/db"
import { italianDate } from "@/lib/bookings"
import { notifyOwner } from "@/lib/mail"

export async function POST(request: NextRequest) {
  try {
    const { token } = await request.json()
    if (typeof token !== "string" || token.length < 20) return NextResponse.json({ error: "invalid" }, { status: 400 })
    await ensureSchema()
    const [booking] = await sql`UPDATE bookings SET status = 'cancelled'
      WHERE token = ${token} AND status IN ('pending','confirmed') RETURNING name, day, slot`
    if (!booking) return NextResponse.json({ error: "not_found" }, { status: 404 })
    await notifyOwner(`Annullato: ${booking.name}`, `${booking.name} ha annullato il ${italianDate(booking.day)} alle ${booking.slot}.`)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Cancel error:", error)
    return NextResponse.json({ error: "Errore interno" }, { status: 500 })
  }
}
