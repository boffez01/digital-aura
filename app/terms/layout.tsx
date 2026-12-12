import type React from "react"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta({
  title: "Termini e note legali",
  description: "Dati del titolare del sito, condizioni d'uso di praxisfutura.com e regole per consulenze e preventivi.",
  path: "/terms",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
