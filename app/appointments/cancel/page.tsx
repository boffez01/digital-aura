"use client"

import { useState } from "react"

export default function CancelPage() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle")

  async function cancel() {
    setState("sending")
    const token = new URLSearchParams(window.location.search).get("token")
    const response = await fetch("/api/bookings/cancel", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    })
    setState(response.ok ? "ok" : "error")
  }

  return (
    <main id="main" className="flex min-h-screen items-center justify-center bg-[#0B1F33] p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center text-[#0B1F33]">
        <h1 className="text-balance text-2xl font-bold">Annulla appuntamento</h1>
        <p className="mt-1 text-[#64748B]">Cancel appointment</p>
        {state === "ok" ? (
          <p role="status" className="mt-6 font-semibold">Appuntamento annullato. / Appointment cancelled.</p>
        ) : (
          <button onClick={cancel} disabled={state === "sending"} className="mt-6 w-full rounded-lg bg-[#B42318] px-5 py-3 font-semibold text-white hover:bg-[#912018] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A9BD8] disabled:opacity-50">
            Conferma annullamento / Confirm
          </button>
        )}
        {state === "error" && <p role="alert" className="mt-4 text-sm text-[#B42318]">Link non valido o già annullato. / Invalid or already cancelled.</p>}
      </div>
    </main>
  )
}
