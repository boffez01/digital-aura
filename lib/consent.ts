"use client"

/** Consenso cookie: solo le statistiche (Vercel Web Analytics) sono facoltative. */
export type Consent = { analytics: boolean; date: string; version: number }

const KEY = "cookie-consent"
const VERSION = 2
// Il Garante consente di riproporre il banner dopo 6 mesi
const MAX_AGE_MS = 182 * 24 * 60 * 60 * 1000
export const CONSENT_EVENT = "consent-change"
export const OPEN_PREFERENCES_EVENT = "open-cookie-preferences"

export function readConsent(): Consent | null {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) || "null")
    if (!value || value.version !== VERSION) return null
    if (Date.now() - new Date(value.date).getTime() > MAX_AGE_MS) return null
    return value
  } catch {
    return null
  }
}

export function saveConsent(analytics: boolean) {
  const consent: Consent = { analytics, date: new Date().toISOString(), version: VERSION }
  try {
    localStorage.setItem(KEY, JSON.stringify(consent))
    localStorage.removeItem("cookie-consent-date")
  } catch {}
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: consent }))
}

export function openCookiePreferences() {
  window.dispatchEvent(new Event(OPEN_PREFERENCES_EVENT))
}
