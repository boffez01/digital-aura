"use client"

import { Code2, Ear, Headset } from "lucide-react"
import { useLanguage } from "../contexts/language-context"

/** Tre momenti del progetto che confluiscono nella stessa persona: niente passaggi di mano. */
export default function OneContact() {
  const it = useLanguage().language === "it"
  const roles = it
    ? [[Ear, "Ti ascolta"], [Code2, "Costruisce"], [Headset, "Ti risponde dopo"]] as const
    : [[Ear, "Listens to you"], [Code2, "Builds it"], [Headset, "Supports you after"]] as const
  const ys = [18, 66, 114]
  return (
    <figure className="relative mt-8 overflow-hidden rounded-2xl bg-ink p-5 text-white md:p-6">
      <div className="pointer-events-none absolute -left-16 -top-16 size-48 rounded-full bg-[radial-gradient(circle,rgba(10,155,216,0.25),transparent_65%)]" aria-hidden />
      <div className="relative grid grid-cols-[auto_1fr_auto] items-center">
        <ul className="flex h-[132px] flex-col justify-between">
          {roles.map(([Icon, label]) => (
            <li key={label} className="flex h-9 items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] pl-2.5 pr-3.5 text-[13.5px] md:text-sm">
              <Icon className="size-4 text-signal-soft" aria-hidden />{label}
            </li>
          ))}
        </ul>
        <svg viewBox="0 0 100 132" preserveAspectRatio="none" className="h-[132px] w-full min-w-10" aria-hidden>
          {ys.map((y) => (
            <g key={y}>
              <path d={`M0 ${y} C 55 ${y}, 45 66, 100 66`} fill="none" stroke="rgba(111,208,245,0.25)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
              <path d={`M0 ${y} C 55 ${y}, 45 66, 100 66`} fill="none" stroke="#6fd0f5" strokeWidth="1.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="one-flow" />
            </g>
          ))}
        </svg>
        <div className="flex flex-col items-center gap-2 pl-1">
          <span className="relative flex size-14 items-center justify-center rounded-full bg-brand font-display text-lg font-bold shadow-[0_0_0_6px_rgba(10,155,216,0.18),0_0_30px_rgba(10,155,216,0.5)]">
            <span className="absolute inset-0 animate-ping rounded-full bg-signal/25 [animation-duration:2.4s] motion-reduce:hidden" aria-hidden />
            <span className="relative" aria-hidden>PF</span>
          </span>
        </div>
      </div>
      <figcaption className="relative mt-4 border-t border-white/10 pt-4 text-[15px] text-haze">
        {it ? "Sempre la stessa persona, dalla prima chiamata all'assistenza." : "Always the same person, from the first call to support."}
      </figcaption>
    </figure>
  )
}
