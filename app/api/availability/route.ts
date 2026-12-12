import { type NextRequest, NextResponse } from "next/server"
import { availableSlots } from "@/lib/bookings"

export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json({ slots: await availableSlots(request.nextUrl.searchParams.get("day") || "") })
  } catch (error) {
    console.error("Availability error:", error)
    return NextResponse.json({ error: "Errore" }, { status: 500 })
  }
}
