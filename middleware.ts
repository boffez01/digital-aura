import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const PROTECTED = ["/admin", "/api/admin", "/api/notifications"]

/** Confronto che impiega sempre lo stesso tempo, per non dare indizi sulla password. */
function sameText(a: string, b: string) {
  let diff = a.length ^ b.length
  for (let i = 0; i < Math.max(a.length, b.length); i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0)
  return diff === 0
}

function isAuthorized(request: NextRequest) {
  const password = process.env.ADMIN_PASSWORD
  if (!password) return false
  return sameText(request.headers.get("authorization") || "", `Basic ${btoa(`admin:${password}`)}`)
}

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname.toLowerCase()
  if (PROTECTED.some((p) => path === p || path.startsWith(`${p}/`)) && !isAuthorized(request)) {
    // Dopo una password sbagliata si aspetta: rallenta chi prova password a raffica
    if (request.headers.get("authorization")) await new Promise((resolve) => setTimeout(resolve, 1500))
    return new NextResponse("Accesso riservato", {
      status: 401,
      headers: { "WWW-Authenticate": 'Basic realm="Gestionale"' },
    })
  }

  const response = NextResponse.next()

  response.headers.set("X-Frame-Options", "SAMEORIGIN")
  response.headers.set("X-Content-Type-Options", "nosniff")
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin")
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()")

  const pathname = request.nextUrl.pathname
  if (pathname.startsWith("/api/") || pathname === "/") {
    response.headers.set("Vary", "Accept-Language")
  }

  if (
    pathname.startsWith("/_next/static") ||
    pathname.startsWith("/images") ||
    pathname.endsWith(".jpg") ||
    pathname.endsWith(".png") ||
    pathname.endsWith(".svg") ||
    pathname.endsWith(".webp")
  ) {
    response.headers.set("Cache-Control", "public, max-age=31536000, immutable")
  }

  return response
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
}
