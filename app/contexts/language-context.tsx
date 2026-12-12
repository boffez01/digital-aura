"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"

type Language = "it" | "en"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("it")

  // La lingua scelta resta salvata nel browser (strumento tecnico, vedi cookie policy)
  useEffect(() => {
    try {
      const saved = localStorage.getItem("language")
      if (saved === "it" || saved === "en") setLanguage(saved)
    } catch {}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem("language", language)
    } catch {}
    document.documentElement.lang = language
  }, [language])

  return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) throw new Error("useLanguage must be used within a LanguageProvider")
  return context
}
