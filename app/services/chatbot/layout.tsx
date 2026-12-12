import type React from "react"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta({
  title: "Chatbot e assistenti AI per aziende",
  description: "Assistenti AI per sito e WhatsApp che rispondono ai clienti, raccolgono richieste e fissano appuntamenti nel tuo calendario. Consulenza gratuita.",
  path: "/services/chatbot",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
