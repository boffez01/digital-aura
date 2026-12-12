"use client"

import { useEffect, useRef, useState } from "react"
import { Menu, Monitor, Smartphone, Tablet } from "lucide-react"
import { useLanguage } from "../../contexts/language-context"
import { focusRing } from "../ui-kit"

const SITE = {
  it: { nav: ["Prodotti", "Orari", "Contatti"], title: "Pane fresco dalle 7:00", text: "Ordina entro le 18 e lo trovi pronto domani mattina.", cta: "Prenota un ordine",
    cards: [["Pane", "Lievito madre, cotto a legna"], ["Dolci", "Ogni giorno qualcosa di nuovo"], ["Pizza al taglio", "Calda a pranzo e a cena"]], hours: "Aperto lun–sab · 7:00–19:30" },
  en: { nav: ["Products", "Hours", "Contact"], title: "Fresh bread from 7am", text: "Order by 6pm and pick it up tomorrow morning.", cta: "Place an order",
    cards: [["Bread", "Sourdough, wood-fired"], ["Pastries", "Something new every day"], ["Pizza slices", "Hot at lunch and dinner"]], hours: "Open Mon–Sat · 7am–7:30pm" },
}
const SWATCHES = ["from-[#f3d9b1] to-[#d9a066]", "from-[#f6c6c0] to-[#e58f84]", "from-[#f7e3a1] to-[#e3b23c]"]

/** Sito di esempio di un forno: si riorganizza in base alla larghezza (container query). */
function MockSite() {
  const { language } = useLanguage()
  const c = SITE[language]
  return (
    <div className="@container bg-[#fffaf3] text-[#3b2a1a]">
      <header className="flex items-center justify-between border-b border-[#efe3d2] px-4 py-3">
        <span className="font-display text-[15px] font-bold tracking-tight">Forno Aurora</span>
        <nav className="hidden gap-4 text-[13px] @md:flex">{c.nav.map((n) => <span key={n}>{n}</span>)}</nav>
        <Menu className="size-5 @md:hidden" aria-hidden />
      </header>
      <div className="grid gap-4 px-4 py-5 @lg:grid-cols-[1.1fr_1fr] @lg:items-center @lg:py-7">
        <div>
          <p className="font-display text-[22px] font-bold leading-tight @lg:text-[28px]">{c.title}</p>
          <p className="mt-2 text-[13px] text-[#6b5643]">{c.text}</p>
          <span className="mt-3 inline-block rounded-md bg-[#b4532a] px-3 py-2 text-[13px] font-semibold text-white">{c.cta}</span>
        </div>
        <div className="aspect-[16/10] rounded-lg bg-gradient-to-br from-[#e9c48f] via-[#c98a4b] to-[#8f5427] @lg:aspect-[4/3]" />
      </div>
      <div className="grid gap-3 px-4 pb-5 @md:grid-cols-3">
        {c.cards.map(([title, text], i) => (
          <div key={title} className="flex gap-3 rounded-lg border border-[#efe3d2] bg-white p-2.5 @md:block">
            <div className={`size-12 shrink-0 rounded-md bg-gradient-to-br ${SWATCHES[i]} @md:mb-2 @md:h-14 @md:w-full`} />
            <div><p className="text-[13px] font-semibold">{title}</p><p className="text-xs text-[#6b5643]">{text}</p></div>
          </div>
        ))}
      </div>
      <p className="border-t border-[#efe3d2] px-4 py-2.5 text-xs text-[#6b5643]">{c.hours}</p>
    </div>
  )
}

/** Cornice del browser che mostra la larghezza reale in pixel. */
function Frame({ widthStyle, className = "" }: { widthStyle?: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [px, setPx] = useState(0)
  useEffect(() => {
    if (!ref.current) return
    const observer = new ResizeObserver(([entry]) => setPx(Math.round(entry.contentRect.width)))
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  const Icon = px < 480 ? Smartphone : px < 760 ? Tablet : Monitor
  return (
    <div ref={ref} className={`mx-auto overflow-hidden rounded-xl border border-white/10 bg-[#0e2740] shadow-2xl shadow-black/40 ${className}`} style={widthStyle ? { width: widthStyle } : undefined}>
      <div className="flex items-center gap-2 px-3 py-2">
        <span className="size-2.5 rounded-full bg-white/20" /><span className="size-2.5 rounded-full bg-white/20" /><span className="size-2.5 rounded-full bg-white/20" />
        <span className="ml-2 min-w-0 flex-1 truncate rounded-md bg-white/[0.07] px-2 py-0.5 font-mono text-[11px] text-haze">fornoaurora.it</span>
        <span className="flex shrink-0 items-center gap-1 font-mono text-[11px] text-signal-soft"><Icon className="size-3.5" aria-hidden />{px} px</span>
      </div>
      <MockSite />
    </div>
  )
}

/** Copertina: il sito si stringe da computer a telefono e torna indietro. */
export function ResponsiveHero() {
  return (
    // Altezza fissa: il sito si allunga quando si stringe, ma la pagina intorno non deve muoversi
    <div className="relative mx-auto h-[400px] w-full max-w-[560px] overflow-hidden [mask-image:linear-gradient(to_bottom,black_82%,transparent)] md:h-[440px]" aria-hidden>
      <Frame className="site-squeeze" />
    </div>
  )
}

/** Esempio: chi visita sceglie la larghezza e guarda il sito adattarsi. */
export function ResponsiveExample() {
  const { language } = useLanguage()
  const it = language === "it"
  const [width, setWidth] = useState(100)
  const presets = [
    { label: it ? "Telefono" : "Phone", value: 38, icon: Smartphone },
    { label: "Tablet", value: 68, icon: Tablet },
    { label: it ? "Computer" : "Desktop", value: 100, icon: Monitor },
  ]
  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-center gap-2">
        {presets.map((p) => (
          <button key={p.label} type="button" onClick={() => setWidth(p.value)} aria-pressed={width === p.value}
            className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-semibold transition-colors ${focusRing} ${width === p.value ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-brand"}`}>
            <p.icon className="size-4" aria-hidden /> {p.label}
          </button>
        ))}
      </div>
      <label className="mx-auto mb-6 block max-w-md text-center text-sm text-[#475569]">
        {it ? "Oppure trascina per cambiare la larghezza" : "Or drag to change the width"}
        <input type="range" min={30} max={100} value={width} onChange={(e) => setWidth(Number(e.target.value))} className={`mt-2 w-full accent-brand ${focusRing}`} />
      </label>
      <div className="rounded-2xl bg-ink p-4 md:p-8">
        <Frame widthStyle={`${width}%`} className="min-w-[260px] transition-[width] duration-500 ease-[cubic-bezier(.65,0,.35,1)]" />
      </div>
    </div>
  )
}
