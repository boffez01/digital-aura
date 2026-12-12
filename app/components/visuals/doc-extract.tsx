"use client"

import { useEffect, useRef, useState } from "react"
import { CheckCircle2, RotateCcw } from "lucide-react"
import { useLanguage } from "../../contexts/language-context"
import { createTimeline, useInView, useReducedMotion } from "./hooks"
import { focusRing } from "../ui-kit"

const FIELDS = {
  it: [
    { label: "Cliente", value: "Rossi Impianti Srl" },
    { label: "Data", value: "12/12/2026" },
    { label: "Lavoro", value: "Rifacimento bagno" },
    { label: "Importo", value: "4.850,00 €" },
  ],
  en: [
    { label: "Customer", value: "Rossi Impianti Srl" },
    { label: "Date", value: "12/12/2026" },
    { label: "Job", value: "Bathroom renovation" },
    { label: "Amount", value: "€4,850.00" },
  ],
}
const OLD_ROWS = [["Bianchi & Figli", "02/12/2026", "Impianto elettrico", "2.300,00 €"], ["Studio Verdi", "05/12/2026", "Tinteggiatura uffici", "1.180,00 €"]]

/** Esempio: un preventivo in PDF viene letto e i dati finiscono da soli nel foglio di calcolo. */
export default function DocExtract() {
  const { language } = useLanguage()
  const it = language === "it"
  const fields = FIELDS[language]
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, 0.4)
  const reduce = useReducedMotion()
  const [step, setStep] = useState(-1) // campo letto (-1 = non iniziato)
  const [typed, setTyped] = useState<string[]>(["", "", "", ""])
  const [scanning, setScanning] = useState(false)
  const [done, setDone] = useState(false)
  const [round, setRound] = useState(0) // 0 = non ancora partito; parte la prima volta che è visibile

  useEffect(() => {
    if (inView && round === 0) setRound(1)
  }, [inView, round])

  useEffect(() => {
    if (round === 0) return
    if (reduce) {
      setStep(3); setTyped(fields.map((f) => f.value)); setDone(true)
      return
    }
    const tl = createTimeline()
    ;(async () => {
      setStep(-1); setTyped(["", "", "", ""]); setDone(false); setScanning(true)
      await tl.wait(500)
      for (let i = 0; i < fields.length; i++) {
        setStep(i)
        await tl.wait(450)
        for (let c = 1; c <= fields[i].value.length; c++) {
          await tl.wait(28)
          setTyped((prev) => prev.map((v, j) => (j === i ? fields[i].value.slice(0, c) : v)))
        }
        await tl.wait(250)
      }
      setScanning(false)
      await tl.wait(300)
      setDone(true)
    })()
    return () => tl.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round, reduce, language])

  return (
    <div ref={ref} className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
      <div className="relative mx-auto w-full max-w-[380px] overflow-hidden rounded-lg bg-white p-6 text-ink shadow-xl shadow-ink/15 ring-1 ring-line">
        {scanning && <span className="absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-signal/25 to-transparent [animation:scan_2.6s_linear_infinite]" aria-hidden />}
        <div className="flex items-start justify-between">
          <p className="font-display text-lg font-bold">Rossi Impianti Srl</p>
          <p className="text-right text-xs text-[#475569]">{it ? "Preventivo n. 0412" : "Quote no. 0412"}<br />12/12/2026</p>
        </div>
        <div className="mt-5 space-y-1.5" aria-hidden>
          <span className="block h-2 w-3/4 rounded bg-[#e2e8f0]" /><span className="block h-2 w-1/2 rounded bg-[#e2e8f0]" />
        </div>
        <dl className="mt-5 space-y-2 text-sm">
          {fields.map((f, i) => (
            <div key={f.label} className={`flex justify-between gap-3 rounded-md px-2 py-1.5 transition-all duration-300 ${step === i ? "bg-signal/15 ring-2 ring-signal" : step > i ? "bg-[#e8f7ef]" : ""}`}>
              <dt className="text-[#475569]">{f.label}</dt>
              <dd className="text-right font-semibold">{f.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5 space-y-1.5" aria-hidden>
          <span className="block h-2 w-full rounded bg-[#e2e8f0]" /><span className="block h-2 w-5/6 rounded bg-[#e2e8f0]" /><span className="block h-2 w-2/3 rounded bg-[#e2e8f0]" />
        </div>
      </div>

      <div className="min-w-0">
        <div className="overflow-hidden rounded-xl border border-line bg-white shadow-xl shadow-ink/10">
          <div className="flex items-center justify-between border-b border-line bg-[#f0f7f3] px-4 py-2.5">
            <p className="text-sm font-semibold text-[#0a6b45]">{it ? "Preventivi 2026" : "Quotes 2026"}</p>
            <p className="text-xs text-[#475569]">{it ? "foglio di calcolo" : "spreadsheet"}</p>
          </div>
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={it ? "Tabella dei preventivi" : "Quotes table"}>
            <table className="w-full min-w-[440px] text-left text-[13px]">
              <thead className="text-xs text-[#475569]">
                <tr>{fields.map((f) => <th key={f.label} className="border-b border-line px-3 py-2 font-semibold">{f.label}</th>)}</tr>
              </thead>
              <tbody>
                {OLD_ROWS.map((row) => (
                  <tr key={row[0]}>{row.map((c) => <td key={c} className="border-b border-line px-3 py-2 text-[#475569]">{c}</td>)}</tr>
                ))}
                <tr className={done ? "cell-flash" : ""}>
                  {typed.map((value, i) => (
                    <td key={i} className={`border-b border-line px-3 py-2 font-semibold ${step === i && !done ? "bg-signal/10" : ""}`}>
                      {value}{step === i && !done && <span className="ml-px inline-block h-3.5 w-px animate-pulse bg-ink align-middle" />}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3" aria-live="polite">
          <p className={`flex items-center gap-2 text-sm font-semibold transition-opacity duration-500 ${done ? "text-[#0a6b45] opacity-100" : "opacity-0"}`}>
            <CheckCircle2 className="size-4" aria-hidden /> {it ? "Riga aggiunta e gestionale aggiornato" : "Row added and system updated"}
          </p>
          <button type="button" onClick={() => setRound((r) => r + 1)} className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-brand hover:bg-mist ${focusRing}`}>
            <RotateCcw className="size-4" aria-hidden /> {it ? "Rivedi l'esempio" : "Replay"}
          </button>
        </div>
      </div>
    </div>
  )
}
