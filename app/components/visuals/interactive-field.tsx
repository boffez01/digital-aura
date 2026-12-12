"use client"

import { useEffect, useRef } from "react"

/**
 * Sfondo a griglia di punti disegnato su canvas: respira lentamente e reagisce al mouse
 * (i punti vicini si illuminano e si allontanano con una molla). Gira solo se visibile.
 */
export default function InteractiveField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const GAP = 26
    const RADIUS = 170
    type Dot = { ox: number; oy: number; x: number; y: number; vx: number; vy: number }
    let dots: Dot[] = []
    let w = 0
    let h = 0
    const pointer = { x: -9999, y: -9999, sx: -9999, sy: -9999 }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      w = rect.width
      h = rect.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      dots = []
      for (let y = GAP / 2; y < h; y += GAP) for (let x = GAP / 2; x < w; x += GAP) dots.push({ ox: x, oy: y, x, y, vx: 0, vy: 0 })
      draw(performance.now())
    }

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      pointer.sx += (pointer.x - pointer.sx) * 0.18
      pointer.sy += (pointer.y - pointer.sy) * 0.18
      for (const d of dots) {
        const dx = d.ox - pointer.sx
        const dy = d.oy - pointer.sy
        const dist = Math.hypot(dx, dy) || 1
        const influence = reduce ? 0 : Math.max(0, 1 - dist / RADIUS) ** 2
        // Molla: il punto tende alla posizione d'origine spostata dal mouse
        const tx = d.ox + (dx / dist) * influence * 14
        const ty = d.oy + (dy / dist) * influence * 14
        d.vx = (d.vx + (tx - d.x) * 0.14) * 0.74
        d.vy = (d.vy + (ty - d.y) * 0.14) * 0.74
        d.x += d.vx
        d.y += d.vy
        const wave = reduce ? 0.5 : 0.5 + 0.5 * Math.sin(d.ox * 0.011 + d.oy * 0.017 - t * 0.0011)
        const alpha = 0.09 + wave * 0.13 + influence * 0.8
        ctx.fillStyle = influence > 0.02 ? `rgba(111,208,245,${alpha})` : `rgba(169,188,208,${alpha})`
        ctx.beginPath()
        ctx.arc(d.x, d.y, 1 + influence * 1.8, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    let frame = 0
    let running = false
    const loop = (t: number) => {
      draw(t)
      frame = requestAnimationFrame(loop)
    }
    const start = () => { if (!running && !reduce) { running = true; frame = requestAnimationFrame(loop) } }
    const stop = () => { running = false; cancelAnimationFrame(frame) }

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const inside = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom
      pointer.x = inside ? e.clientX - rect.left : -9999
      pointer.y = inside ? e.clientY - rect.top : -9999
      if (!inside) { pointer.sx = pointer.x; pointer.sy = pointer.y }
    }

    let visible = false
    const sync = () => (visible && !document.hidden ? start() : stop())
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    const ro = new ResizeObserver(resize)
    io.observe(canvas)
    ro.observe(canvas)
    window.addEventListener("pointermove", onMove, { passive: true })
    document.addEventListener("visibilitychange", sync)
    return () => {
      stop()
      io.disconnect()
      ro.disconnect()
      window.removeEventListener("pointermove", onMove)
      document.removeEventListener("visibilitychange", sync)
    }
  }, [])

  return <canvas ref={canvasRef} className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden />
}
