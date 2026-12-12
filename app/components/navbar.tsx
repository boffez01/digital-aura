"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { ChevronDown, Menu, X } from "lucide-react"
import { useLanguage } from "../contexts/language-context"
import { SERVICES } from "@/lib/site"
import { btnPrimary, container, focusRing } from "./ui-kit"

const copy = {
  it: { services: "Servizi", method: "Come lavoriamo", contact: "Contatti", book: "Prenota consulenza", menu: "Menu", close: "Chiudi menu", lang: "Lingua" },
  en: { services: "Services", method: "How we work", contact: "Contact", book: "Book a call", menu: "Menu", close: "Close menu", lang: "Language" },
}

export default function Navbar() {
  const { language, setLanguage } = useLanguage()
  const t = copy[language]
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const servicesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setOpen(false)
    setServicesOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!servicesOpen) return
    const close = (event: MouseEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent ? event.key === "Escape" : !servicesRef.current?.contains(event.target as Node)) setServicesOpen(false)
    }
    document.addEventListener("mousedown", close)
    document.addEventListener("keydown", close)
    return () => {
      document.removeEventListener("mousedown", close)
      document.removeEventListener("keydown", close)
    }
  }, [servicesOpen])

  const link = `rounded-md px-3 py-2 text-[15px] font-medium text-ink/80 hover:text-brand ${focusRing}`
  const languageSwitch = (
    <div role="group" aria-label={t.lang} className="flex rounded-lg border border-line p-0.5 text-sm font-semibold">
      {(["it", "en"] as const).map((code) => (
        <button key={code} type="button" onClick={() => setLanguage(code)} aria-pressed={language === code}
          className={`rounded-md px-2.5 py-1 uppercase ${focusRing} ${language === code ? "bg-ink text-white" : "text-ink/70 hover:text-ink"}`}>
          {code}
        </button>
      ))}
    </div>
  )

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className={`${container} flex h-16 items-center justify-between gap-4`}>
        <Link href="/" className={`shrink-0 rounded ${focusRing}`} aria-label="Praxis Futura, home">
          <Image src="/praxis-futura-logo.png" alt="" width={720} height={63} className="h-5 w-auto md:h-6" priority />
        </Link>

        <nav aria-label="Principale" className="hidden items-center gap-1 lg:flex">
          <div ref={servicesRef} className="relative">
            <button type="button" className={`${link} inline-flex items-center gap-1`} aria-expanded={servicesOpen} onClick={() => setServicesOpen((v) => !v)}>
              {t.services}
              <ChevronDown className={`size-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} aria-hidden />
            </button>
            {servicesOpen && (
              <ul className="absolute left-0 top-full mt-2 w-72 rounded-xl border border-line bg-white p-2 shadow-lg">
                {SERVICES.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className={`block rounded-lg px-3 py-2.5 text-[15px] hover:bg-mist ${focusRing}`}>{s[language]}</Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <Link href="/#metodo" className={link}>{t.method}</Link>
          <Link href="/#contatti" className={link}>{t.contact}</Link>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {languageSwitch}
          <Link href="/appointments" className={`${btnPrimary} px-4 py-2.5 text-[15px]`}>{t.book}</Link>
        </div>

        <button type="button" className={`rounded-lg p-2 lg:hidden ${focusRing}`} aria-expanded={open} aria-controls="mobile-menu"
          aria-label={open ? t.close : t.menu} onClick={() => setOpen((v) => !v)}>
          {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Principale" className="border-t border-line bg-white lg:hidden">
          <div className={`${container} space-y-1 py-4`}>
            <p className="px-3 pb-1 pt-2 text-sm text-[#64748b]">{t.services}</p>
            {SERVICES.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className={`block rounded-lg px-3 py-2.5 font-medium hover:bg-mist ${focusRing}`}>{s[language]}</Link>
            ))}
            <div className="my-2 border-t border-line" />
            <Link href="/#metodo" className={`block rounded-lg px-3 py-2.5 font-medium hover:bg-mist ${focusRing}`}>{t.method}</Link>
            <Link href="/#contatti" className={`block rounded-lg px-3 py-2.5 font-medium hover:bg-mist ${focusRing}`}>{t.contact}</Link>
            <div className="flex items-center justify-between gap-3 px-3 pt-3">
              {languageSwitch}
              <Link href="/appointments" className={`${btnPrimary} flex-1`}>{t.book}</Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}
