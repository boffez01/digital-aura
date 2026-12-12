import type React from "react"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta({
  title: "Siti web per aziende e professionisti",
  description: "Siti veloci, chiari e facili da aggiornare, con prenotazioni online, moduli collegati al gestionale e privacy a norma. Preventivo scritto prima di iniziare.",
  path: "/services/web-development",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
