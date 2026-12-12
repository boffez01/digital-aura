import { type NextRequest, NextResponse } from "next/server"
import { sql, ensureSchema } from "@/lib/db"
import { calendarFile } from "@/lib/bookings"

/** Link "Aggiungi al calendario" delle email: scarica il file .ics di un appuntamento confermato. */
export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get("token") || ""
  if (!/^[a-f0-9]{48}$/.test(token)) return new NextResponse("Link non valido", { status: 400 })
  await ensureSchema()
  const [booking] = await sql`SELECT id, day, slot, service, meet_url FROM bookings WHERE token = ${token} AND status = 'confirmed'`
  if (!booking) return new NextResponse("Appuntamento non trovato o non più attivo", { status: 404 })
  return new NextResponse(calendarFile(booking as any), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="consulenza-praxis-futura.ics"',
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  })
}
