"use client"

import { useEffect, useId, useRef, useState, type ComponentType, type KeyboardEvent } from "react"
import Link from "next/link"
import { ArrowRight, Check, Megaphone, MessagesSquare, MonitorSmartphone, Workflow } from "lucide-react"
import ChatSimulator from "./visuals/chat-simulator"
import WorkflowRun from "./visuals/workflow-run"
import { ResponsiveHero } from "./visuals/responsive-site"
import ContentComposer from "./visuals/content-composer"
import InteractiveField from "./visuals/interactive-field"
import { useInView, useReducedMotion } from "./visuals/hooks"
import { focusRing } from "./ui-kit"

type Service = { href: string; title: string; text: string; points: string[] }
const ICONS: ComponentType<{ className?: string }>[] = [MessagesSquare, Workflow, MonitorSmartphone, Megaphone]
const DEMOS = [
  () => <ChatSimulator mode="auto" />,
  () => <WorkflowRun />,
  () => <ResponsiveHero />,
  () => <ContentComposer mode="auto" />,
]
const DURATION = 9 // secondi per servizio quando gira da sola

/**
 * Vetrina dei servizi: a sinistra (o sopra, su telefono) i servizi, accanto la demo dal vivo.
 * Gira da sola finché nessuno interagisce; si ferma col mouse sopra e quando l'utente sceglie.
 */
export default function ServiceShowcase({ services, discover, shortTitles }: { services: Service[]; discover: string; shortTitles: string[] }) {
  const [active, setActive] = useState(0)
  const [hover, setHover] = useState(false)
  const [chosen, setChosen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, 0.35)
  const reduce = useReducedMotion()
  const id = useId()
  const autoplay = !chosen && !reduce
  const playing = autoplay && inView && !hover
  const Demo = DEMOS[active]
  const s = services[active]

  const choose = (i: number) => { setActive(i); setChosen(true) }
  const next = () => setActive((a) => (a + 1) % services.length)

  function onKey(event: KeyboardEvent<HTMLButtonElement>) {
    const delta = ["ArrowDown", "ArrowRight"].includes(event.key) ? 1 : ["ArrowUp", "ArrowLeft"].includes(event.key) ? -1 : 0
    if (!delta) return
    event.preventDefault()
    const n = (active + delta + services.length) % services.length
    choose(n)
    event.currentTarget.closest('[role=tablist]')?.querySelectorAll<HTMLButtonElement>("[role=tab]")[n]?.focus()
  }

  const progress = (axis: "x" | "y") =>
    autoplay && (
      <span key={`${active}-${axis}`} onAnimationEnd={next} aria-hidden
        className={axis === "y"
          ? "absolute bottom-3 left-0 top-3 w-[2px] origin-top rounded-full bg-signal [animation:progress-y_linear_both]"
          : "absolute inset-x-3 bottom-1.5 h-[2px] origin-left rounded-full bg-brand [animation:progress-x_linear_both]"}
        style={{ animationDuration: `${DURATION}s`, animationPlayState: playing ? "running" : "paused" }} />
    )

  const details = (svc: Service, dark: boolean) => (
    <>
      <p className={`text-[16px] leading-relaxed ${dark ? "text-haze" : "text-[#334155]"}`}>{svc.text}</p>
      <ul className="mt-4 space-y-2">
        {svc.points.map((p) => (
          <li key={p} className={`flex gap-2.5 text-[15px] ${dark ? "text-white/85" : ""}`}>
            <Check className={`mt-0.5 size-4 shrink-0 ${dark ? "text-signal-soft" : "text-brand"}`} aria-hidden />{p}
          </li>
        ))}
      </ul>
      <Link href={svc.href} className={`mt-5 inline-flex items-center gap-1.5 rounded font-semibold ${dark ? "text-signal-soft hover:text-white" : "text-brand"} ${focusRing}`}>
        {discover}<span className="sr-only">: {svc.title}</span> <ArrowRight className="size-4" aria-hidden />
      </Link>
    </>
  )

  return (
    <div ref={ref} onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)}
      className="relative mt-12 overflow-hidden rounded-[28px] bg-ink p-3 ring-1 ring-ink/5 sm:p-5 lg:p-7">
      <InteractiveField className="[mask-image:radial-gradient(ellipse_70%_80%_at_70%_50%,black,transparent)]" />
      <div className="pointer-events-none absolute -right-32 top-1/2 size-[620px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(10,155,216,0.2),transparent_62%)]" aria-hidden />

      <div className="relative grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8">
        {/* Servizi: pulsanti compatti su telefono, elenco espandibile da computer */}
        <div className="flex flex-col">
        <div role="tablist" aria-label="Servizi" aria-orientation="vertical" className="grid grid-cols-2 gap-2 lg:flex lg:flex-col lg:gap-1">
          {services.map((svc, i) => {
            const Icon = ICONS[i]
            const on = i === active
            return (
              <button key={svc.href} id={`${id}-tab-${i}`} role="tab" type="button" aria-selected={on} aria-controls={`${id}-panel`} tabIndex={on ? 0 : -1}
                onClick={() => choose(i)} onKeyDown={onKey}
                className={`group relative rounded-2xl text-left transition-colors duration-300 ${focusRing} ${
                  on ? "bg-white text-ink lg:bg-white/[0.06] lg:text-white" : "bg-white/[0.05] text-white hover:bg-white/[0.09] lg:bg-transparent lg:hover:bg-white/[0.04]"}`}>
                <span className="flex items-center gap-3 p-3 lg:p-4 lg:pl-5">
                  <span className={`flex size-9 shrink-0 items-center justify-center rounded-xl transition-all duration-300 lg:size-11 ${
                    on ? "bg-brand text-white shadow-[0_0_24px_rgba(10,155,216,0.45)]" : "bg-white/[0.07] text-signal-soft"}`}>
                    <Icon className="size-[18px] lg:size-5" />
                  </span>
                  <span className="min-w-0 font-display text-[15px] font-semibold leading-tight lg:text-xl">
                    <span className="lg:hidden">{shortTitles[i]}</span>
                    <span className="hidden lg:inline">{svc.title}</span>
                  </span>
                </span>
                {/* Descrizione dentro la scheda, solo da computer */}
                <span className={`hidden transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] lg:grid ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <span className="overflow-hidden">
                    <span className={`block px-5 pb-5 pl-[4.75rem] transition-opacity duration-500 ${on ? "opacity-100" : "opacity-0"}`}>
                      <span className="block text-[15px] leading-relaxed text-haze">{svc.text}</span>
                    </span>
                  </span>
                </span>
                {on && <span className="hidden lg:block">{progress("y")}</span>}
                {on && <span className="lg:hidden">{progress("x")}</span>}
              </button>
            )
          })}
        </div>
          <div className="hidden lg:mt-auto lg:block lg:px-5 lg:pt-6">
            <ul className="space-y-2">
              {s.points.map((p) => (
                <li key={`${active}-${p}`} className="showcase-in flex gap-2.5 text-[15px] text-white/85"><Check className="mt-0.5 size-4 shrink-0 text-signal-soft" aria-hidden />{p}</li>
              ))}
            </ul>
            <Link href={s.href} className={`mt-5 inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2.5 font-semibold text-ink transition-colors hover:bg-signal-soft ${focusRing}`}>
              {discover}<span className="sr-only">: {s.title}</span> <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>

        {/* Demo dal vivo del servizio scelto */}
        <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`} className="min-w-0">
          <div className="relative flex h-[490px] items-center justify-center overflow-hidden rounded-2xl sm:h-[520px] sm:border sm:border-white/10 sm:bg-[#081726]/60 sm:px-4">
            <div key={active} className="showcase-in flex w-full justify-center" aria-hidden="true" {...({ inert: "" } as object)}>
              <Demo />
            </div>
          </div>
          <div key={`m-${active}`} className="showcase-in mt-4 rounded-2xl bg-white p-5 text-ink lg:hidden">
            <h3 className="font-display text-xl font-semibold">{s.title}</h3>
            <div className="mt-2">{details(s, false)}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
