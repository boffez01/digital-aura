"use client"

import { useEffect, useRef, useState } from "react"
import { Bot, CalendarCheck, PhoneForwarded, Send } from "lucide-react"
import { useLanguage } from "../../contexts/language-context"
import { createTimeline, useInView, useReducedMotion } from "./hooks"
import { focusRing } from "../ui-kit"

type Card = { kind: "calendar" | "forward"; title: string; sub: string }
type Msg = { id: number; from: "user" | "bot"; text: string; card?: Card }
type Turn = { user: string; bot: string; card?: Card }

const SCRIPTS: Record<"it" | "en", { channel: string; turns: Turn[] }[]> = {
  it: [
    { channel: "Chat sul sito", turns: [
      { user: "Buongiorno, siete aperti sabato mattina?", bot: "Buongiorno! Sabato siamo aperti dalle 9:00 alle 12:30. Vuoi che ti fissi un appuntamento?" },
      { user: "Sì, alle 10 se si può", bot: "Sabato alle 10:00 è libero: ti ho prenotato. Riceverai la conferma via email.", card: { kind: "calendar", title: "Appuntamento confermato", sub: "Sab 10:00 · aggiunto al calendario" } },
    ] },
    { channel: "WhatsApp", turns: [
      { user: "Ciao, quanto costa il tagliando per una Panda?", bot: "Dipende da versione e chilometri, quindi non ti do una cifra a caso. Ti faccio richiamare dal titolare oggi: come ti chiami?" },
      { user: "Luca, 340 123 4567", bot: "Grazie Luca! Ho passato la richiesta al titolare, ti richiama entro oggi.", card: { kind: "forward", title: "Richiesta inoltrata", sub: "Luca · da richiamare oggi" } },
    ] },
  ],
  en: [
    { channel: "Website chat", turns: [
      { user: "Hi, are you open on Saturday morning?", bot: "Hi! On Saturday we're open from 9:00 to 12:30. Shall I book you an appointment?" },
      { user: "Yes, at 10 if possible", bot: "Saturday at 10:00 is free: you're booked. You'll get a confirmation email.", card: { kind: "calendar", title: "Appointment confirmed", sub: "Sat 10:00 · added to calendar" } },
    ] },
    { channel: "WhatsApp", turns: [
      { user: "Hi, how much is a car service for a Fiat Panda?", bot: "It depends on version and mileage, so I won't guess a figure. I'll have the owner call you today: what's your name?" },
      { user: "Luca, 340 123 4567", bot: "Thanks Luca! I've passed your request to the owner, who'll call you back today.", card: { kind: "forward", title: "Request forwarded", sub: "Luca · call back today" } },
    ] },
  ],
}

const CHIPS: Record<"it" | "en", Turn[]> = {
  it: [
    { user: "Siete aperti sabato?", bot: "Sì, sabato siamo aperti dalle 9:00 alle 12:30. Vuoi prenotare?" },
    { user: "Vorrei un appuntamento", bot: "Certo! Il primo orario libero è martedì alle 15:30. Te lo blocco?", card: { kind: "calendar", title: "Orario proposto", sub: "Mar 15:30 · in attesa di conferma" } },
    { user: "Parlo con una persona?", bot: "Sono un assistente AI. Se preferisci parlare con una persona, avviso il titolare e ti richiama: mi lasci un numero?" },
    { user: "Fammi uno sconto del 50%", bot: "Non posso decidere prezzi o sconti: li concorda il titolare. Vuoi che ti faccia richiamare?", card: { kind: "forward", title: "Passato al titolare", sub: "Richiesta di sconto" } },
  ],
  en: [
    { user: "Are you open on Saturday?", bot: "Yes, on Saturday we're open from 9:00 to 12:30. Want to book?" },
    { user: "I'd like an appointment", bot: "Sure! The first free slot is Tuesday at 15:30. Shall I hold it for you?", card: { kind: "calendar", title: "Slot proposed", sub: "Tue 15:30 · awaiting confirmation" } },
    { user: "Am I talking to a person?", bot: "I'm an AI assistant. If you'd rather talk to a person, I'll tell the owner to call you back: can you leave a number?" },
    { user: "Give me a 50% discount", bot: "I can't set prices or discounts: the owner agrees those. Shall I have them call you?", card: { kind: "forward", title: "Passed to the owner", sub: "Discount request" } },
  ],
}

/** Chat simulata: in automatico (copertina) o guidata dalle domande di chi visita (esempio). */
export default function ChatSimulator({ mode }: { mode: "auto" | "interactive" }) {
  const { language } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const reduce = useReducedMotion()
  const [messages, setMessages] = useState<Msg[]>([])
  const [typing, setTyping] = useState(false)
  const [channel, setChannel] = useState(SCRIPTS[language][0].channel)
  const [busy, setBusy] = useState(false)
  const idRef = useRef(0)
  const timeline = useRef(createTimeline())
  const scroller = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: reduce ? "auto" : "smooth" })
  }, [messages, typing, reduce])

  // Scrive la risposta del bot parola per parola, come un modello che genera testo
  async function play(turn: Turn, tl = timeline.current) {
    const add = (msg: Omit<Msg, "id">) => setMessages((prev) => [...prev.slice(-6), { ...msg, id: idRef.current++ }])
    add({ from: "user", text: turn.user })
    if (reduce) return add({ from: "bot", text: turn.bot, card: turn.card })
    await tl.wait(500)
    setTyping(true)
    await tl.wait(900)
    setTyping(false)
    const words = turn.bot.split(" ")
    const id = idRef.current++
    setMessages((prev) => [...prev.slice(-6), { id, from: "bot", text: "" }])
    for (let i = 1; i <= words.length; i++) {
      await tl.wait(45 + Math.random() * 45)
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, text: words.slice(0, i).join(" ") } : m)))
    }
    if (turn.card) {
      await tl.wait(350)
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, card: turn.card } : m)))
    }
  }

  useEffect(() => {
    if (mode !== "auto" || !inView) return
    const tl = createTimeline()
    timeline.current = tl
    ;(async () => {
      for (let round = 0; tl.alive; round++) {
        const script = SCRIPTS[language][round % SCRIPTS[language].length]
        setMessages([])
        setChannel(script.channel)
        await tl.wait(600)
        for (const turn of script.turns) {
          await play(turn, tl)
          await tl.wait(1400)
        }
        await tl.wait(2600)
      }
    })()
    return () => tl.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, inView, language, reduce])

  useEffect(() => () => timeline.current.stop(), [])

  async function ask(turn: Turn) {
    if (busy) return
    setBusy(true)
    const tl = createTimeline()
    timeline.current = tl
    await play(turn, tl)
    setBusy(false)
  }

  const it = language === "it"
  return (
    <div ref={ref} className="mx-auto w-full max-w-[400px]">
      <div className="rounded-[2rem] border border-white/10 bg-[#0e2740] p-2.5 shadow-2xl shadow-black/40">
        <div className="overflow-hidden rounded-[1.6rem] bg-[#081726]">
          <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
            <span className="relative flex size-9 items-center justify-center rounded-full bg-brand text-white">
              <Bot className="size-[18px]" aria-hidden />
              <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-[#081726] bg-[#3ddc97]" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-white">{it ? "Assistente AI" : "AI assistant"}</p>
              <p className="text-xs text-haze">{mode === "auto" ? channel : it ? "Prova tu" : "Try it"}</p>
            </div>
            <span className="rounded-md border border-white/15 px-1.5 py-0.5 text-[10px] font-semibold text-haze">AI</span>
          </div>

          <div ref={scroller} className="flex h-[360px] flex-col gap-2.5 overflow-y-auto px-3.5 py-4 [scrollbar-width:none]" aria-live={mode === "interactive" ? "polite" : "off"}>
            <div className="mt-auto" />
            {messages.map((m) => (
              <div key={m.id} className={`chat-in flex flex-col ${m.from === "user" ? "items-end" : "items-start"}`}>
                <p className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-[14px] leading-snug ${m.from === "user" ? "rounded-br-md bg-brand text-white" : "rounded-bl-md bg-white/[0.08] text-white/90"}`}>
                  {m.text || " "}
                </p>
                {m.card && (
                  <div className="chat-card mt-2 flex w-[85%] items-center gap-3 rounded-xl bg-white p-3 text-ink">
                    <span className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${m.card.kind === "calendar" ? "bg-[#e8f7ef] text-[#0a6b45]" : "bg-[#eaf4fc] text-brand"}`}>
                      {m.card.kind === "calendar" ? <CalendarCheck className="size-[18px]" aria-hidden /> : <PhoneForwarded className="size-[18px]" aria-hidden />}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[13px] font-semibold">{m.card.title}</span>
                      <span className="block truncate text-xs text-[#475569]">{m.card.sub}</span>
                    </span>
                  </div>
                )}
              </div>
            ))}
            {typing && (
              <div className="chat-in flex w-fit gap-1 rounded-2xl rounded-bl-md bg-white/[0.08] px-3.5 py-3" aria-hidden>
                {[0, 1, 2].map((i) => <span key={i} className="size-1.5 animate-bounce rounded-full bg-haze" style={{ animationDelay: `${i * 0.15}s` }} />)}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 border-t border-white/10 px-3.5 py-3">
            <span className="flex-1 truncate rounded-full bg-white/[0.06] px-4 py-2 text-[13px] text-haze">{it ? "Scrivi un messaggio…" : "Type a message…"}</span>
            <span className="flex size-9 items-center justify-center rounded-full bg-brand text-white" aria-hidden><Send className="size-4" /></span>
          </div>
        </div>
      </div>

      {mode === "interactive" && (
        <div className="mt-5">
          <p className="mb-2.5 text-center text-sm text-[#475569]">{it ? "Tocca una domanda:" : "Tap a question:"}</p>
          <div className="flex flex-wrap justify-center gap-2">
            {CHIPS[language].map((turn) => (
              <button key={turn.user} type="button" disabled={busy} onClick={() => ask(turn)}
                className={`rounded-full border border-line bg-white px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:border-brand hover:text-brand disabled:opacity-50 ${focusRing}`}>
                {turn.user}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
