"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import {
  MessageCircle,
  X,
  Send,
  User,
  Bot,
  AlertTriangle,
  Settings,
  HelpCircle,
  Calendar,
  Headphones,
  Minimize2,
} from "lucide-react"

interface Message {
  id: string
  text: string
  isUser: boolean
  timestamp: Date
  supportActive?: boolean
  supportLevel?: number
}

interface ChatResponse {
  response: string
  supportActive?: boolean
  supportLevel?: number
  context?: {
    bookingMode?: boolean
  }
}

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [supportMode, setSupportMode] = useState({ active: false, level: 0 })
  const [bookingMode, setBookingMode] = useState(false)
  const [sessionId, setSessionId] = useState("")
  const [currentLanguage, setCurrentLanguage] = useState<"it" | "en">("it")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Genera session ID
  // Le pagine possono aprire la chat (es. "Prova l'assistente")
  useEffect(() => {
    const open = () => setIsOpen(true)
    window.addEventListener("open-chatbot", open)
    return () => window.removeEventListener("open-chatbot", open)
  }, [])

  useEffect(() => {
    const newSessionId = `session_${crypto.randomUUID()}`
    setSessionId(newSessionId)
  }, [])

  // Monitora cambio lingua
  useEffect(() => {
    const checkLanguage = () => {
      const savedLanguage = localStorage.getItem("language")
      if (savedLanguage === "it" || savedLanguage === "en") {
        setCurrentLanguage(savedLanguage)
      }
    }
    checkLanguage()
    const interval = setInterval(checkLanguage, 500)
    return () => clearInterval(interval)
  }, [])

  const translations = {
    it: {
      title: "Praxis Futura AI",
      supportTitle: "Supporto Tecnico",
      bookingTitle: "Prenotazione Attiva",
      placeholder: "Scrivi un messaggio...",
      quickActions: "Azioni rapide:",
      services: "Servizi",
      faq: "FAQ",
      book: "Prenota",
      support: "Assistenza",
      welcome:
        "👋 **Ciao! Sono PraxisBot, l'assistente AI di Praxis Futura.**\n\nPosso aiutarti con:\n\n🤖 **Servizi AI** - Automazione e chatbots intelligenti\n🌐 **Sviluppo Web** - Siti moderni e e-commerce\n📊 **AI Marketing** - Campagne automatizzate\n📅 **Prenotazioni** - Consulenze gratuite DIRETTAMENTE QUI\n\n**Come posso aiutarti oggi?** 😊",
      connectionError: "Mi dispiace, ho problemi di connessione. Riprova tra poco o contattaci direttamente.",
    },
    en: {
      title: "Praxis Futura AI",
      supportTitle: "Technical Support",
      bookingTitle: "Booking Active",
      placeholder: "Type a message...",
      quickActions: "Quick actions:",
      services: "Services",
      faq: "FAQ",
      book: "Book",
      support: "Support",
      welcome:
        "👋 **Hello! I'm PraxisBot, Praxis Futura's AI assistant.**\n\nI can help you with:\n\n🤖 **AI Services** - Automation and intelligent chatbots\n🌐 **Web Development** - Modern websites and e-commerce\n📊 **AI Marketing** - Automated campaigns\n📅 **Bookings** - Free consultations DIRECTLY HERE\n\n**How can I help you today?** 😊",
      connectionError: "Sorry, I'm having connection issues. Please try again or contact us directly.",
    },
  }

  const t = translations[currentLanguage]

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Mostra messaggio di benvenuto
  useEffect(() => {
    if (isOpen && !isMinimized) {
      const welcomeMessage: Message = {
        id: `welcome-${currentLanguage}-${Date.now()}`,
        text: t.welcome,
        isUser: false,
        timestamp: new Date(),
      }
      setMessages([welcomeMessage])
    }
  }, [currentLanguage, isOpen, isMinimized, t.welcome])

  const sendMessage = async (messageText?: string) => {
    const textToSend = messageText || inputValue.trim()
    if (!textToSend || !sessionId) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: textToSend,
      isUser: true,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsLoading(true)

    try {
      console.log(`📤 Sending: "${textToSend}"`)

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: textToSend,
          language: currentLanguage,
          sessionId: sessionId,
        }),
      })

      console.log(`📥 Status: ${response.status}`)

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }

      const data: ChatResponse = await response.json()
      console.log("✅ Response:", data)

      // Verifica che la risposta sia valida
      if (!data || !data.response || typeof data.response !== "string") {
        throw new Error("Invalid response format")
      }

      // Aggiorna stati
      if (data.supportActive !== undefined) {
        setSupportMode({
          active: data.supportActive,
          level: data.supportLevel || 0,
        })
      }

      if (data.context?.bookingMode !== undefined) {
        setBookingMode(data.context.bookingMode)
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: data.response,
        isUser: false,
        timestamp: new Date(),
        supportActive: data.supportActive,
        supportLevel: data.supportLevel,
      }

      setMessages((prev) => [...prev, botMessage])
    } catch (error: any) {
      console.error("❌ Error:", error)

      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: t.connectionError,
        isUser: false,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const handleQuickAction = (action: string) => {
    const actionMessages = {
      it: {
        services: "Dimmi di più sui vostri servizi",
        faq: "Ho alcune domande frequenti",
        book: "Voglio prenotare un appuntamento",
        support: "Ho bisogno di assistenza tecnica",
      },
      en: {
        services: "Tell me more about your services",
        faq: "I have some frequently asked questions",
        book: "I want to book an appointment",
        support: "I need technical support",
      },
    }

    const messages = actionMessages[currentLanguage]
    const messageText = messages[action as keyof typeof messages] || action
    sendMessage(messageText)
  }

  // FUNZIONE CORRETTA per formattare i messaggi
  const formatMessage = (text: string) => {
    if (!text || typeof text !== "string") {
      return "Messaggio non valido"
    }

    return text.split("\n").map((line, index) => {
      // Gestisce il grassetto **testo**
      const parts = line.split(/(\*\*.*?\*\*)/)

      return (
        <span key={index}>
          {parts.map((part, partIndex) => {
            if (part.startsWith("**") && part.endsWith("**")) {
              return <strong key={partIndex}>{part.slice(2, -2)}</strong>
            }
            return part
          })}
          {index < text.split("\n").length - 1 && <br />}
        </span>
      )
    })
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString(currentLanguage === "en" ? "en-US" : "it-IT", {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getHeaderColor = () => {
    if (bookingMode) return "bg-[#0a6b45]"
    if (supportMode.active) return "bg-[#9b1c1c]"
    return "bg-brand"
  }

  const getFloatingButtonColor = () => "bg-brand hover:bg-brand-deep"

  const getFloatingButtonIcon = () => {
    if (bookingMode) {
      return <Calendar className="w-8 h-8" />
    }
    if (supportMode.active) {
      return <AlertTriangle className="w-8 h-8" />
    }
    return <MessageCircle className="w-8 h-8" />
  }

  const getTitle = () => {
    if (bookingMode) {
      return t.bookingTitle
    }
    if (supportMode.active) {
      return t.supportTitle
    }
    return t.title
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 md:bottom-6 md:right-6">
      {/* Pulsante fluttuante */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          aria-label={currentLanguage === "en" ? "Open chat with the AI assistant" : "Apri la chat con l'assistente AI"}
          className={`h-14 w-14 rounded-full shadow-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal ${getFloatingButtonColor()} text-white`}
        >
          {getFloatingButtonIcon()}
        </Button>
      )}

      {/* Widget chat */}
      {isOpen && (
        <Card
          className={`${isExpanded ? "w-[calc(100vw-2rem)] md:w-[50vw] h-[calc(100dvh-2rem)]" : "w-[calc(100vw-2rem)] sm:w-96 h-[min(600px,calc(100dvh-2rem))]"} ${
            isMinimized ? "!h-16" : ""
          } bg-slate-800 shadow-2xl border-0 rounded-2xl overflow-hidden transition-all duration-300`}
        >
          {/* Header */}
          <div className={`sticky top-0 z-10 p-4 rounded-tl-2xl rounded-tr-2xl ${getHeaderColor()} text-white`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3 flex-1 min-w-0">
                <div className="p-1 bg-white/20 rounded-full flex-shrink-0">
                  {bookingMode ? (
                    <Calendar className="w-4 h-4" />
                  ) : supportMode.active ? (
                    <AlertTriangle className="w-4 h-4" />
                  ) : (
                    <Bot className="w-4 h-4" />
                  )}
                </div>
                <div className="text-lg font-bold truncate">{getTitle()}</div>
              </div>
              <div className="flex items-center space-x-1 flex-shrink-0 ml-2">
                {!isMinimized && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="text-white hover:bg-white/40 active:bg-white/50 w-9 h-9 transition-all duration-200 backdrop-blur-sm"
                    title={isExpanded ? "Riduci" : "Espandi"}
                  >
                    {isExpanded ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="4 14 10 14 10 20"></polyline>
                        <polyline points="20 10 14 10 14 4"></polyline>
                        <line x1="14" y1="10" x2="21" y2="3"></line>
                        <line x1="3" y1="21" x2="10" y2="14"></line>
                      </svg>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="15 3 21 3 21 9"></polyline>
                        <polyline points="9 21 3 21 3 15"></polyline>
                        <line x1="21" y1="3" x2="14" y2="10"></line>
                        <line x1="3" y1="21" x2="10" y2="14"></line>
                      </svg>
                    )}
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="text-white hover:bg-white/40 active:bg-white/50 w-9 h-9 transition-all duration-200 backdrop-blur-sm"
                  title="Minimizza"
                >
                  <Minimize2 className="w-5 h-5 stroke-[2.5]" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:bg-white/40 active:bg-white/50 w-9 h-9 flex-shrink-0 transition-all duration-200 backdrop-blur-sm"
                  title="Chiudi"
                >
                  <X className="w-5 h-5 stroke-[2.5]" />
                </Button>
              </div>
            </div>
          </div>

          {!isMinimized && (
            <div className="flex flex-col h-[calc(100%-4rem)]">
              {/* Quick actions - appears AFTER header */}
              <div className="flex-shrink-0 p-4 bg-slate-800 border-b border-slate-700">
                <div className="flex items-center mb-3">
                  <span className="text-sm font-semibold text-slate-300">{t.quickActions}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    onClick={() => handleQuickAction("services")}
                    className="bg-slate-700 hover:bg-slate-600 text-white text-sm font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
                  >
                    <Settings className="w-4 h-4" />
                    <span>{t.services}</span>
                  </Button>
                  <Button
                    onClick={() => handleQuickAction("faq")}
                    className="bg-slate-700 hover:bg-slate-600 text-white text-sm font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
                  >
                    <HelpCircle className="w-4 h-4" />
                    <span>{t.faq}</span>
                  </Button>
                  <Button
                    onClick={() => handleQuickAction("book")}
                    className="bg-slate-700 hover:bg-slate-600 text-white text-sm font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>{t.book}</span>
                  </Button>
                  <Button
                    onClick={() => handleQuickAction("support")}
                    className="bg-slate-700 hover:bg-slate-600 text-white text-sm font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
                  >
                    <Headphones className="w-4 h-4" />
                    <span>{t.support}</span>
                  </Button>
                </div>
              </div>

              {/* Messages area - scrollable */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-900 scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                {messages.map((message) => (
                  <div key={message.id} className={`flex ${message.isUser ? "justify-end" : "justify-start"}`}>
                    <div className="max-w-[85%]">
                      {!message.isUser && (
                        <div className="flex items-start space-x-2">
                          <div className="p-2 bg-slate-700 rounded-full mt-1 flex-shrink-0">
                            <Bot className="w-4 h-4 text-blue-500" />
                          </div>
                          <div className="bg-slate-700 rounded-2xl rounded-tl-md px-4 py-3 shadow-sm">
                            <div className="text-sm leading-relaxed text-slate-200">{formatMessage(message.text)}</div>
                            <div className="text-xs text-slate-500 mt-2">{formatTime(message.timestamp)}</div>
                          </div>
                        </div>
                      )}
                      {message.isUser && (
                        <div className="flex items-start space-x-2 justify-end">
                          <div className="bg-cyan-600 text-white rounded-2xl rounded-tr-md px-4 py-3 shadow-sm">
                            <div className="text-sm leading-relaxed font-medium">{message.text}</div>
                            <div className="text-xs text-cyan-100 mt-2">{formatTime(message.timestamp)}</div>
                          </div>
                          <div className="p-2 bg-cyan-600 rounded-full mt-1 flex-shrink-0">
                            <User className="w-4 h-4 text-white" />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {/* Loading indicator */}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="flex items-start space-x-2">
                      <div className="p-2 bg-slate-700 rounded-full">
                        <Bot className="w-4 h-4 text-slate-400" />
                      </div>
                      <div className="bg-slate-700 rounded-2xl rounded-tl-md px-4 py-3 shadow-sm">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                          <div
                            className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.1s" }}
                          ></div>
                          <div
                            className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.2s" }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input area - fixed at bottom */}
              <div className="flex-shrink-0 p-4 bg-slate-800 border-t border-slate-700">
                <div className="flex space-x-2">
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder={t.placeholder}
                    aria-label={t.placeholder}
                    maxLength={1000}
                    className="flex-1 border border-slate-600 focus:border-cyan-500 rounded-full px-4 py-2 bg-slate-700 text-white"
                    disabled={isLoading}
                  />
                  <Button
                    onClick={() => sendMessage()}
                    disabled={!inputValue.trim() || isLoading}
                    aria-label={currentLanguage === "en" ? "Send" : "Invia"}
                    className="bg-cyan-600 hover:bg-cyan-700 text-white rounded-full px-4 py-2 shadow-md hover:shadow-lg transition-all duration-200"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
                <p className="mt-2 text-xs leading-snug text-slate-300">
                  {currentLanguage === "en"
                    ? "AI assistant: answers may contain errors. Don't share sensitive data. "
                    : "Assistente AI: le risposte possono contenere errori. Non inserire dati sensibili. "}
                  <a href="/privacy" className="underline hover:text-white">{currentLanguage === "en" ? "Privacy" : "Privacy"}</a>
                </p>
              </div>
            </div>
          )}
        </Card>
      )}
    </div>
  )
}
