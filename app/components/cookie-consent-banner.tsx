"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { X } from "lucide-react"
import { useLanguage } from "../contexts/language-context"
import { OPEN_PREFERENCES_EVENT, readConsent, saveConsent } from "@/lib/consent"
import { btnSecondary, focusRing, linkClass } from "./ui-kit"

const copy = {
  it: {
    title: "Cookie e statistiche",
    text: "Usiamo solo strumenti tecnici necessari al sito. Con il tuo consenso attiviamo anche statistiche anonime sulle visite (Vercel Web Analytics), senza cookie di profilazione.",
    policy: "Cookie policy",
    reject: "Rifiuta",
    accept: "Accetta",
    customize: "Personalizza",
    save: "Salva le scelte",
    necessary: "Necessari",
    necessaryText: "Lingua scelta, preferenze sui cookie e protezione anti-spam dei moduli (Google reCAPTCHA, attivo solo quando invii un modulo). Sempre attivi.",
    analytics: "Statistiche",
    analyticsText: "Conteggio anonimo delle pagine visitate, per capire cosa migliorare. Nessun cookie, nessuna profilazione.",
    close: "Chiudi e rifiuta",
  },
  en: {
    title: "Cookies and statistics",
    text: "We only use technical tools the site needs. With your consent we also turn on anonymous visit statistics (Vercel Web Analytics), with no profiling cookies.",
    policy: "Cookie policy",
    reject: "Reject",
    accept: "Accept",
    customize: "Customize",
    save: "Save choices",
    necessary: "Necessary",
    necessaryText: "Chosen language, cookie choices and form spam protection (Google reCAPTCHA, only when you send a form). Always on.",
    analytics: "Statistics",
    analyticsText: "Anonymous count of visited pages, to see what to improve. No cookies, no profiling.",
    close: "Close and reject",
  },
}

export default function CookieConsentBanner() {
  const { language } = useLanguage()
  const t = copy[language]
  const [visible, setVisible] = useState(false)
  const [details, setDetails] = useState(false)
  const [analytics, setAnalytics] = useState(false)

  useEffect(() => {
    setVisible(!readConsent())
    const open = () => {
      setAnalytics(Boolean(readConsent()?.analytics))
      setDetails(true)
      setVisible(true)
    }
    window.addEventListener(OPEN_PREFERENCES_EVENT, open)
    return () => window.removeEventListener(OPEN_PREFERENCES_EVENT, open)
  }, [])

  function choose(value: boolean) {
    saveConsent(value)
    setVisible(false)
    setDetails(false)
  }

  if (!visible) return null

  // "Accetta" e "Rifiuta" hanno lo stesso peso visivo, come chiede il Garante
  return (
    <section role="region" aria-label={t.title}
      className="fixed inset-x-3 bottom-3 z-[55] mx-auto max-w-2xl rounded-2xl border border-line bg-white p-5 text-ink shadow-2xl md:inset-x-6 md:p-6">
      <button type="button" onClick={() => choose(false)} aria-label={t.close} className={`absolute right-3 top-3 rounded-md p-1.5 text-[#475569] hover:bg-mist ${focusRing}`}>
        <X className="size-5" aria-hidden />
      </button>
      <h2 className="pr-10 font-display text-lg font-semibold">{t.title}</h2>
      <p className="mt-2 text-[15px] leading-relaxed text-[#334155]">
        {t.text} <Link href="/cookies" className={linkClass}>{t.policy}</Link>
      </p>

      {details && (
        <div className="mt-4 space-y-3 border-t border-line pt-4 text-[15px]">
          <div className="flex gap-3">
            <input type="checkbox" checked disabled id="c-necessary" className="mt-1 size-4 accent-brand" />
            <label htmlFor="c-necessary"><span className="font-semibold">{t.necessary}</span><span className="block text-[#475569]">{t.necessaryText}</span></label>
          </div>
          <div className="flex gap-3">
            <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} id="c-analytics" className={`mt-1 size-4 accent-brand ${focusRing}`} />
            <label htmlFor="c-analytics"><span className="font-semibold">{t.analytics}</span><span className="block text-[#475569]">{t.analyticsText}</span></label>
          </div>
        </div>
      )}

      <div className="mt-5 flex flex-wrap gap-2">
        <button type="button" onClick={() => choose(false)} className={`${btnSecondary} flex-1 py-2.5`}>{t.reject}</button>
        {details ? (
          <button type="button" onClick={() => choose(analytics)} className={`${btnSecondary} flex-1 py-2.5`}>{t.save}</button>
        ) : (
          <button type="button" onClick={() => setDetails(true)} className={`${btnSecondary} flex-1 py-2.5`}>{t.customize}</button>
        )}
        <button type="button" onClick={() => choose(true)} className={`${btnSecondary} flex-1 py-2.5`}>{t.accept}</button>
      </div>
    </section>
  )
}
