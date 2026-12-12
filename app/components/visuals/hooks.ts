"use client"

import { useEffect, useState, type RefObject } from "react"

/** true quando l'elemento è visibile: le animazioni girano solo allora. */
export function useInView(ref: RefObject<Element>, threshold = 0.25) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref, threshold])
  return inView
}

export function useReducedMotion() {
  const [reduce, setReduce] = useState(false)
  useEffect(() => setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches), [])
  return reduce
}

/** Timer annullabili per le sequenze animate: stop() ferma tutto quello che è in attesa. */
export function createTimeline() {
  const timers: number[] = []
  let alive = true
  return {
    wait: (ms: number) => new Promise<void>((resolve) => { if (alive) timers.push(window.setTimeout(resolve, ms)) }),
    get alive() { return alive },
    stop() { alive = false; timers.forEach(clearTimeout) },
  }
}
