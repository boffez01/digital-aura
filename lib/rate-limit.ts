import type { NextRequest } from "next/server"

/**
 * Limite di richieste per indirizzo IP, in memoria.
 * Su Vercel ogni istanza ha il suo contatore: ferma gli abusi semplici (script che martellano),
 * non sostituisce un firewall.
 */
const hits = new Map<string, number[]>()

export function rateLimited(request: NextRequest, bucket: string, max: number, windowMs: number) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "sconosciuto"
  const key = `${bucket}:${ip}`
  const now = Date.now()
  const recent = (hits.get(key) || []).filter((t) => now - t < windowMs)
  recent.push(now)
  hits.set(key, recent)
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v[v.length - 1] > windowMs) hits.delete(k)
  return recent.length > max
}
