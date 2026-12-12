import { type NextRequest, NextResponse } from "next/server"

/** Le API admin sono protette da password: il motivo dell'errore si può mostrare. */
export function adminRoute(handler: (request: NextRequest) => Promise<Response>) {
  return async (request: NextRequest) => {
    try {
      return await handler(request)
    } catch (error: any) {
      console.error(`Admin ${request.method} ${request.nextUrl.pathname}:`, error)
      return NextResponse.json({ error: String(error?.message || error).slice(0, 300) }, { status: 500 })
    }
  }
}
