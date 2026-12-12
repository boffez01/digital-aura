"use client"

import { useEffect, useState } from "react"
import { Analytics } from "@vercel/analytics/next"
import { CONSENT_EVENT, readConsent } from "@/lib/consent"

/** Le statistiche di Vercel partono solo dopo il consenso. */
export default function ConsentAnalytics() {
  const [allowed, setAllowed] = useState(false)
  useEffect(() => {
    setAllowed(Boolean(readConsent()?.analytics))
    const update = () => setAllowed(Boolean(readConsent()?.analytics))
    window.addEventListener(CONSENT_EVENT, update)
    return () => window.removeEventListener(CONSENT_EVENT, update)
  }, [])
  return allowed ? <Analytics /> : null
}
