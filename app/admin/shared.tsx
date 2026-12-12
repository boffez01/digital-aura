"use client"

import { useEffect, useRef, type ReactNode } from "react"

export type Booking = {
  id: number
  service: string
  day: string
  slot: string
  name: string
  email: string
  phone: string | null
  message: string | null
  status: "pending" | "confirmed" | "done" | "cancelled"
  meet_url: string | null
}

export type Contact = {
  id: number | string
  name: string
  email: string
  phone: string | null
  company: string | null
  service_type: string | null
  message: string | null
  status: string | null
  notes: string | null
  created_at: string | null
}

export type Run = (path: string, method: string, body: unknown, done: string) => Promise<boolean>

export const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A9BD8]"
export const primary = `inline-flex items-center justify-center gap-2 rounded-lg bg-[#08569C] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#06457D] disabled:opacity-50 ${focus}`
export const secondary = `inline-flex items-center justify-center gap-2 rounded-lg border border-[#CBD6E2] bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1F33] hover:bg-[#F4F7FA] ${focus}`
export const danger = `rounded-lg px-3 py-2 text-sm font-semibold text-[#B42318] hover:bg-[#FEF3F2] ${focus}`
export const field = `w-full rounded-lg border border-[#CBD6E2] bg-white px-3 py-2.5 text-base text-[#0B1F33] placeholder:text-[#8494A7] md:text-sm ${focus}`

export const longDate = (day: string) =>
  new Intl.DateTimeFormat("it-IT", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(`${day}T12:00:00Z`))

/** Pannello laterale basato su <dialog>: gestisce da solo Esc e focus. */
export function Drawer({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal()
  }, [])
  return (
    <dialog
      ref={ref}
      {...({ onClose } as object)}
      onClick={(event) => event.target === ref.current && onClose()}
      aria-label={title}
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-dvh w-full max-w-md overscroll-contain bg-white p-0 text-[#0B1F33] shadow-2xl backdrop:bg-[#0B1F33]/40"
    >
      <div className="flex h-full flex-col">
        <header className="flex items-center justify-between gap-3 border-b border-[#DCE4EC] px-6 py-4">
          <h2 className="min-w-0 truncate text-lg font-semibold">{title}</h2>
          <button type="button" onClick={onClose} className={secondary}>Chiudi</button>
        </header>
        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
      </div>
    </dialog>
  )
}
