import type React from "react"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta({
  title: "Annulla appuntamento",
  description: "Annulla un appuntamento prenotato con Praxis Futura.",
  path: "/appointments/cancel",
  index: false,
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
