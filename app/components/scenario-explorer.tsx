"use client"

import { useId, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react"
import { useLanguage } from "../contexts/language-context"
import { focusRing } from "./ui-kit"

type Scenario = { who: string; before: string; after: string; file: string; code: string }

const it: Scenario[] = [
  {
    who: "Impresa edile o artigiano",
    before: "Sei in cantiere e non puoi rispondere al telefono: chi chiama prova con un altro.",
    after: "Un assistente richiama, raccoglie nome, lavoro e urgenza e ti manda il riepilogo su WhatsApp.",
    file: "chiamate-perse.ts",
    code: `telefono.on("chiamataPersa", async (chiamata) => {
  // L'assistente richiama e fa le domande giuste
  const richiesta = await assistente.richiama(chiamata.numero)

  await crm.salva(richiesta)
  await whatsapp.invia(TITOLARE, riepilogo(richiesta))
})`,
  },
  {
    who: "Studio professionale",
    before: "Ogni giorno arrivano per email le stesse domande su orari, documenti e costi.",
    after: "Un chatbot risponde con le informazioni dello studio e fissa gli appuntamenti in agenda.",
    file: "assistente-studio.ts",
    code: `chat.on("domanda", async (msg) => {
  const risposta = await ai.rispondi(msg, { fonti: faqStudio })

  if (risposta.vuoleAppuntamento) {
    const slot = await agenda.primoLibero({ minuti: 30 })
    return msg.proponi(slot)
  }
  return msg.rispondi(risposta.testo)
})`,
  },
  {
    who: "Negozio online",
    before: "I clienti chiedono di spedizioni e taglie la sera, quando nessuno risponde.",
    after: "L'assistente controlla l'ordine, risponde e passa a te solo i casi particolari.",
    file: "supporto-negozio.ts",
    code: `chat.on("domanda", async (msg) => {
  const ordine = await negozio.cercaOrdine(msg.email)
  const risposta = await ai.rispondi(msg, { ordine, politicaResi })

  // Nel dubbio non inventa: passa la conversazione a te
  if (risposta.incerta) return operatore.inoltra(msg)
  return msg.rispondi(risposta.testo)
})`,
  },
  {
    who: "Ufficio amministrativo",
    before: "I dati dei preventivi vengono ricopiati a mano da un file all'altro.",
    after: "Un'automazione legge il PDF e aggiorna foglio di calcolo e gestionale da sola.",
    file: "preventivi.ts",
    code: `email.on("allegato", async (file) => {
  if (!file.nome.endsWith(".pdf")) return

  const dati = await ai.estrai(file, schemaPreventivo)
  await fogli.aggiungiRiga("Preventivi 2026", dati)
  await gestionale.aggiorna(dati.cliente, dati)
})`,
  },
]

const en: Scenario[] = [
  {
    who: "Builder or tradesperson",
    before: "You are on site and can't answer the phone, so callers try someone else.",
    after: "An assistant calls back, collects name, job and urgency and sends you a WhatsApp summary.",
    file: "missed-calls.ts",
    code: `phone.on("missedCall", async (call) => {
  // The assistant calls back and asks the right questions
  const request = await assistant.callBack(call.number)

  await crm.save(request)
  await whatsapp.send(OWNER, summary(request))
})`,
  },
  {
    who: "Professional firm",
    before: "Every day the same questions about hours, documents and fees arrive by email.",
    after: "A chatbot answers with the firm's information and books appointments in the calendar.",
    file: "firm-assistant.ts",
    code: `chat.on("question", async (msg) => {
  const answer = await ai.answer(msg, { sources: firmFaq })

  if (answer.wantsAppointment) {
    const slot = await calendar.firstFree({ minutes: 30 })
    return msg.propose(slot)
  }
  return msg.reply(answer.text)
})`,
  },
  {
    who: "Online shop",
    before: "Customers ask about shipping and sizes in the evening, when nobody answers.",
    after: "The assistant checks the order, answers and only passes special cases to you.",
    file: "shop-support.ts",
    code: `chat.on("question", async (msg) => {
  const order = await shop.findOrder(msg.email)
  const answer = await ai.answer(msg, { order, returnsPolicy })

  // When unsure it doesn't make things up: it hands over to you
  if (answer.unsure) return agent.forward(msg)
  return msg.reply(answer.text)
})`,
  },
  {
    who: "Back office",
    before: "Quote data is copied by hand from one file to another.",
    after: "An automation reads the PDF and updates the spreadsheet and management system on its own.",
    file: "quotes.ts",
    code: `email.on("attachment", async (file) => {
  if (!file.name.endsWith(".pdf")) return

  const data = await ai.extract(file, quoteSchema)
  await sheets.addRow("Quotes 2026", data)
  await erp.update(data.customer, data)
})`,
  },
]

/** Evidenziazione minima del codice: parole chiave, stringhe, commenti, funzioni. */
const KEYWORDS = /^(const|let|await|async|if|return|for|of|new)$/
function highlight(line: string): ReactNode[] {
  const out: ReactNode[] = []
  const re = /(\/\/.*$)|("[^"]*"|`[^`]*`)|(\b[A-Z_]{3,}\b)|(\b[A-Za-z_]\w*)(?=\s*\()|(\b[A-Za-z_]\w*\b)|(\d+)|([{}()[\],.:;=>!&|]+)|(\s+)/g
  let m: RegExpExecArray | null
  let i = 0
  while ((m = re.exec(line))) {
    const [text, comment, str, constant, fn, word, num] = m
    const cls = comment ? "text-[#7d93ab] italic" : str ? "text-[#ffd27a]" : constant ? "text-[#ffb38a]"
      : fn ? "text-white" : word ? (KEYWORDS.test(word) ? "text-signal-soft" : "text-[#c7d5e3]") : num ? "text-[#ffd27a]" : "text-[#7d93ab]"
    out.push(<span key={i++} className={cls}>{text}</span>)
  }
  return out
}

export default function ScenarioExplorer() {
  const { language } = useLanguage()
  const list = language === "it" ? it : en
  const [active, setActive] = useState(0)
  const id = useId()
  const s = list[active]
  const labels = language === "it" ? { list: "Scenari", before: "Oggi", after: "Con l'automazione" } : { list: "Scenarios", before: "Today", after: "With the automation" }

  // Frecce della tastiera per spostarsi tra le schede
  function onKey(event: KeyboardEvent<HTMLButtonElement>) {
    const delta = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : event.key === "ArrowUp" || event.key === "ArrowLeft" ? -1 : 0
    if (!delta) return
    event.preventDefault()
    const next = (active + delta + list.length) % list.length
    setActive(next)
    document.getElementById(`${id}-tab-${next}`)?.focus()
  }

  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-[18rem_1fr] lg:gap-10">
      <div role="tablist" aria-label={labels.list} aria-orientation="vertical" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
        {list.map((item, i) => (
          <button key={item.who} id={`${id}-tab-${i}`} role="tab" type="button" aria-selected={i === active} aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)} onKeyDown={onKey}
            className={`relative shrink-0 rounded-xl border px-4 py-3 text-left font-display text-[17px] font-semibold transition-colors lg:py-4 ${focusRing} ${
              i === active ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-brand"}`}>
            {item.who}
          </button>
        ))}
      </div>

      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`} key={`${language}-${active}`} className="grid min-w-0 gap-6">
        <div className="grid gap-5 sm:grid-cols-2 sm:gap-8">
          <div>
            <p className="text-sm font-semibold text-[#475569]">{labels.before}</p>
            <p className="mt-1 text-lg leading-relaxed text-[#334155]">{s.before}</p>
          </div>
          <div className="border-l-2 border-brand pl-4">
            <p className="text-sm font-semibold text-brand">{labels.after}</p>
            <p className="mt-1 text-lg leading-relaxed">{s.after}</p>
          </div>
        </div>
        <div className="min-w-0 overflow-hidden rounded-xl bg-ink shadow-xl shadow-ink/20">
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
            <span className="size-2.5 rounded-full bg-white/20" /><span className="size-2.5 rounded-full bg-white/20" /><span className="size-2.5 rounded-full bg-white/20" />
            <span className="ml-2 font-mono text-xs text-haze">{s.file}</span>
          </div>
          <pre tabIndex={0} className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-signal p-4 font-mono text-[12px] leading-[1.7] md:text-[13.5px]" aria-label={language === "it" ? "Esempio di codice" : "Code example"}>
            <code>
              {s.code.split("\n").map((line, i) => (
                <span key={i} className="code-line block" style={{ "--i": i } as CSSProperties}>
                  <span className="mr-4 inline-block w-4 select-none text-right text-white/25">{i + 1}</span>
                  {highlight(line)}
                </span>
              ))}
            </code>
          </pre>
        </div>
      </div>
    </div>
  )
}
