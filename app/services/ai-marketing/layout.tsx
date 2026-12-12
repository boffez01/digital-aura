import type React from "react"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta({
  title: "Social media manager e marketing con l'AI",
  description: "Gestione completa dei social per la tua azienda: contenuti, foto e video, inserzioni a pagamento e risposte ai clienti, con le tecnologie AI per darti più visibilità.",
  path: "/services/ai-marketing",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
