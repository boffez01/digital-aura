import type React from "react"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta({
  title: "Informativa privacy",
  description: "Come Praxis Futura tratta i dati personali di chi visita il sito, scrive o prenota una consulenza.",
  path: "/privacy",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
