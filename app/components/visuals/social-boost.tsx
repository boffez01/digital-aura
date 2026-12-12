"use client"

import { useEffect, useRef, useState } from "react"
import { Bookmark, Check, Heart, Megaphone, MessageCircle, Send } from "lucide-react"
import { useLanguage } from "../../contexts/language-context"
import { createTimeline, useInView, useReducedMotion } from "./hooks"

const PLATFORMS = ["Instagram", "Facebook", "TikTok"]
const LIKES = 248
const REACH = 18240

/** Il lavoro di un social media manager in 10 secondi: post pubblicato, like, commenti, inserzione, messaggi. */
export default function SocialBoost() {
  const { language } = useLanguage()
  const it = language === "it"
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const reduce = useReducedMotion()
  const [round, setRound] = useState(0)
  const [lit, setLit] = useState(0)
  const [likes, setLikes] = useState(0)
  const [reach, setReach] = useState(0)
  const [ad, setAd] = useState(false)
  const [comments, setComments] = useState(0)
  const [reply, setReply] = useState(0) // 0 nessun messaggio, 1 richiesta arrivata, 2 risposta inviata
  const [hearts, setHearts] = useState<number[]>([])

  useEffect(() => {
    if (reduce) { setLit(3); setLikes(LIKES); setReach(REACH); setAd(true); setComments(2); setReply(2); return }
    if (!inView) return
    const tl = createTimeline()
    const tween = async (set: (n: number) => void, to: number, ms: number) => {
      const start = performance.now()
      while (tl.alive) {
        const t = Math.min(1, (performance.now() - start) / ms)
        set(Math.round(to * (1 - Math.pow(1 - t, 3))))
        if (t >= 1) return
        await tl.wait(40)
      }
    }
    ;(async () => {
      while (tl.alive) {
        setRound((r) => r + 1); setLit(0); setLikes(0); setReach(0); setAd(false); setComments(0); setReply(0); setHearts([])
        await tl.wait(700)
        for (let i = 1; i <= 3; i++) { setLit(i); await tl.wait(420) }
        let h = 0
        const spawn = async () => { for (let i = 0; i < 9 && tl.alive; i++) { setHearts((p) => [...p.slice(-6), h++]); await tl.wait(380) } }
        spawn()
        tween(setLikes, LIKES, 3800)
        await tl.wait(900); setComments(1)
        await tl.wait(700); setAd(true); tween(setReach, REACH, 4800)
        await tl.wait(700); setComments(2)
        await tl.wait(1000); setReply(1)
        await tl.wait(1300); setReply(2)
        await tl.wait(4200)
      }
    })()
    return () => tl.stop()
  }, [inView, reduce])

  const fmt = (n: number) => n.toLocaleString(it ? "it-IT" : "en-GB")
  const card = "rounded-xl border border-white/10 bg-white/[0.04] p-3.5 backdrop-blur-sm"

  return (
    <div ref={ref} className="mx-auto grid w-full max-w-[540px] grid-cols-1 gap-3 sm:grid-cols-[236px_1fr]">
      {/* Telefono con il post */}
      <div className="mx-auto w-full max-w-[260px] rounded-[1.7rem] border border-white/10 bg-[#0e2740] p-2 shadow-2xl shadow-black/40">
        <div key={round} className="showcase-in overflow-hidden rounded-[1.35rem] bg-[#081726]">
          <div className="flex items-center gap-2 px-3 py-2.5">
            <span className="flex size-7 items-center justify-center rounded-full bg-gradient-to-br from-[#f9a03f] via-[#e1306c] to-[#833ab4] p-[2px]">
              <span className="flex size-full items-center justify-center rounded-full bg-[#081726] text-[9px] font-bold text-white">OL</span>
            </span>
            <div className="min-w-0 leading-tight">
              <p className="text-[12px] font-semibold text-white">osteria.lume</p>
              <p className={`text-[10.5px] transition-colors ${ad ? "text-signal-soft" : "text-haze"}`}>{ad ? (it ? "Sponsorizzato" : "Sponsored") : "Brescia"}</p>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-[#3b2417] via-[#7a3b22] to-[#c4703c]">
            <div className="absolute left-1/2 top-1/2 aspect-square w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f3ece2] shadow-[0_18px_40px_rgba(0,0,0,.45)]">
              <div className="absolute inset-[16%] rounded-full bg-[radial-gradient(circle_at_40%_35%,#f7d58b,#e0a040_45%,#b5651d)]" />
              <div className="absolute left-[30%] top-[26%] size-[14%] rounded-full bg-[#5c8a3a]" />
              <div className="absolute left-[56%] top-[48%] size-[10%] rounded-full bg-[#5c8a3a]" />
            </div>
            {hearts.map((h) => (
              <Heart key={h} className="mini-heart absolute bottom-4 size-5 fill-[#ff4d6d] text-[#ff4d6d] [animation-iteration-count:1]" style={{ left: `${55 + ((h * 37) % 35)}%` }} aria-hidden />
            ))}
          </div>
          <div className="space-y-1.5 px-3 py-2.5">
            <div className="flex items-center gap-3 text-white">
              <Heart className={`size-[18px] transition-colors ${likes > 0 ? "fill-[#ff4d6d] text-[#ff4d6d]" : ""}`} aria-hidden />
              <MessageCircle className="size-[18px]" aria-hidden /><Send className="size-[18px]" aria-hidden />
              <Bookmark className="ml-auto size-[18px]" aria-hidden />
            </div>
            <p className="text-[12px] font-semibold tabular-nums text-white">{fmt(likes)} {it ? "Mi piace" : "likes"}</p>
            <p className="line-clamp-2 text-[11.5px] leading-snug text-white/80"><span className="font-semibold text-white">osteria.lume</span> {it ? "Il risotto della settimana è arrivato 🍂 Prenota dal link in bio." : "This week's risotto is here 🍂 Book from the link in bio."}</p>
            <div className="min-h-[52px] space-y-1 text-[11.5px] leading-snug">
              {comments >= 1 && <p className="chat-in text-white/80"><span className="font-semibold text-white">giulia.b</span> {it ? "Siete aperti a pranzo?" : "Are you open for lunch?"}</p>}
              {comments >= 2 && <p className="chat-in text-white/80"><span className="font-semibold text-white">osteria.lume</span> {it ? "Sì, dalle 12 alle 14:30! Ti teniamo un tavolo?" : "Yes, 12 to 2:30pm! Shall we save you a table?"}</p>}
            </div>
          </div>
        </div>
      </div>

      {/* Cosa succede dietro le quinte */}
      <div className="flex flex-col gap-3">
        <div className={card}>
          <p className="text-[12px] text-haze">{it ? "Pubblicato su" : "Published on"}</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {PLATFORMS.map((p, i) => (
              <span key={p} className={`flex items-center gap-1 rounded-full border px-2.5 py-1 text-[12px] transition-all duration-500 ${i < lit ? "border-signal/60 bg-signal/15 text-white" : "border-white/10 text-haze/70"}`}>
                {i < lit && <Check className="size-3 text-[#3ddc97]" aria-hidden />}{p}
              </span>
            ))}
          </div>
        </div>
        <div className={card}>
          <p className="flex items-center gap-1.5 text-[12px] text-haze"><Megaphone className="size-3.5 text-signal-soft" aria-hidden />{it ? "Inserzione · Brescia e dintorni" : "Ad · Brescia area"}</p>
          <p className="mt-1 font-display text-2xl font-bold tabular-nums text-white">{fmt(reach)}</p>
          <p className="text-[11px] text-haze">{it ? "persone raggiunte" : "people reached"}</p>
          <svg viewBox="0 0 200 50" preserveAspectRatio="none" className="mt-2 h-12 w-full overflow-visible" aria-hidden>
            <defs><linearGradient id="sb-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#0a9bd8" stopOpacity=".35" /><stop offset="1" stopColor="#0a9bd8" stopOpacity="0" /></linearGradient></defs>
            <path d="M0 48 C 30 46, 45 40, 65 38 S 100 30, 120 22 S 165 10, 200 4 L 200 50 L 0 50 Z" fill="url(#sb-fill)" style={{ opacity: reach / REACH }} />
            <path d="M0 48 C 30 46, 45 40, 65 38 S 100 30, 120 22 S 165 10, 200 4" fill="none" stroke="#6fd0f5" strokeWidth="2.5" strokeLinecap="round" pathLength={1} vectorEffect="non-scaling-stroke"
              style={{ strokeDasharray: 1, strokeDashoffset: 1 - reach / REACH }} />
          </svg>
        </div>
        <div className={`${card} hidden sm:block`}>
          <p className="text-[12px] text-haze">{it ? "Messaggi" : "Messages"}</p>
          <p className={`mt-1.5 text-[12.5px] transition-opacity duration-500 ${reply ? "text-white opacity-100" : "opacity-0"}`}>{it ? "«Tavolo per 4, sabato sera?»" : "“Table for 4, Saturday night?”"}</p>
          <p className={`mt-1 flex items-center gap-1.5 text-[12px] font-semibold transition-opacity duration-500 ${reply === 2 ? "text-[#3ddc97] opacity-100" : "opacity-0"}`}>
            <Check className="size-3.5" aria-hidden />{it ? "Risposta inviata" : "Reply sent"}
          </p>
        </div>
        <p className="px-1 text-[11px] text-haze/80">{it ? "Simulazione con dati di esempio" : "Simulation with sample data"}</p>
      </div>
    </div>
  )
}
