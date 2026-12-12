"use client"

/**
 * reCAPTCHA viene caricato solo quando qualcuno usa un modulo,
 * così Google non riceve dati da chi visita soltanto le pagine.
 */
declare global {
  interface Window {
    grecaptcha?: { ready: (cb: () => void) => void; execute: (key: string, o: { action: string }) => Promise<string> }
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY
let loading: Promise<void> | null = null

export function loadRecaptcha() {
  if (!SITE_KEY || typeof window === "undefined") return Promise.resolve()
  loading ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement("script")
    script.src = `https://www.google.com/recaptcha/api.js?render=${SITE_KEY}`
    script.async = true
    script.onload = () => window.grecaptcha!.ready(() => resolve())
    script.onerror = () => {
      loading = null
      reject(new Error("reCAPTCHA non disponibile"))
    }
    document.head.appendChild(script)
  })
  return loading
}

export async function getRecaptchaToken(action: string): Promise<string> {
  if (!SITE_KEY) return ""
  await loadRecaptcha()
  return window.grecaptcha!.execute(SITE_KEY, { action })
}
