import type React from "react"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta({
  title: "Marketing con l'intelligenza artificiale",
  description: "Contenuti, email di follow-up e messaggi automatici per restare in contatto con i clienti, sempre con la tua approvazione prima della pubblicazione.",
  path: "/services/ai-marketing",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
