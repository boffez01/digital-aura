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
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-white p-6 text-center text-gray-900">
      <h1 className="text-2xl font-bold">Annulla appuntamento / Cancel appointment</h1>
      {state === "ok" ? (
        <p>Appuntamento annullato. / Appointment cancelled.</p>
      ) : (
        <button onClick={cancel} disabled={state === "sending"} className="rounded-lg bg-gray-900 px-5 py-3 font-semibold text-white">
          Conferma annullamento / Confirm
        </button>
      )}
      {state === "error" && <p className="text-red-700">Link non valido o già annullato. / Invalid or already cancelled.</p>}
    </main>
  )
}
