import type React from "react"
import type { Metadata, Viewport } from "next"
import { Archivo, Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { LanguageProvider } from "./contexts/language-context"
import CookieConsentBanner from "./components/cookie-consent-banner"
import ChatbotWidget from "./components/chatbot-widget"
import ConsentAnalytics from "./components/consent-analytics"
import PublicOnly from "./components/public-only"
import { SITE_URL } from "@/lib/site"

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" })
const archivo = Archivo({ subsets: ["latin"], display: "swap", variable: "--font-archivo", axes: ["wdth"] })
const mono = JetBrains_Mono({ subsets: ["latin"], display: "swap", variable: "--font-jetbrains" })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Praxis Futura | Chatbot, automazioni e siti web per PMI", template: "%s | Praxis Futura" },
  description:
    "Chatbot, automazioni e siti web per piccole e medie imprese. Consulenza gratuita di 30 minuti e preventivo scritto prima di iniziare.",
  authors: [{ name: "Praxis Futura" }],
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: "Praxis Futura",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Praxis Futura: chatbot, automazioni e siti web per PMI" }],
  },
  twitter: { card: "summary_large_image" },
  manifest: "/site.webmanifest",
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" }],
    apple: "/apple-touch-icon.png",
  },
}

export const viewport: Viewport = { themeColor: "#0b1f33" }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="it" className={`${inter.variable} ${archivo.variable} ${mono.variable}`}>
      <body className="bg-white font-sans text-ink antialiased">
        <LanguageProvider>
          <a href="#main" className="sr-only z-[60] rounded-lg bg-ink px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
            Vai al contenuto
          </a>
          {children}
          <PublicOnly>
            <CookieConsentBanner />
            <ChatbotWidget />
            <ConsentAnalytics />
          </PublicOnly>
        </LanguageProvider>
      </body>
    </html>
  )
}
