"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"

type Step = { title: string; text: string }

/** Passaggi numerati: la linea si riempie mentre la sezione scorre e accende i passaggi uno alla volta. */
export default function ProcessTimeline({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1")
      setActive(steps.length)
      return
    }
    let frame = 0
    const update = () => {
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 quando la sezione entra dal basso, 1 quando è a metà schermo
      const p = Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (vh * 0.85 - vh * 0.35 + rect.height * 0.35)))
      el.style.setProperty("--p", p.toFixed(3))
      setActive(Math.min(steps.length, Math.floor(p * (steps.length - 1) + 1.02) * (p > 0.02 ? 1 : 0)))
    }
    const onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update) }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [steps.length])

  return (
    <ol ref={ref} className="relative mt-12 grid gap-10 md:grid-cols-4 md:gap-6" style={{ "--p": 0 } as CSSProperties}>
      {/* binario e riempimento: verticale su telefono, orizzontale da tablet in su */}
      <span className="absolute bottom-6 left-5 top-5 w-px bg-[#c5d2de] md:bottom-auto md:left-5 md:right-[calc(25%-1.25rem)] md:top-5 md:h-px md:w-auto" aria-hidden>
        <span className="absolute inset-0 origin-top bg-gradient-to-b from-brand to-signal [transform:scaleY(var(--p))] md:origin-left md:bg-gradient-to-r md:[transform:scaleX(var(--p))]" />
      </span>
      {steps.map((step, i) => {
        const on = i < active
        return (
          <li key={step.title} className="relative pl-16 md:pl-0">
            <span className={`absolute left-0 top-0 flex size-10 items-center justify-center rounded-full font-display font-bold transition-all duration-500 md:relative ${
              on ? "scale-100 bg-ink text-white shadow-[0_0_0_6px_rgba(10,155,216,0.15)]" : "scale-90 border border-[#c5d2de] bg-white text-[#64748b]"}`} aria-hidden>
              {i + 1}
            </span>
            <div className="md:mt-5">
              <h3 className={`font-display text-xl font-semibold transition-colors duration-500 ${on ? "text-ink" : "text-[#475569]"}`}>{step.title}</h3>
              <p className="mt-2 leading-relaxed text-[#334155]">{step.text}</p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
