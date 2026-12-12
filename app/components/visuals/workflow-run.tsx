"use client"

import { useEffect, useRef, useState, type ComponentType } from "react"
import { Check, Database, FileText, Loader2, Mail, MessageCircle, ShieldCheck, Table2 } from "lucide-react"
import { useLanguage } from "../../contexts/language-context"
import { createTimeline, useInView, useReducedMotion } from "./hooks"

type Step = { icon: ComponentType<{ className?: string }>; it: [string, string]; en: [string, string]; ms: number }
// Le righe con due passaggi girano in parallelo
const ROWS: Step[][] = [
  [{ icon: Mail, it: ["Nuova email con allegato", "preventivo_rossi.pdf"], en: ["New email with attachment", "quote_rossi.pdf"], ms: 500 }],
  [{ icon: FileText, it: ["L'AI legge il documento", "cliente, importo, scadenza"], en: ["AI reads the document", "customer, amount, due date"], ms: 1300 }],
  [{ icon: ShieldCheck, it: ["Controllo dei dati", "importo e P.IVA verificati"], en: ["Data check", "amount and VAT no. verified"], ms: 700 }],
  [
    { icon: Table2, it: ["Foglio Preventivi", "riga aggiunta"], en: ["Quotes sheet", "row added"], ms: 800 },
    { icon: Database, it: ["Gestionale", "cliente aggiornato"], en: ["Management system", "customer updated"], ms: 1100 },
  ],
  [{ icon: MessageCircle, it: ["Avviso su WhatsApp", "«Nuovo preventivo: Rossi»"], en: ["WhatsApp alert", "“New quote: Rossi”"], ms: 600 }],
]
const FLAT = ROWS.flat()
type Status = "idle" | "run" | "done"

export default function WorkflowRun() {
  const { language } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const reduce = useReducedMotion()
  const [status, setStatus] = useState<Status[]>(FLAT.map(() => "idle"))
  const [run, setRun] = useState(127)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    if (reduce) {
      setStatus(FLAT.map(() => "done"))
      setFinished(true)
      return
    }
    if (!inView) return
    const tl = createTimeline()
    const set = (i: number, s: Status) => setStatus((prev) => prev.map((v, j) => (j === i ? s : v)))
    ;(async () => {
      while (tl.alive) {
        setStatus(FLAT.map(() => "idle"))
        setFinished(false)
        setRun((r) => r + 1)
        await tl.wait(700)
        let index = 0
        for (const row of ROWS) {
          const ids = row.map(() => index++)
          ids.forEach((i) => set(i, "run"))
          await Promise.all(ids.map(async (i) => { await tl.wait(FLAT[i].ms); set(i, "done") }))
          await tl.wait(250)
        }
        setFinished(true)
        await tl.wait(3200)
      }
    })()
    return () => tl.stop()
  }, [inView, reduce])

  const it = language === "it"
  let index = 0
  return (
    <div ref={ref} className="mx-auto w-full max-w-[460px] rounded-2xl border border-white/10 bg-[#0a1b2d] shadow-2xl shadow-black/40">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-white">{it ? "Automazione: preventivi in arrivo" : "Automation: incoming quotes"}</p>
          <p className="font-mono text-xs text-haze">{it ? "esecuzione" : "run"} #{run}</p>
        </div>
        <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${finished ? "bg-[#3ddc97]/15 text-[#3ddc97]" : "bg-signal/15 text-signal-soft"}`}>
          {finished ? (it ? "Completata" : "Completed") : it ? "In corso" : "Running"}
        </span>
      </div>
      <ol className="relative space-y-3 bg-[radial-gradient(rgba(169,188,208,0.12)_1px,transparent_1px)] p-4 [background-size:18px_18px]">
        {ROWS.map((row, r) => (
          <li key={r} className="relative">
            {r > 0 && (
              <span className="absolute -top-3 left-1/2 h-3 w-px -translate-x-1/2 bg-white/15" aria-hidden>
                <span className={`block h-full w-full origin-top bg-signal transition-transform duration-300 ${status[index] !== "idle" ? "scale-y-100" : "scale-y-0"}`} />
                {status[index] === "run" && <span className="absolute left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-[#bfeeff] shadow-[0_0_10px_2px_#0a9bd8] [animation:drop_0.35s_ease-in_both]" />}
              </span>
            )}
            <div className={`grid gap-2 ${row.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
              {row.map((step) => {
                const i = index++
                const s = status[i]
                const [title, sub] = step[language]
                return (
                  <div key={title} className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 transition-all duration-300 ${
                    s === "run" ? "border-signal/70 bg-signal/10 shadow-[0_0_24px_rgba(10,155,216,0.25)]" : s === "done" ? "border-white/15 bg-white/[0.05]" : "border-white/10 bg-white/[0.02] opacity-60"}`}>
                    <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors ${s === "done" ? "bg-[#3ddc97]/15 text-[#3ddc97]" : "bg-white/[0.07] text-signal-soft"}`}>
                      {s === "run" ? <Loader2 className="size-4 animate-spin" aria-hidden /> : s === "done" ? <Check className="size-4" aria-hidden /> : <step.icon className="size-4" aria-hidden />}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[13px] font-semibold text-white">{title}</span>
                      <span className="block truncate text-xs text-haze">{s === "done" ? sub : s === "run" ? (it ? "in esecuzione…" : "running…") : it ? "in attesa" : "waiting"}</span>
                    </span>
                  </div>
                )
              })}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
