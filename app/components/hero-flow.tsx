"use client"

import { useEffect, useRef, useState, type ComponentType } from "react"
import { BarChart3, CalendarCheck, Globe, Mail, MessageCircle, Phone, Receipt, Users } from "lucide-react"
import { useLanguage } from "../contexts/language-context"

/*
 * Simulazione di un'automazione disegnata su canvas.
 * - flusso continuo di piccoli dati lungo tutti i collegamenti
 * - pacchetti luminosi con scia quando arriva una richiesta
 * - scintille quando il pacchetto arriva a destinazione
 * - al centro una sfera 3D di punti (l'assistente AI) che accelera quando elabora
 * Le etichette restano HTML per essere nitide; il canvas gira solo se visibile.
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
type Pt = [number, number]
const inCurve = (y: number): Pt[] => [[LEFT + 30, y], [LEFT + 120, y], [CORE.x - 120, CORE.y], [CORE.x - 58, CORE.y]]
const outCurve = (y: number): Pt[] => [[CORE.x + 58, CORE.y], [CORE.x + 120, CORE.y], [RIGHT - 120, y], [RIGHT - 30, y]]
const toPath = (c: Pt[]) => `M ${c[0][0]} ${c[0][1]} C ${c[1][0]} ${c[1][1]}, ${c[2][0]} ${c[2][1]}, ${c[3][0]} ${c[3][1]}`

/** Campiona la curva di Bézier a passi di lunghezza costante, per velocità uniformi. */
function sample(c: Pt[], n = 160): Pt[] {
  const raw: Pt[] = []
  for (let i = 0; i <= 600; i++) {
    const t = i / 600, u = 1 - t
    raw.push([
      u * u * u * c[0][0] + 3 * u * u * t * c[1][0] + 3 * u * t * t * c[2][0] + t * t * t * c[3][0],
      u * u * u * c[0][1] + 3 * u * u * t * c[1][1] + 3 * u * t * t * c[2][1] + t * t * t * c[3][1],
    ])
  }
  const len = [0]
  for (let i = 1; i < raw.length; i++) len.push(len[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]))
  const total = len[len.length - 1]
  const out: Pt[] = []
  let j = 0
  for (let k = 0; k <= n; k++) {
    const target = (k / n) * total
    while (j < len.length - 2 && len[j + 1] < target) j++
    const f = (target - len[j]) / (len[j + 1] - len[j] || 1)
    out.push([raw[j][0] + (raw[j + 1][0] - raw[j][0]) * f, raw[j][1] + (raw[j + 1][1] - raw[j][1]) * f])
  }
  return out
}
const EDGES: Record<string, Pt[]> = {}
ROWS.forEach((y, i) => { EDGES[`in-${i}`] = sample(inCurve(y)); EDGES[`out-${i}`] = sample(outCurve(y)) })
const at = (pts: Pt[], u: number): Pt => {
  const f = Math.min(1, Math.max(0, u)) * (pts.length - 1)
  const i = Math.floor(f), r = f - i, a = pts[i], b = pts[Math.min(i + 1, pts.length - 1)]
  return [a[0] + (b[0] - a[0]) * r, a[1] + (b[1] - a[1]) * r]
}

// Sfera di Fibonacci: punti distribuiti in modo uniforme sulla superficie
const SPHERE_N = 170
const SPHERE: [number, number, number][] = Array.from({ length: SPHERE_N }, (_, i): [number, number, number] => {
  const y = 1 - (i / (SPHERE_N - 1)) * 2
  const r = Math.sqrt(1 - y * y)
  const th = i * Math.PI * (3 - Math.sqrt(5))
  return [Math.cos(th) * r, y, Math.sin(th) * r]
})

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
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

export default function HeroFlow() {
  const { language } = useLanguage()
  const lang = language
  const rootRef = useRef<HTMLElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const tiltRef = useRef<HTMLDivElement>(null)
  const nodes = useRef<Record<string, HTMLDivElement | null>>({})
  const focusRef = useRef<string | null>(null)
  const [focus, setFocus] = useState<string | null>(null)
  const [log, setLog] = useState<LogLine[]>([])
  const langRef = useRef(lang)
  langRef.current = lang
  focusRef.current = focus

  useEffect(() => {
    const root = rootRef.current, box = boxRef.current, canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!root || !box || !canvas || !ctx) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    // Orologio simulato del registro eventi
    const clock = { s: 9 * 3600 + 41 * 60 + 7 }
    let counter = 0
    const pushLog = (event: Event) => {
      clock.s += 9 + ((counter * 37) % 41)
      const time = [clock.s / 3600, (clock.s / 60) % 60, clock.s % 60].map((n) => String(Math.floor(n)).padStart(2, "0")).join(":")
      const line = { id: counter++, time, route: `${SOURCES[event.from].id} → ${OUTPUTS[event.to].id}`, text: event[langRef.current] }
      setLog((prev) => [...prev.slice(-3), line])
    }

    // Dimensioni del canvas: coordinate logiche 600x440 scalate alla larghezza reale
    let scale = 1
    const resize = () => {
      const rect = box.getBoundingClientRect()
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = Math.round(rect.width * dpr)
      canvas.height = Math.round(rect.height * dpr)
      scale = (rect.width / W) * dpr
      if (reduce) render(performance.now(), 0)
    }

    type Packet = { edge: string; start: number; dur: number; done: () => void }
    type Spark = { x: number; y: number; vx: number; vy: number; born: number; life: number }
    type Ring = { x: number; y: number; born: number }
    let packets: Packet[] = []
    let sparks: Spark[] = []
    let rings: Ring[] = []
    const ambient = Object.keys(EDGES).flatMap((edge) => [0, 1, 2].map((k) => ({ edge, u: (k / 3 + Math.random() * 0.2) % 1, speed: 0.07 + Math.random() * 0.06 })))
    let angle = 0
    let busyUntil = 0
    let last = performance.now()

    const glowDot = (x: number, y: number, r: number, alpha: number) => {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r)
      g.addColorStop(0, `rgba(191,238,255,${alpha})`)
      g.addColorStop(0.35, `rgba(10,155,216,${alpha * 0.55})`)
      g.addColorStop(1, "rgba(10,155,216,0)")
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fill()
    }
    const edgeAlpha = (edge: string) => {
      const f = focusRef.current
      if (!f) return 1
      const [kind, i] = edge.split("-")
      const id = kind === "in" ? SOURCES[+i].id : OUTPUTS[+i].id
      return f === id || f === "core" ? 1 : 0.15
    }

    const render = (now: number, dt: number) => {
      ctx.setTransform(scale, 0, 0, scale, 0, 0)
      ctx.clearRect(0, 0, W, H)
      ctx.globalCompositeOperation = "lighter"

      // 1. flusso continuo di dati
      for (const a of ambient) {
        a.u = (a.u + a.speed * dt) % 1
        const k = edgeAlpha(a.edge)
        const pts = EDGES[a.edge]
        for (let s = 0; s < 5; s++) {
          const [x, y] = at(pts, a.u - s * 0.012)
          ctx.fillStyle = `rgba(111,208,245,${(0.32 - s * 0.06) * k})`
          ctx.beginPath()
          ctx.arc(x, y, 1.3 - s * 0.15, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // 2. pacchetti con scia
      packets = packets.filter((p) => {
        const t = Math.min(1, (now - p.start) / p.dur)
        const head = easeInOut(t)
        const pts = EDGES[p.edge]
        const k = edgeAlpha(p.edge)
        for (let s = 26; s >= 1; s--) {
          const [x, y] = at(pts, head - s * 0.011)
          const f = 1 - s / 27
          ctx.fillStyle = `rgba(10,155,216,${0.5 * f * f * k})`
          ctx.beginPath()
          ctx.arc(x, y, 1 + 2.6 * f, 0, Math.PI * 2)
          ctx.fill()
        }
        const [hx, hy] = at(pts, head)
        glowDot(hx, hy, 16, 0.9 * k)
        ctx.fillStyle = `rgba(255,255,255,${k})`
        ctx.beginPath()
        ctx.arc(hx, hy, 2.4, 0, Math.PI * 2)
        ctx.fill()
        if (t >= 1) { p.done(); return false }
        return true
      })

      // 3. scintille e anelli
      sparks = sparks.filter((s) => {
        const life = (now - s.born) / s.life
        if (life >= 1) return false
        s.x += s.vx * dt
        s.y += s.vy * dt
        s.vx *= 0.94
        s.vy *= 0.94
        ctx.strokeStyle = `rgba(191,238,255,${(1 - life) * 0.9})`
        ctx.lineWidth = 1.4
        ctx.beginPath()
        ctx.moveTo(s.x, s.y)
        ctx.lineTo(s.x - s.vx * 0.035, s.y - s.vy * 0.035)
        ctx.stroke()
        return true
      })
      rings = rings.filter((r) => {
        const life = (now - r.born) / 700
        if (life >= 1) return false
        ctx.strokeStyle = `rgba(111,208,245,${(1 - life) * 0.7})`
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.arc(r.x, r.y, 14 + life * 26, 0, Math.PI * 2)
        ctx.stroke()
        return true
      })

      // 4. sfera 3D dell'assistente
      const busy = now < busyUntil
      angle += dt * (busy ? 2.6 : 0.55)
      const pulse = busy ? 1 + 0.06 * Math.sin(now * 0.02) : 1
      const R = 58 * pulse
      const tilt = 0.42
      glowDot(CORE.x, CORE.y, busy ? 120 : 95, busy ? 0.32 : 0.18)
      const ca = Math.cos(angle), sa = Math.sin(angle), ct = Math.cos(tilt), st = Math.sin(tilt)
      for (const [x, y, z] of SPHERE) {
        const x1 = x * ca + z * sa
        const z1 = -x * sa + z * ca
        const y2 = y * ct - z1 * st
        const z2 = y * st + z1 * ct
        const depth = (z2 + 1) / 2
        const persp = 1 / (1.6 - z2 * 0.35)
        ctx.fillStyle = `rgba(${Math.round(111 + 120 * depth)},${Math.round(208 + 40 * depth)},255,${0.12 + depth * 0.75})`
        ctx.beginPath()
        ctx.arc(CORE.x + x1 * R * persp * 1.6, CORE.y + y2 * R * persp * 1.6, 0.5 + depth * 1.5, 0, Math.PI * 2)
        ctx.fill()
      }
      // due orbite inclinate con un punto che le percorre
      const orbits: [number, number, number, number][] = [[1.55, 0.42, -0.35, 1.1], [1.35, 0.3, 0.6, -1.6]]
      for (const [rx, ry, rot, speed] of orbits) {
        ctx.save()
        ctx.translate(CORE.x, CORE.y)
        ctx.rotate(rot)
        ctx.strokeStyle = `rgba(111,208,245,${busy ? 0.35 : 0.16})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.ellipse(0, 0, R * rx, R * ry, 0, 0, Math.PI * 2)
        ctx.stroke()
        const o = now * 0.001 * speed * (busy ? 2.5 : 1)
        glowDot(Math.cos(o) * R * rx, Math.sin(o) * R * ry, 7, 0.9)
        ctx.restore()
      }
      ctx.globalCompositeOperation = "source-over"
    }

    let frame = 0
    let running = false
    let timers: number[] = []
    let next = 0
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms))
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      render(now, dt)
      frame = requestAnimationFrame(loop)
    }
    const hit = (id: string, cls: string, ms: number) => {
      const el = nodes.current[id]
      if (!el) return
      el.classList.remove(cls)
      void el.offsetWidth
      el.classList.add(cls)
      later(() => el.classList.remove(cls), ms)
    }
    const burst = (x: number, y: number) => {
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2 + Math.random() * 0.3
        const v = 90 + Math.random() * 110
        sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, born: performance.now(), life: 650 + Math.random() * 300 })
      }
    }
    const fire = () => {
      const event = EVENTS[next++ % EVENTS.length]
      const sy = ROWS[event.from], oy = ROWS[event.to]
      hit(SOURCES[event.from].id, "is-send", 700)
      rings.push({ x: LEFT, y: sy, born: performance.now() })
      packets.push({ edge: `in-${event.from}`, start: performance.now(), dur: 1050, done: () => {
        busyUntil = performance.now() + 700
        later(() => packets.push({ edge: `out-${event.to}`, start: performance.now(), dur: 1050, done: () => {
          hit(OUTPUTS[event.to].id, "is-hit", 900)
          burst(RIGHT, oy)
          pushLog(event)
        } }), 420)
      } })
      later(fire, 1800)
    }
    const start = () => {
      if (running) return
      running = true
      last = performance.now()
      frame = requestAnimationFrame(loop)
      later(fire, 500)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(frame)
      timers.forEach(clearTimeout)
      timers = []
      packets = []
      sparks = []
      rings = []
    }

    const ro = new ResizeObserver(resize)
    ro.observe(box)
    if (reduce) {
      EVENTS.slice(0, 4).forEach(pushLog)
      return () => ro.disconnect()
    }
    let visible = false
    const sync = () => (visible && !document.hidden ? start() : stop())
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    io.observe(root)
    document.addEventListener("visibilitychange", sync)

    // Inclinazione 3D seguendo il mouse
    const fine = window.matchMedia("(pointer: fine)").matches
    let tiltFrame = 0
    const onMove = (e: PointerEvent) => {
      if (!fine || !tiltRef.current) return
      const rect = root.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      cancelAnimationFrame(tiltFrame)
      tiltFrame = requestAnimationFrame(() => { tiltRef.current!.style.transform = `rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg)` })
    }
    const onLeave = () => { if (tiltRef.current) tiltRef.current.style.transform = "" }
    root.addEventListener("pointermove", onMove)
    root.addEventListener("pointerleave", onLeave)
    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      document.removeEventListener("visibilitychange", sync)
      root.removeEventListener("pointermove", onMove)
      root.removeEventListener("pointerleave", onLeave)
      cancelAnimationFrame(tiltFrame)
    }
  }, [])

  const node = (n: Node, x: number, y: number) => (
    <div key={n.id} ref={(el) => { nodes.current[n.id] = el }} onPointerEnter={() => setFocus(n.id)} onPointerLeave={() => setFocus(null)}
      className={`flow-node absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 transition-opacity duration-300 md:gap-1.5 ${focus && focus !== n.id ? "opacity-45" : ""}`}
      style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }}>
      <span className="flow-chip flex size-8 items-center justify-center rounded-lg border border-white/15 bg-ink-soft/90 text-signal-soft shadow-lg shadow-black/30 backdrop-blur sm:size-10 sm:rounded-xl md:size-12">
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
        <div ref={boxRef} className="relative mx-auto aspect-[600/440] w-full max-w-[600px]">
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" fill="none">
            {ROWS.map((y, i) => (
              <g key={i}>
                {[[`in-${i}`, inCurve(y), SOURCES[i].id], [`out-${i}`, outCurve(y), OUTPUTS[i].id]].map(([key, curve, id]) => (
                  <path key={key as string} d={toPath(curve as Pt[])} stroke="rgba(169,188,208,.22)" strokeWidth="1.2" strokeDasharray="2 6" strokeLinecap="round"
                    className={`transition-opacity duration-300 ${focus && focus !== id && focus !== "core" ? "opacity-20" : ""}`} />
                ))}
              </g>
            ))}
          </svg>
          <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
          {SOURCES.map((n, i) => node(n, LEFT, ROWS[i]))}
          {OUTPUTS.map((n, i) => node(n, RIGHT, ROWS[i]))}
          <div onPointerEnter={() => setFocus("core")} onPointerLeave={() => setFocus(null)}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center" style={{ left: "50%", top: `${(CORE.y / H) * 100}%` }}>
            <span className="block size-[110px] md:size-[150px]" />
          </div>
          <span className="absolute -translate-x-1/2 whitespace-nowrap text-[10px] font-medium text-white sm:text-[11px] md:text-xs" style={{ left: "50%", top: `${((CORE.y + 86) / H) * 100}%` }}>
            {lang === "it" ? "Assistente AI" : "AI assistant"}
          </span>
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
