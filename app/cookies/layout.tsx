import type React from "react"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta({
  title: "Cookie policy",
  description: "Quali cookie e strumenti simili usa il sito praxisfutura.com e come gestire le tue scelte.",
  path: "/cookies",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
