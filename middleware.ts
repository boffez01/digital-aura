import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const PROTECTED = ["/admin", "/api/admin", "/api/notifications"]

function isAuthorized(request: NextRequest) {
  const password = process.env.ADMIN_PASSWORD
  if (!password) return false
  return request.headers.get("authorization") === `Basic ${btoa(`admin:${password}`)}`
}

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname.toLowerCase()
  if (PROTECTED.some((p) => path === p || path.startsWith(`${p}/`)) && !isAuthorized(request)) {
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
