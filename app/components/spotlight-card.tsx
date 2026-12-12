"use client"

import { useRef, type ReactNode } from "react"

/** Riquadro con una luce morbida che segue il puntatore (solo dove c'è il mouse). */
export default function SpotlightCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <div ref={ref}
      onPointerMove={(e) => {
        const rect = ref.current!.getBoundingClientRect()
        ref.current!.style.setProperty("--x", `${e.clientX - rect.left}px`)
        ref.current!.style.setProperty("--y", `${e.clientY - rect.top}px`)
      }}
      className={`spotlight group relative overflow-hidden ${className}`}>
      {children}
    </div>
  )
}
