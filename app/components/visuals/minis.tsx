"use client"

import type { CSSProperties } from "react"
import { CalendarCheck, Check, Database, Heart, Mail, MessageCircle, Sparkles } from "lucide-react"
import { useLanguage } from "../../contexts/language-context"

/* Piccole animazioni per le schede dei servizi: solo CSS, leggere anche su telefono. */
const d = (s: number) => ({ animationDelay: `${s}s` }) as CSSProperties

export function MiniChat() {
  const it = useLanguage().language === "it"
  return (
    <div className="flex h-full flex-col justify-end gap-2 p-4 text-[12.5px]">
      <p className="mini-step ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-brand px-3 py-1.5 text-white" style={d(0)}>{it ? "Siete aperti sabato?" : "Open on Saturday?"}</p>
      <div className="relative h-8">
        <span className="mini-typing absolute left-0 top-0 flex gap-1 rounded-2xl rounded-bl-md bg-white/10 px-3 py-2.5" style={d(0.9)}>
          {[0, 1, 2].map((i) => <span key={i} className="size-1.5 animate-bounce rounded-full bg-haze" style={{ animationDelay: `${i * 0.15}s` }} />)}
        </span>
        <p className="mini-step absolute left-0 top-0 max-w-[85%] rounded-2xl rounded-bl-md bg-white/10 px-3 py-1.5 text-white/90" style={d(2)}>{it ? "Sì, dalle 9 alle 12:30. Ti prenoto?" : "Yes, 9 to 12:30. Shall I book you?"}</p>
      </div>
      <p className="mini-step flex w-fit items-center gap-2 rounded-xl bg-white px-3 py-2 font-semibold text-ink" style={d(3.1)}>
        <CalendarCheck className="size-4 text-[#0a6b45]" aria-hidden /> {it ? "Sab 10:00 prenotato" : "Sat 10:00 booked"}
      </p>
    </div>
  )
}

export function MiniFlow() {
  const nodes = [Mail, Sparkles, Database]
  return (
    <div className="flex h-full items-center justify-center px-6">
      <div className="relative flex w-full max-w-[320px] items-center justify-between">
        <span className="absolute left-6 right-6 top-1/2 h-px -translate-y-1/2 bg-white/15" aria-hidden />
        <span className="mini-packet absolute top-1/2 size-2.5 -translate-y-1/2 rounded-full bg-[#bfeeff] shadow-[0_0_14px_4px_rgba(10,155,216,.8)]" aria-hidden />
        {nodes.map((Icon, i) => (
          <span key={i} className="mini-node relative flex size-12 items-center justify-center rounded-xl border border-white/15 bg-ink-soft text-signal-soft" style={d([0, 0.95, 2.45][i])}>
            <Icon className="size-5" aria-hidden />
            {i === 2 && <span className="mini-check absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-[#3ddc97] text-ink"><Check className="size-3" aria-hidden /></span>}
          </span>
        ))}
      </div>
    </div>
  )
}

export function MiniSite() {
  return (
    <div className="flex h-full items-start justify-center overflow-hidden px-5 pt-5">
      <div className="site-squeeze overflow-hidden rounded-lg bg-[#fffaf3]">
        <div className="flex items-center gap-1 bg-[#0e2740] px-2 py-1.5">
          <span className="size-1.5 rounded-full bg-white/30" /><span className="size-1.5 rounded-full bg-white/30" /><span className="size-1.5 rounded-full bg-white/30" />
        </div>
        <div className="space-y-1.5 p-3">
          <span className="block h-2.5 w-3/5 rounded bg-[#3b2a1a]" />
          <span className="block h-1.5 w-4/5 rounded bg-[#d8c7b3]" />
          <span className="block h-4 w-20 rounded bg-[#b4532a]" />
          <div className="flex flex-wrap gap-1.5 pt-1.5">
            {["from-[#f3d9b1] to-[#d9a066]", "from-[#f6c6c0] to-[#e58f84]", "from-[#f7e3a1] to-[#e3b23c]"].map((c) => (
              <span key={c} className={`h-10 min-w-[72px] flex-1 rounded-md bg-gradient-to-br ${c}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export function MiniSocial() {
  const it = useLanguage().language === "it"
  return (
    <div className="grid h-full grid-cols-[96px_1fr] items-center gap-4 px-5">
      <div className="relative">
        <div className="aspect-[4/5] rounded-lg bg-gradient-to-br from-[#f4b183] via-[#d9734e] to-[#7a2e1f] shadow-lg shadow-black/30" />
        {[0, 1, 2, 3].map((i) => (
          <Heart key={i} className="mini-heart absolute bottom-3 size-4 fill-[#ff4d6d] text-[#ff4d6d]" style={{ left: `${18 + i * 18}%`, ...d(i * 0.55) }} aria-hidden />
        ))}
      </div>
      <div className="min-w-0 space-y-2.5">
        <div className="flex flex-wrap gap-1.5">
          {["Instagram", "Facebook", "TikTok"].map((p, i) => (
            <span key={p} className="mini-chip rounded-full border border-white/15 px-2 py-0.5 text-[11px] text-haze" style={d(i * 0.6)}>{p}</span>
          ))}
        </div>
        <svg viewBox="0 0 120 40" preserveAspectRatio="none" className="h-10 w-full max-w-[220px] overflow-visible" aria-hidden>
          <path d="M2 36 C 20 34, 28 28, 40 27 S 62 22, 72 16 S 96 8, 118 4" fill="none" stroke="#0a9bd8" strokeWidth="2.5" strokeLinecap="round" className="mini-line" pathLength={1} vectorEffect="non-scaling-stroke" />
        </svg>
        <p className="flex items-center gap-1.5 text-[11.5px] text-haze"><MessageCircle className="size-3.5 text-signal-soft" aria-hidden />{it ? "Inserzione attiva nella tua zona" : "Ad running in your area"}</p>
      </div>
    </div>
  )
}
