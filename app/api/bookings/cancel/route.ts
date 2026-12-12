import { type NextRequest, NextResponse } from "next/server"
import { sql, ensureSchema } from "@/lib/db"
import { notifyOwner } from "@/lib/mail"
import { ownerBookingCancelled, siteUrl } from "@/lib/emails"

export async function POST(request: NextRequest) {
  try {
    const { token } = await request.json()
    if (typeof token !== "string" || token.length < 20) return NextResponse.json({ error: "invalid" }, { status: 400 })
    await ensureSchema()
    const [booking] = await sql`UPDATE bookings SET status = 'cancelled'
      WHERE token = ${token} AND status IN ('pending','confirmed') RETURNING *`
    if (!booking) return NextResponse.json({ error: "not_found" }, { status: 404 })
    await notifyOwner(ownerBookingCancelled(booking as any, `${siteUrl()}/admin`), booking.email)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Cancel error:", error)
    return NextResponse.json({ error: "Errore interno" }, { status: 500 })
  }
}
