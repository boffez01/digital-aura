"use client"

import Link from "next/link"
import Image from "next/image"
import { useLanguage } from "../contexts/language-context"
import { openCookiePreferences } from "@/lib/consent"
import { ADDRESS, BUSINESS, SERVICES } from "@/lib/site"
import { container, focusRing } from "./ui-kit"

const copy = {
  it: { tagline: "Chatbot, automazioni e siti web per piccole e medie imprese.", services: "Servizi", company: "Contatti", legal: "Note legali",
    book: "Prenota una consulenza", privacy: "Privacy", cookies: "Cookie policy", terms: "Termini e note legali", prefs: "Preferenze cookie", vat: "P.IVA" },
  en: { tagline: "Chatbots, automations and websites for small and medium businesses.", services: "Services", company: "Contact", legal: "Legal",
    book: "Book a consultation", privacy: "Privacy", cookies: "Cookie policy", terms: "Terms and legal notice", prefs: "Cookie preferences", vat: "VAT no." },
}

export default function Footer() {
  const { language } = useLanguage()
  const t = copy[language]
  const link = `rounded text-haze hover:text-white ${focusRing}`

  return (
    <footer className="bg-ink text-white">
      <div className={`${container} grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]`}>
        <div>
          <Image src="/praxis-futura-logo-white.png" alt="Praxis Futura" width={720} height={63} className="h-6 w-auto" />
          <p className="mt-4 max-w-xs text-haze">{t.tagline}</p>
        </div>
        <div>
          <h2 className="font-display text-base font-semibold">{t.services}</h2>
          <ul className="mt-4 space-y-2.5">
            {SERVICES.map((s) => (
              <li key={s.slug}><Link href={`/services/${s.slug}`} className={link}>{s[language]}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-base font-semibold">{t.company}</h2>
          <ul className="mt-4 space-y-2.5">
            <li><a href={`mailto:${BUSINESS.email}`} className={link}>{BUSINESS.email}</a></li>
            <li><a href={`tel:${BUSINESS.phoneHref}`} className={link}>{BUSINESS.phone}</a></li>
            <li><Link href="/appointments" className={link}>{t.book}</Link></li>
            <li className="flex gap-4 pt-1">
              <a href={BUSINESS.instagram} className={link} rel="noopener noreferrer" target="_blank">Instagram</a>
              <a href={BUSINESS.tiktok} className={link} rel="noopener noreferrer" target="_blank">TikTok</a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-base font-semibold">{t.legal}</h2>
          <ul className="mt-4 space-y-2.5">
            <li><Link href="/privacy" className={link}>{t.privacy}</Link></li>
            <li><Link href="/cookies" className={link}>{t.cookies}</Link></li>
            <li><Link href="/terms" className={link}>{t.terms}</Link></li>
            <li><button type="button" onClick={openCookiePreferences} className={`${link} text-left`}>{t.prefs}</button></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className={`${container} py-5 text-sm text-haze`}>
          © {new Date().getFullYear()} {BUSINESS.name} · {ADDRESS} · {t.vat} {BUSINESS.vat}
        </p>
      </div>
    </footer>
  )
}
