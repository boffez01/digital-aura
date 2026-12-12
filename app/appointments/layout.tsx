import type React from "react"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta({
  title: "Prenota una consulenza gratuita",
  description: "Scegli giorno e orario per una consulenza gratuita di 30 minuti su chatbot, automazioni e siti web. Ti scriviamo per confermare.",
  path: "/appointments",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
