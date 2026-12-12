import type React from "react"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta({
  title: "Automazione dei processi aziendali",
  description: "Colleghiamo email, fogli di calcolo, gestionali e CRM per eliminare il copia-incolla: documenti, promemoria e report in automatico. Consulenza gratuita.",
  path: "/services/ai-automation",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
