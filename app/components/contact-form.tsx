"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { useLanguage } from "../contexts/language-context"
import { getRecaptchaToken, loadRecaptcha } from "@/lib/recaptcha-client"
import { SERVICES } from "@/lib/site"
import { btnPrimary, fieldClass, linkClass } from "./ui-kit"

const copy = {
  it: {
    name: "Nome e cognome", email: "Email", phone: "Telefono", company: "Azienda", service: "Ti interessa", any: "Non lo so ancora",
    message: "Di cosa hai bisogno?", optional: "facoltativo", send: "Invia messaggio", sending: "Invio in corso…",
    ok: "Messaggio inviato. Ti rispondiamo via email il prima possibile.", error: "Invio non riuscito. Riprova o scrivici a info@praxisfutura.com.",
    privacy: "Usiamo i tuoi dati solo per rispondere alla richiesta.", privacyLink: "Leggi l'informativa privacy",
    recaptcha: "Il modulo è protetto da Google reCAPTCHA: si applicano la", gPrivacy: "privacy", and: "e i", gTerms: "termini di Google",
  },
  en: {
    name: "Full name", email: "Email", phone: "Phone", company: "Company", service: "You're interested in", any: "Not sure yet",
    message: "What do you need?", optional: "optional", send: "Send message", sending: "Sending…",
    ok: "Message sent. We'll reply by email as soon as possible.", error: "Sending failed. Try again or email info@praxisfutura.com.",
    privacy: "We only use your details to reply to your request.", privacyLink: "Read the privacy notice",
    recaptcha: "This form is protected by Google reCAPTCHA: Google's", gPrivacy: "privacy policy", and: "and", gTerms: "terms apply",
  },
}

export default function ContactForm() {
  const { language } = useLanguage()
  const t = copy[language]
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle")

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    setStatus("sending")
    try {
      const recaptchaToken = await getRecaptchaToken("contact_form")
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, lang: language, recaptchaToken }),
      })
      if (!response.ok) throw new Error(String(response.status))
      form.reset()
      setStatus("ok")
    } catch {
      setStatus("error")
    }
  }

  if (status === "ok")
    return <p role="status" className="rounded-xl border border-[#9fd8b8] bg-[#effaf3] p-6 text-lg font-semibold text-[#0f5132]">{t.ok}</p>

  const label = "block text-[15px] font-semibold"
  const opt = <span className="font-normal text-[#475569]"> ({t.optional})</span>
  return (
    <form onSubmit={submit} onFocus={() => loadRecaptcha().catch(() => {})} className="grid gap-4 sm:grid-cols-2">
      <label className={label}>{t.name}<input name="name" required maxLength={120} autoComplete="name" className={fieldClass} /></label>
      <label className={label}>{t.email}<input name="email" type="email" required maxLength={200} autoComplete="email" spellCheck={false} className={fieldClass} /></label>
      <label className={label}>{t.phone}{opt}<input name="phone" type="tel" maxLength={40} autoComplete="tel" className={fieldClass} /></label>
      <label className={label}>{t.company}{opt}<input name="company" maxLength={160} autoComplete="organization" className={fieldClass} /></label>
      <label className={`${label} sm:col-span-2`}>{t.service}{opt}
        <select name="service_type" className={fieldClass} defaultValue="">
          <option value="">{t.any}</option>
          {SERVICES.map((s) => <option key={s.slug} value={s.it}>{s[language]}</option>)}
        </select>
      </label>
      <label className={`${label} sm:col-span-2`}>{t.message}<textarea name="message" required rows={5} maxLength={4000} className={fieldClass} /></label>
      <div className="space-y-3 sm:col-span-2">
        <p className="text-sm leading-relaxed text-[#475569]">
          {t.privacy} <Link href="/privacy" className={linkClass}>{t.privacyLink}</Link>.{" "}
          {t.recaptcha} <a href="https://policies.google.com/privacy" className={linkClass} target="_blank" rel="noopener noreferrer">{t.gPrivacy}</a> {t.and}{" "}
          <a href="https://policies.google.com/terms" className={linkClass} target="_blank" rel="noopener noreferrer">{t.gTerms}</a>.
        </p>
        <button type="submit" disabled={status === "sending"} className={`${btnPrimary} w-full sm:w-auto`}>
          {status === "sending" ? t.sending : t.send}
        </button>
        {status === "error" && <p role="alert" className="font-medium text-[#b42318]">{t.error}</p>}
      </div>
    </form>
  )
}
