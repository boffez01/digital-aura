"use client"

import { useEffect, useRef, useState } from "react"
import { Check, RefreshCw, Sparkles } from "lucide-react"
import { useLanguage } from "../../contexts/language-context"
import { createTimeline, useInView, useReducedMotion } from "./hooks"
import { focusRing } from "../ui-kit"

type Topic = { label: string; drafts: string[]; tags: string; day: number; time: string }
const TOPICS: Record<"it" | "en", Topic[]> = {
  it: [
    { label: "Nuovo prodotto", day: 0, time: "9:30", tags: "#forno #paneartigianale #brescia",
      drafts: ["Da lunedì trovi il nuovo pane ai cereali antichi 🌾 Impastato la sera, sfornato alle 7:00. Prenotalo con un messaggio e lo trovi pronto.",
        "Novità sul bancone: pane ai cereali antichi, crosta croccante e mollica profumata. Scrivici entro le 18 e te lo teniamo da parte."] },
    { label: "Consiglio utile", day: 2, time: "12:00", tags: "#consigli #pane #zerospreco",
      drafts: ["Come conservare il pane fresco? Avvolgilo in un panno di cotone, mai in frigo: resta morbido fino a due giorni.",
        "Il pane di ieri non si butta: tostato con un filo d'olio diventa la base perfetta per una bruschetta."] },
    { label: "Dietro le quinte", day: 4, time: "18:00", tags: "#dietrolequinte #forno #artigiani",
      drafts: ["Ore 4:30: il forno si accende. Ecco cosa succede prima che tu entri in negozio 👇",
        "Mentre la città dorme, noi impastiamo. Una mattina in laboratorio, in 30 secondi."] },
  ],
  en: [
    { label: "New product", day: 0, time: "9:30", tags: "#bakery #craftbread #brescia",
      drafts: ["From Monday: our new ancient-grain loaf 🌾 Mixed in the evening, baked at 7am. Message us to reserve one.",
        "New on the counter: ancient-grain bread, crisp crust and fragrant crumb. Message us by 6pm and we'll set one aside."] },
    { label: "Useful tip", day: 2, time: "12:00", tags: "#tips #bread #zerowaste",
      drafts: ["How to keep bread fresh? Wrap it in a cotton cloth, never in the fridge: it stays soft for two days.",
        "Don't throw away yesterday's bread: toasted with a drizzle of oil it makes the perfect bruschetta."] },
    { label: "Behind the scenes", day: 4, time: "18:00", tags: "#behindthescenes #bakery #craft",
      drafts: ["4:30am: the oven goes on. Here's what happens before you walk into the shop 👇",
        "While the city sleeps, we knead. A morning in the bakery, in 30 seconds."] },
  ],
}
const DAYS = { it: ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"], en: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] }
type Phase = "pick" | "writing" | "review" | "approved"

/** Dal tema al post programmato: l'AI scrive la bozza, la persona approva. */
export default function ContentComposer({ mode }: { mode: "auto" | "interactive" }) {
  const { language } = useLanguage()
  const it = language === "it"
  const topics = TOPICS[language]
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const reduce = useReducedMotion()
  const [topic, setTopic] = useState<number | null>(mode === "auto" ? 0 : null)
  const [variant, setVariant] = useState(0)
  const [text, setText] = useState("")
  const [phase, setPhase] = useState<Phase>(mode === "auto" ? "writing" : "pick")
  const [scheduled, setScheduled] = useState<Record<number, string>>({})
  const [flying, setFlying] = useState(false)
  const [pressing, setPressing] = useState(false)
  const timeline = useRef(createTimeline())

  async function write(t: number, v: number, tl = timeline.current) {
    setPhase("writing")
    setText("")
    const full = topics[t].drafts[v]
    if (reduce) { setText(full); setPhase("review"); return }
    await tl.wait(500)
    for (let i = 1; i <= full.length; i += 2) {
      await tl.wait(16)
      setText(full.slice(0, i))
    }
    setText(full)
    setPhase("review")
  }

  async function approve(t: number, tl = timeline.current) {
    setPhase("approved")
    await tl.wait(reduce ? 0 : 700)
    setFlying(true)
    await tl.wait(reduce ? 0 : 550)
    setScheduled((prev) => ({ ...prev, [topics[t].day]: topics[t].time }))
    setFlying(false)
  }

  // Modalità automatica (copertina): scrive, attende l'approvazione simulata e programma
  useEffect(() => {
    if (mode !== "auto" || !inView) return
    const tl = createTimeline()
    timeline.current = tl
    ;(async () => {
      for (let round = 0; tl.alive; round++) {
        const t = round % topics.length
        if (t === 0) setScheduled({})
        setTopic(t); setVariant(0)
        await write(t, 0, tl)
        await tl.wait(1300)
        setPressing(true); await tl.wait(350); setPressing(false)
        await approve(t, tl)
        await tl.wait(1200)
      }
    })()
    return () => tl.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, inView, language, reduce])

  useEffect(() => () => timeline.current.stop(), [])
  useEffect(() => { if (mode === "interactive") { setTopic(null); setPhase("pick"); setText(""); setScheduled({}) } }, [language, mode])

  function start(t: number, v = 0) {
    timeline.current.stop()
    const tl = createTimeline()
    timeline.current = tl
    setTopic(t); setVariant(v)
    write(t, v, tl)
  }

  const status = phase === "writing" ? (it ? "L'AI sta scrivendo…" : "AI is writing…") : phase === "review" ? (it ? "In attesa della tua approvazione" : "Waiting for your approval")
    : phase === "approved" && topic !== null ? `${it ? "Approvato · programmato" : "Approved · scheduled"} ${DAYS[language][topics[topic].day]} ${topics[topic].time}` : ""
  const interactive = mode === "interactive"

  return (
    <div ref={ref} className="mx-auto w-full max-w-[480px] rounded-2xl border border-white/10 bg-[#0a1b2d] p-4 shadow-2xl shadow-black/40">
      <div className="grid grid-cols-7 gap-1.5" aria-label={it ? "Calendario della settimana" : "Week calendar"}>
        {DAYS[language].map((d, i) => (
          <div key={d} className="rounded-lg bg-white/[0.04] px-1 py-2 text-center">
            <p className="text-[11px] text-haze">{d}</p>
            <div className="mt-1.5 flex h-6 items-center justify-center">
              {scheduled[i] && <span className="chat-card rounded-md bg-signal px-1.5 py-0.5 text-[10px] font-bold text-ink">{scheduled[i]}</span>}
            </div>
          </div>
        ))}
      </div>

      {interactive && (
        <div className="mt-4">
          <p className="mb-2 text-sm text-haze">{it ? "1. Scegli di cosa parlare" : "1. Pick a topic"}</p>
          <div className="flex flex-wrap gap-2">
            {topics.map((t, i) => (
              <button key={t.label} type="button" onClick={() => start(i)} aria-pressed={topic === i}
                className={`rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${focusRing} ${topic === i ? "border-signal bg-signal text-ink" : "border-white/20 text-white hover:border-signal-soft"}`}>
                {t.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className={`mt-4 rounded-xl bg-white p-4 text-ink ${flying ? "to-slot" : phase === "writing" && text === "" ? "chat-in" : ""}`}>
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-[#e9c48f] to-[#8f5427] text-[11px] font-bold text-white">FA</span>
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-semibold">Forno Aurora</p>
            <p className="flex items-center gap-1 text-xs text-[#475569]"><Sparkles className="size-3 text-brand" aria-hidden />{it ? "Bozza generata con l'AI" : "AI-generated draft"}</p>
          </div>
        </div>
        <p className="mt-3 min-h-[4.5em] text-[14px] leading-relaxed" aria-live={interactive ? "polite" : "off"}>
          {topic === null ? <span className="text-[#64748b]">{it ? "Qui comparirà la bozza del post." : "The post draft will appear here."}</span> : text}
          {phase === "writing" && <span className="ml-px inline-block h-4 w-px animate-pulse bg-ink align-middle" />}
        </p>
        {topic !== null && phase !== "writing" && <p className="mt-1 text-[13px] text-brand">{topics[topic].tags}</p>}
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-line pt-3">
          <span className={`min-w-0 truncate text-xs font-medium ${phase === "approved" ? "text-[#0a6b45]" : "text-[#475569]"}`}>
            {interactive && phase === "pick" ? (it ? "2. Poi approva o rigenera" : "2. Then approve or regenerate") : status}
          </span>
          <div className="flex shrink-0 gap-1.5">
            <button type="button" disabled={interactive && phase !== "review"} onClick={() => topic !== null && start(topic, (variant + 1) % 2)}
              className={`inline-flex items-center gap-1 rounded-md border border-line px-2.5 py-1.5 text-xs font-semibold disabled:opacity-40 ${focusRing}`}>
              <RefreshCw className="size-3.5" aria-hidden /> {it ? "Rigenera" : "Regenerate"}
            </button>
            <button type="button" disabled={interactive && phase !== "review"} onClick={() => topic !== null && approve(topic)}
              className={`inline-flex items-center gap-1 rounded-md bg-brand px-2.5 py-1.5 text-xs font-semibold text-white transition-transform disabled:opacity-60 ${pressing ? "scale-90" : ""} ${phase === "review" && !interactive ? "ring-2 ring-signal ring-offset-1" : ""} ${focusRing}`}>
              <Check className="size-3.5" aria-hidden /> {it ? "Approva" : "Approve"}
            </button>
          </div>
        </div>
      </div>
      {!interactive && <p className="mt-3 text-center text-xs text-haze">{it ? "Niente viene pubblicato senza la tua approvazione." : "Nothing is published without your approval."}</p>}
    </div>
  )
}
