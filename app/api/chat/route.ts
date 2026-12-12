import { type NextRequest, NextResponse } from "next/server"
import { GeminiAI } from "@/lib/gemini-ai"
import { BookingFlow } from "@/lib/booking-flow"
import { SupportFlow } from "@/lib/support-flow"
import { neon } from "@neondatabase/serverless"
import { rateLimited } from "@/lib/rate-limit"

const sql = neon(process.env.DATABASE_URL!)
const geminiAI = new GeminiAI()

const KNOWLEDGE_BASE = `
CHI SIAMO:
Praxis Futura, con sede in Via dei Mille 5, Brescia (P.IVA 04799870987), realizza chatbot, automazioni, siti web e gestione dei social per piccole e medie imprese. Chi segue la consulenza è chi sviluppa la soluzione.

SERVIZI:
1. Chatbot e assistenti AI per sito, WhatsApp e telefono
2. Automazione dei processi (collegare email, fogli di calcolo, gestionali, CRM)
3. Siti web (aziendali, con prenotazioni, negozi online, applicazioni web)
4. Marketing con l'AI: facciamo da social media manager (gestione profili, foto e video, inserzioni a pagamento su Instagram, Facebook, TikTok e Google, risposte a commenti e messaggi, report mensili) usando le tecnologie AI per dare più visibilità all'azienda; ogni contenuto è approvato dal cliente e il budget delle inserzioni si paga a parte direttamente alla piattaforma

COME SI LAVORA:
- Consulenza gratuita di 30 minuti in videochiamata su Google Meet, senza impegno, prenotabile su https://www.praxisfutura.com/appointments o scrivendo "prenota" in questa chat
- Poi preventivo scritto con attività, tempi e prezzo finale; i costi di servizi esterni sono indicati a parte
- Non si inizia nulla senza conferma scritta del cliente

PREZZI:
Dipendono dal progetto. Non dare cifre, sconti o tempi precisi: rimanda alla consulenza gratuita e al preventivo scritto.

CONTATTI:
- Email: info@praxisfutura.com
- Telefono: +39 350 021 6480 (lunedì-venerdì 9:00-18:00)
- Privacy: https://www.praxisfutura.com/privacy
`

export async function POST(request: NextRequest) {
  try {
    // Le conversazioni restano al massimo 24 ore, come scritto nell'informativa privacy
    await sql`DELETE FROM chat_sessions WHERE created_at < NOW() - INTERVAL '24 hours'`.catch(() => {})
    if (rateLimited(request, "chat", 30, 10 * 60_000))
      return NextResponse.json({ error: "Troppi messaggi, riprova tra qualche minuto." }, { status: 429 })
    const body = await request.json()
    // Messaggi lunghi al massimo 1000 caratteri: limita costi e tentativi di manipolare l'AI
    const message = typeof body.message === "string" ? body.message.trim().slice(0, 1000) : ""
    // Accetta solo identificativi di sessione casuali e ben formati
    const sessionId = typeof body.sessionId === "string" && /^session_[A-Za-z0-9_-]{16,80}$/.test(body.sessionId) ? body.sessionId : ""
    if (!message) return NextResponse.json({ error: "Message required" }, { status: 400 })

    const currentSessionId = sessionId || `session_${crypto.randomUUID()}`

    // Recupera o Crea Sessione nel DB
    let sessionData = await sql`
      SELECT booking_mode, flow_step, booking_data, support_mode
      FROM chat_sessions
      WHERE session_id = ${currentSessionId}
    `

    if (sessionData.length === 0) {
      await sql`
            INSERT INTO chat_sessions (session_id, language, created_at)
            VALUES (${currentSessionId}, 'it', NOW())
        `
      sessionData =
        await sql`SELECT booking_mode, flow_step, support_mode FROM chat_sessions WHERE session_id = ${currentSessionId}`
    }

    const isBookingMode = sessionData[0]?.booking_mode === true
    const isSupportMode = sessionData[0]?.support_mode === true
    const currentStep = sessionData[0]?.flow_step

    // 1. PRIORITÀ AI FLUSSI GUIDATI
    if (isBookingMode && currentStep) {
      const bookingFlow = new BookingFlow()
      const bookingResponse = await bookingFlow.handleBookingStep(currentSessionId, message, currentStep, "it")
      return NextResponse.json({
        response: bookingResponse.message,
        type: "booking",
        sessionId: currentSessionId,
        bookingMode: !bookingResponse.completed,
        nextStep: bookingResponse.nextStep,
      })
    }

    if (isSupportMode) {
      const supportFlow = new SupportFlow()
      const supportResponse = await supportFlow.handleSupportRequest(currentSessionId, message, "it")
      return NextResponse.json({
        response: supportResponse.message,
        type: "support",
        sessionId: currentSessionId,
        supportMode: !supportResponse.completed,
      })
    }

    // 2. INTELLIGENZA ARTIFICIALE
    const context = {
      booking_mode: isBookingMode,
      support_mode: isSupportMode,
      knowledgeBase: KNOWLEDGE_BASE,
    }

    const aiResponse = await geminiAI.generateResponse(message, context, "it")
    const responseText = aiResponse.message

    // 3. IL PONTE MIGLIORATO (Mostra risposta AI + Menu)
    if (responseText.includes("[TRIGGER_BOOKING]") || message.toLowerCase().includes("prenota")) {
      // Puliamo il tag dalla risposta dell'AI per mostrarla all'utente
      const cleanAiResponse = responseText.replace("[TRIGGER_BOOKING]", "").trim()

      await sql`
          UPDATE chat_sessions 
          SET booking_mode = true, flow_step = 'booking_start'
          WHERE session_id = ${currentSessionId}
       `
      const bookingFlow = new BookingFlow()
      const bookingResponse = await bookingFlow.handleBookingStep(currentSessionId, "", "booking_start", "it")

      return NextResponse.json({
        // QUI STA LA MAGIA: Uniamo la risposta dell'AI (es. "Certo!") con il menu del booking
        response: cleanAiResponse + "\n\n" + bookingResponse.message,
        type: "booking",
        sessionId: currentSessionId,
        bookingMode: true,
        nextStep: bookingResponse.nextStep,
      })
    }

    return NextResponse.json({
      response: responseText,
      type: "ai",
      sessionId: currentSessionId,
    })
  } catch (error) {
    console.error("Chat Error:", error)
    return NextResponse.json({ error: "Internal Error" }, { status: 500 })
  }
}
