"use client"

import type React from "react"
import { usePathname } from "next/navigation"

/** Chat e banner cookie non servono dentro il gestionale. */
export default function PublicOnly({ children }: { children: React.ReactNode }) {
  return usePathname()?.startsWith("/admin") ? null : <>{children}</>
}
