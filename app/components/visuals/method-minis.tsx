"use client"

import type { CSSProperties } from "react"
import { Check, Globe, Video } from "lucide-react"
import { useLanguage } from "../../contexts/language-context"

/* Piccole scene per i 4 passaggi di "Come lavoriamo". Solo CSS, ciclo di 7 secondi come le altre mini. */
const d = (s: number) => ({ animationDelay: `${s}s` }) as CSSProperties

export function MiniCall() {
  const it = useLanguage().language === "it"
  return (
    <div className="flex h-full flex-col justify-center gap-2.5 px-4">
      <div className="flex items-center justify-between text-[11px] text-haze">
        <span className="flex items-center gap-1.5"><Video className="size-3.5 text-signal-soft" />{it ? "Videochiamata · 30 min" : "Video call · 30 min"}</span>
        <span className="rounded-full bg-[#3ddc97]/15 px-2 py-0.5 font-semibold text-[#3ddc97]">{it ? "Gratis" : "Free"}</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {[["TU", it ? "Tu" : "You"], ["PF", "Praxis Futura"]].map(([ini, name], i) => (
          <div key={ini} className="relative flex h-[62px] flex-col items-center justify-center rounded-lg bg-white/[0.06] ring-1 ring-white/10">
            <span className={`flex size-7 items-center justify-center rounded-full text-[10px] font-bold ${i ? "bg-brand text-white" : "bg-[#f3d9b1] text-[#3b2417]"}`}>{ini}</span>
            <span className="mt-1 text-[10px] text-haze">{name}</span>
            {i === 0 && (
              <span className="absolute bottom-1.5 right-2 flex h-3 items-end gap-[2px]">
                {[0, 1, 2, 3].map((b) => <span key={b} className="mini-bar w-[3px] rounded-full bg-signal-soft" style={d(b * 0.15)} />)}
              </span>
            )}
          </div>
        ))}
      </div>
      <p className="mini-step w-fit rounded-xl rounded-bl-sm bg-white/10 px-2.5 py-1.5 text-[11.5px] text-white/90" style={d(0.6)}>
        {it ? "«Dove perdi più tempo?»" : "“Where do you lose the most time?”"}
      </p>
    </div>
  )
}

export function MiniProposal() {
  const it = useLanguage().language === "it"
  const rows = it ? ["Cosa faremo", "Tempi", "Prezzo finale"] : ["What we'll do", "Timing", "Final price"]
  return (
    <div className="flex h-full items-center justify-center px-4">
      <div className="relative w-full max-w-[220px] -rotate-2 rounded-lg bg-white p-3 shadow-xl shadow-black/40">
        <p className="font-display text-[12px] font-bold text-ink">{it ? "Proposta" : "Proposal"}</p>
        <ul className="mt-1.5 space-y-1.5">
          {rows.map((r, i) => (
            <li key={r} className="flex items-center gap-2 text-[11px] text-[#334155]">
              <span className="mini-step flex size-3.5 items-center justify-center rounded-full bg-[#e3f6ee] text-[#0a6b45]" style={d(0.4 + i * 0.6)}><Check className="size-2.5" /></span>
              {r}<span className="ml-auto h-1 w-8 rounded bg-[#e2e8f0]" />
            </li>
          ))}
        </ul>
        <svg viewBox="0 0 120 24" className="mt-1.5 h-5 w-24" aria-hidden>
          <path d="M3 17 C 12 4, 18 4, 20 14 S 30 22, 36 10 S 48 2, 50 14 C 52 20, 60 18, 66 12 S 80 8, 86 14 L 116 12" fill="none" stroke="#08569c" strokeWidth="1.8" strokeLinecap="round" pathLength={1} className="mini-sign" />
        </svg>
        <span className="mini-stamp absolute -right-2 bottom-3 rotate-[-10deg] rounded border-2 border-[#0a6b45] px-1.5 py-0.5 text-[10px] font-bold text-[#0a6b45]" style={d(2.9)}>
          {it ? "APPROVATA" : "APPROVED"}
        </span>
      </div>
    </div>
  )
}

export function MiniBuild() {
  const it = useLanguage().language === "it"
  const lines = it ? ["prenotazioni", "email di conferma", "prova da telefono"] : ["bookings", "confirmation email", "phone test"]
  return (
    <div className="flex h-full items-center justify-center px-4">
      <div className="w-full max-w-[230px] rounded-lg bg-[#06121f] p-3 font-mono text-[11px] ring-1 ring-white/10">
        <p className="text-haze"><span className="text-signal-soft">$</span> {it ? "prova tutto" : "test all"}</p>
        {lines.map((l, i) => (
          <p key={l} className="mini-step mt-1 text-[#3ddc97]" style={d(0.5 + i * 0.7)}>✓ <span className="text-white/85">{l}</span></p>
        ))}
        <div className="mt-2.5 flex items-center gap-2">
          <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
            <span className="mini-fill absolute inset-0 origin-left rounded-full bg-gradient-to-r from-brand to-signal" />
          </span>
          <span className="mini-step text-[10px] text-[#3ddc97]" style={d(2.7)}>{it ? "pronto" : "ready"}</span>
        </div>
      </div>
    </div>
  )
}

export function MiniLaunch() {
  const it = useLanguage().language === "it"
  return (
    <div className="flex h-full flex-col justify-center gap-2 px-4">
      <div className="flex items-center gap-2 rounded-lg bg-white/[0.07] px-2.5 py-1.5 ring-1 ring-white/10">
        <Globe className="size-3.5 text-haze" />
        <span className="truncate text-[11px] text-white/85">www.tuaazienda.it</span>
        <span className="ml-auto flex items-center gap-1.5 text-[10.5px] font-semibold text-[#3ddc97]">
          <span className="relative flex size-2"><span className="absolute inset-0 animate-ping rounded-full bg-[#3ddc97] opacity-70" /><span className="relative size-2 rounded-full bg-[#3ddc97]" /></span>
          Online
        </span>
      </div>
      <p className="mini-step ml-auto max-w-[88%] rounded-xl rounded-br-sm bg-brand px-2.5 py-1.5 text-[11.5px] text-white" style={d(0.6)}>
        {it ? "Possiamo cambiare l'orario di sabato?" : "Can we change Saturday's hours?"}
      </p>
      <p className="mini-step flex w-fit items-center gap-1.5 rounded-xl rounded-bl-sm bg-white/10 px-2.5 py-1.5 text-[11.5px] text-white/90" style={d(1.9)}>
        <Check className="size-3.5 text-[#3ddc97]" />{it ? "Fatto, è già online" : "Done, it's live"}
      </p>
    </div>
  )
}
