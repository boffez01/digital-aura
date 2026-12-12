"use client"

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"

type Step = { title: string; text: string }

/**
 * Passaggi numerati in schede. Mentre la sezione scorre la linea si riempie e accende i passaggi
 * uno alla volta; se ci sono le scene (visuals), ognuna parte quando il suo passaggio si accende.
 */
export default function ProcessTimeline({ steps, visuals }: { steps: Step[]; visuals?: ReactNode[] }) {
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
      const mobile = window.innerWidth < 768
      // su telefono i passaggi sono in colonna: la linea segue lo scorrimento lungo tutta la lista
      const p = mobile
        ? Math.min(1, Math.max(0, (vh * 0.6 - rect.top) / Math.max(1, rect.height - vh * 0.25)))
        : Math.min(1, Math.max(0, (vh * 0.9 - rect.top) / (vh * 0.45)))
      el.style.setProperty("--p", p.toFixed(3))
      setActive(p <= 0.01 ? 0 : Math.min(steps.length, Math.floor(p * (steps.length - 1) + 1.02)))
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
    <ol ref={ref} className="relative mt-12 grid gap-6 md:grid-cols-4 md:gap-5" style={{ "--p": 0 } as CSSProperties}>
      {/* binario e riempimento: verticale su telefono, orizzontale da tablet in su */}
      <span className="absolute bottom-10 left-5 top-5 w-0.5 rounded-full bg-[#d5dfe8] md:bottom-auto md:left-5 md:right-[calc(25%-1.25rem)] md:top-[19px] md:h-0.5 md:w-auto" aria-hidden>
        <span className="absolute inset-0 origin-top rounded-full bg-gradient-to-b from-brand to-signal [transform:scaleY(var(--p))] md:origin-left md:bg-gradient-to-r md:[transform:scaleX(var(--p))]" />
        <span className="absolute left-1/2 top-[calc(var(--p)*100%)] size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal shadow-[0_0_12px_3px_rgba(10,155,216,.7)] md:left-[calc(var(--p)*100%)] md:top-1/2" />
      </span>
      {steps.map((step, i) => {
        const on = i < active
        const current = on && i === active - 1 && active < steps.length
        return (
          <li key={step.title} className="relative flex flex-col pl-16 md:pl-0">
            <span className="absolute left-0 top-0 size-10 md:relative" aria-hidden>
              {current && <span className="absolute inset-0 animate-ping rounded-full bg-signal/30" />}
              <span className={`relative flex size-10 items-center justify-center rounded-full font-display font-bold transition-all duration-500 ${
                on ? "bg-ink text-white shadow-[0_0_0_6px_rgba(10,155,216,0.16)]" : "border-2 border-[#d5dfe8] bg-white text-[#64748b]"}`}>
                {i + 1}
              </span>
            </span>
            <div className={`mt-0 flex flex-1 flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-700 ease-[cubic-bezier(.2,.7,.2,1)] md:mt-6 ${
              on ? "border-[#cfe3f3] shadow-xl shadow-ink/[0.07]" : "border-line md:translate-y-2"}`}>
              {visuals?.[i] && (
                <div className={`relative h-40 overflow-hidden bg-ink transition-[filter,opacity] duration-700 ${on ? "" : "steps-paused opacity-55 grayscale"}`} aria-hidden="true" {...({ inert: "" } as object)}>
                  <div className="absolute inset-0 bg-[radial-gradient(rgba(169,188,208,0.13)_1px,transparent_1px)] [background-size:16px_16px]" />
                  <div className="absolute -right-14 -top-14 size-44 rounded-full bg-[radial-gradient(circle,rgba(10,155,216,0.3),transparent_65%)]" />
                  <div className="relative h-full">{visuals[i]}</div>
                </div>
              )}
              <div className="p-5">
                <h3 className={`font-display text-xl font-semibold leading-snug transition-colors duration-500 ${on ? "text-ink" : "text-[#475569]"}`}>{step.title}</h3>
                <p className="mt-2 leading-relaxed text-[#334155]">{step.text}</p>
              </div>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
