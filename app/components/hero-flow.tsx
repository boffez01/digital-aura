"use client"

import { useEffect, useRef, useState, type ComponentType } from "react"
import { BarChart3, CalendarCheck, Globe, Mail, MessageCircle, Phone, Receipt, Users } from "lucide-react"
import { useLanguage } from "../contexts/language-context"

/*
 * Simulazione animata di un'automazione: le richieste partono dai canali (sinistra),
 * passano dall'assistente AI (centro) e finiscono negli strumenti (destra).
 * L'animazione gira con requestAnimationFrame scrivendo direttamente sugli SVG,
 * senza ri-renderizzare React a ogni fotogramma.
 */

type Node = { id: string; it: string; en: string; icon: ComponentType<{ className?: string }> }
const SOURCES: Node[] = [
  { id: "sito", it: "Sito web", en: "Website", icon: Globe },
  { id: "whatsapp", it: "WhatsApp", en: "WhatsApp", icon: MessageCircle },
  { id: "telefono", it: "Telefono", en: "Phone", icon: Phone },
  { id: "email", it: "Email", en: "Email", icon: Mail },
]
const OUTPUTS: Node[] = [
  { id: "agenda", it: "Agenda", en: "Calendar", icon: CalendarCheck },
  { id: "crm", it: "CRM", en: "CRM", icon: Users },
  { id: "fatture", it: "Fatture", en: "Invoices", icon: Receipt },
  { id: "report", it: "Report", en: "Reports", icon: BarChart3 },
]

const W = 600
const H = 440
const ROWS = [70, 170, 270, 370]
const CORE = { x: 300, y: 220 }
const LEFT = 64
const RIGHT = 536
const inPath = (y: number) => `M ${LEFT + 30} ${y} C ${LEFT + 120} ${y}, ${CORE.x - 120} ${CORE.y}, ${CORE.x - 50} ${CORE.y}`
const outPath = (y: number) => `M ${CORE.x + 50} ${CORE.y} C ${CORE.x + 120} ${CORE.y}, ${RIGHT - 120} ${y}, ${RIGHT - 30} ${y}`

type Event = { from: number; to: number; it: string; en: string }
const EVENTS: Event[] = [
  { from: 1, to: 0, it: "«Avete posto sabato?» → appuntamento sab 10:30", en: "“Any slot on Saturday?” → booked Sat 10:30" },
  { from: 0, to: 1, it: "richiesta preventivo bagno → contatto creato", en: "bathroom quote request → contact created" },
  { from: 2, to: 0, it: "chiamata persa 19:12 → richiamata lun 9:00", en: "missed call 7:12pm → callback Mon 9:00" },
  { from: 3, to: 2, it: "fattura_0412.pdf → importo letto e registrato", en: "invoice_0412.pdf → amount read and filed" },
  { from: 1, to: 1, it: "«Tempi di consegna?» → risposta inviata", en: "“Delivery times?” → reply sent" },
  { from: 3, to: 3, it: "estratto_conto.csv → report del mese aggiornato", en: "statement.csv → monthly report updated" },
  { from: 0, to: 0, it: "prenotazione online → consulenza mer 15:30", en: "online booking → consultation Wed 3:30pm" },
  { from: 2, to: 1, it: "nuovo cliente al telefono → scheda compilata", en: "new caller → customer record filled in" },
]

type LogLine = { id: number; time: string; route: string; text: string }
const GLOW = 70
const CORE_SEG = 22
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

export default function HeroFlow() {
  const { language } = useLanguage()
  const lang = language
  const rootRef = useRef<HTMLDivElement>(null)
  const tiltRef = useRef<HTMLDivElement>(null)
  const streaks = useRef<Record<string, [SVGPathElement | null, SVGPathElement | null]>>({})
  const nodes = useRef<Record<string, HTMLDivElement | null>>({})
  const [log, setLog] = useState<LogLine[]>([])
  const [focus, setFocus] = useState<string | null>(null)
  const langRef = useRef(lang)
  langRef.current = lang

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const clock = { s: 9 * 3600 + 41 * 60 + 7 }
    let counter = 0
    const stamp = () => {
      clock.s += 9 + ((counter * 37) % 41)
      const h = Math.floor(clock.s / 3600) % 24, m = Math.floor(clock.s / 60) % 60, s = clock.s % 60
      return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":")
    }
    const pushLog = (event: Event) => {
      const id = counter++
      const line = { id, time: stamp(), route: `${SOURCES[event.from].id} → ${OUTPUTS[event.to].id}`, text: event[langRef.current] }
      setLog((prev) => [...prev.slice(-3), line])
    }

    if (reduce) {
      EVENTS.slice(0, 4).forEach(pushLog)
      return
    }

    // Prepara le scie: lunghezza di ogni percorso e scia nascosta all'inizio
    const lengths: Record<string, number> = {}
    for (const [key, [glow, core]] of Object.entries(streaks.current)) {
      const len = glow?.getTotalLength() ?? 0
      lengths[key] = len
      for (const [path, seg] of [[glow, GLOW], [core, CORE_SEG]] as const) {
        if (!path) continue
        path.style.strokeDasharray = `${seg} ${len + seg}`
        path.style.strokeDashoffset = `${seg}`
      }
    }

    type Run = { key: string; start: number; dur: number; done: () => void }
    let runs: Run[] = []
    let frame = 0
    let timers: number[] = []
    let running = false
    let next = 0

    const hit = (id: string, cls = "is-hit", ms = 900) => {
      const el = nodes.current[id]
      if (!el) return
      el.classList.remove(cls)
      void el.offsetWidth // riavvia l'animazione CSS
      el.classList.add(cls)
      timers.push(window.setTimeout(() => el.classList.remove(cls), ms))
    }

    const tick = (now: number) => {
      runs = runs.filter((run) => {
        const t = Math.min(1, (now - run.start) / run.dur)
        const head = easeInOut(t) * (lengths[run.key] + GLOW)
        const [glow, core] = streaks.current[run.key]
        if (glow) glow.style.strokeDashoffset = `${GLOW - head}`
        if (core) core.style.strokeDashoffset = `${CORE_SEG - Math.min(head, lengths[run.key] + CORE_SEG)}`
        if (t >= 1) {
          if (glow) glow.style.strokeDashoffset = `${GLOW}`
          if (core) core.style.strokeDashoffset = `${CORE_SEG}`
          run.done()
          return false
        }
        return true
      })
      frame = requestAnimationFrame(tick)
    }

    const travel = (key: string, dur: number, done: () => void) => runs.push({ key, start: performance.now(), dur, done })

    const fire = () => {
      const event = EVENTS[next++ % EVENTS.length]
      hit(SOURCES[event.from].id, "is-send", 700)
      travel(`in-${event.from}`, 1050, () => {
        hit("core", "is-busy", 700)
        timers.push(window.setTimeout(() => travel(`out-${event.to}`, 1050, () => {
          hit(OUTPUTS[event.to].id)
          pushLog(event)
        }), 260))
      })
      timers.push(window.setTimeout(fire, 1700))
    }

    const start = () => {
      if (running) return
      running = true
      frame = requestAnimationFrame(tick)
      timers.push(window.setTimeout(fire, 500))
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(frame)
      timers.forEach(clearTimeout)
      timers = []
      runs.forEach((run) => run.done = () => {})
      runs = []
      for (const [glow, core] of Object.values(streaks.current)) {
        if (glow) glow.style.strokeDashoffset = `${GLOW}`
        if (core) core.style.strokeDashoffset = `${CORE_SEG}`
      }
    }

    // Gira solo quando è visibile e la scheda è in primo piano
    let visible = false
    const sync = () => (visible && !document.hidden ? start() : stop())
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(root)
    document.addEventListener("visibilitychange", sync)

    // Leggera inclinazione 3D seguendo il mouse (solo con mouse vero)
    const fine = window.matchMedia("(pointer: fine)").matches
    let tiltFrame = 0
    const onMove = (e: PointerEvent) => {
      if (!fine || !tiltRef.current) return
      const rect = root.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      cancelAnimationFrame(tiltFrame)
      tiltFrame = requestAnimationFrame(() => {
        tiltRef.current!.style.transform = `rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg)`
      })
    }
    const onLeave = () => tiltRef.current && (tiltRef.current.style.transform = "")
    root.addEventListener("pointermove", onMove)
    root.addEventListener("pointerleave", onLeave)

    return () => {
      stop()
      observer.disconnect()
      document.removeEventListener("visibilitychange", sync)
      root.removeEventListener("pointermove", onMove)
      root.removeEventListener("pointerleave", onLeave)
      cancelAnimationFrame(tiltFrame)
    }
  }, [])

  const dim = (key: string, ids: string[]) => (focus && !ids.includes(focus) ? "opacity-25" : "opacity-100")

  const node = (n: Node, x: number, y: number) => (
    <div key={n.id} ref={(el) => { nodes.current[n.id] = el }} onPointerEnter={() => setFocus(n.id)} onPointerLeave={() => setFocus(null)}
      className={`flow-node absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 md:gap-1.5 transition-opacity duration-300 ${focus && focus !== n.id ? "opacity-50" : ""}`}
      style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }}>
      <span className="flow-chip flex size-8 items-center justify-center rounded-lg border border-white/15 bg-ink-soft/90 text-signal-soft shadow-lg shadow-black/30 sm:size-10 sm:rounded-xl md:size-12">
        <n.icon className="size-4 sm:size-[18px] md:size-5" />
      </span>
      <span className="whitespace-nowrap text-[10px] font-medium leading-none text-haze sm:text-[11px] md:text-xs">{n[lang]}</span>
    </div>
  )

  return (
    <figure ref={rootRef} className="relative [perspective:1200px]"
      aria-label={lang === "it"
        ? "Simulazione animata: le richieste da sito, WhatsApp, telefono ed email passano dall'assistente AI, che aggiorna agenda, CRM, fatture e report."
        : "Animated simulation: requests from website, WhatsApp, phone and email go through the AI assistant, which updates calendar, CRM, invoices and reports."}>
      <div ref={tiltRef} className="transition-transform duration-500 ease-out [transform-style:preserve-3d]" aria-hidden>
        <div className="relative mx-auto aspect-[600/440] w-full max-w-[600px]">
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" fill="none">
            {ROWS.map((y, i) => (
              <g key={`in-${i}`} className={`transition-opacity duration-300 ${dim(`in-${i}`, [SOURCES[i].id, "core"])}`}>
                <path d={inPath(y)} stroke="rgba(169,188,208,.22)" strokeWidth="1.25" strokeDasharray="2 6" strokeLinecap="round" />
                <path ref={(el) => { (streaks.current[`in-${i}`] ??= [null, null])[0] = el }} d={inPath(y)} stroke="#0a9bd8" strokeOpacity=".28" strokeWidth="7" strokeLinecap="round" />
                <path ref={(el) => { (streaks.current[`in-${i}`] ??= [null, null])[1] = el }} d={inPath(y)} stroke="#bfeeff" strokeWidth="2.25" strokeLinecap="round" />
              </g>
            ))}
            {ROWS.map((y, i) => (
              <g key={`out-${i}`} className={`transition-opacity duration-300 ${dim(`out-${i}`, [OUTPUTS[i].id, "core"])}`}>
                <path d={outPath(y)} stroke="rgba(169,188,208,.22)" strokeWidth="1.25" strokeDasharray="2 6" strokeLinecap="round" />
                <path ref={(el) => { (streaks.current[`out-${i}`] ??= [null, null])[0] = el }} d={outPath(y)} stroke="#0a9bd8" strokeOpacity=".28" strokeWidth="7" strokeLinecap="round" />
                <path ref={(el) => { (streaks.current[`out-${i}`] ??= [null, null])[1] = el }} d={outPath(y)} stroke="#bfeeff" strokeWidth="2.25" strokeLinecap="round" />
              </g>
            ))}
          </svg>

          {SOURCES.map((n, i) => node(n, LEFT, ROWS[i]))}
          {OUTPUTS.map((n, i) => node(n, RIGHT, ROWS[i]))}

          <div ref={(el) => { nodes.current.core = el }} onPointerEnter={() => setFocus("core")} onPointerLeave={() => setFocus(null)}
            className="flow-core absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2" style={{ left: "50%", top: `${(CORE.y / H) * 100}%` }}>
            <span className="relative flex size-[76px] items-center justify-center md:size-24">
              <span className="flow-ring absolute inset-0 rounded-full" />
              <span className="absolute inset-[3px] rounded-full bg-ink" />
              <span className="relative font-display text-xl font-bold tracking-tight text-white [font-stretch:115%] md:text-2xl">AI</span>
            </span>
            <span className="whitespace-nowrap text-[11px] font-medium text-white md:text-xs">{lang === "it" ? "Assistente AI" : "AI assistant"}</span>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-5 max-w-[600px] rounded-xl border border-white/10 bg-white/[0.04] p-4 font-mono text-[12px] leading-relaxed backdrop-blur-sm md:text-[13px]" aria-hidden>
        <p className="mb-2 flex items-center gap-2 font-sans text-xs text-haze">
          <span className="relative flex size-2"><span className="absolute inset-0 animate-ping rounded-full bg-[#3ddc97] opacity-60" /><span className="relative size-2 rounded-full bg-[#3ddc97]" /></span>
          {lang === "it" ? "Registro eventi, simulazione" : "Event log, simulation"}
        </p>
        <ol className="h-[5.6em] overflow-hidden md:h-[6.2em]">
          {log.map((line) => (
            <li key={line.id} className="flow-line grid grid-cols-[auto_1fr] gap-x-3 sm:grid-cols-[auto_9.5rem_1fr]">
              <span className="text-haze/60">{line.time}</span>
              <span className="hidden text-signal-soft sm:block">{line.route}</span>
              <span className="truncate text-white/85">{line.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </figure>
  )
}
