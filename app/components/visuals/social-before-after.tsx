"use client"

import { useState } from "react"
import { Check, Clapperboard, Link2, Megaphone, MessageCircle, X } from "lucide-react"
import { useLanguage } from "../../contexts/language-context"
import { focusRing } from "../ui-kit"

/* Colori delle "foto" del profilo di esempio: prima a caso, dopo con uno stile coerente. */
const BEFORE_GRID = ["bg-[#9aa5b1]", "bg-[#d9d2c3]", "bg-[#6b7f5e]", "", "bg-[#c9b8a6]", "", "bg-[#7d8a96]", "", ""]
const AFTER_GRID = [
  "from-[#3b2417] to-[#c4703c]", "from-[#f3ece2] to-[#e0a040]", "from-[#5c3a24] to-[#d9894e]",
  "from-[#e0a040] to-[#7a3b22]", "from-[#3b2417] to-[#9a5530]", "from-[#f7d58b] to-[#c4703c]",
  "from-[#7a3b22] to-[#f3ece2]", "from-[#c4703c] to-[#3b2417]", "from-[#e9c79a] to-[#8a4a2a]",
]

export default function SocialBeforeAfter() {
  const { language } = useLanguage()
  const it = language === "it"
  const [after, setAfter] = useState(true)

  const notes = it
    ? [
        ["Foto profilo e bio vuote", "Logo, orari e cosa offri in due righe"],
        ["Nessun link per contattarti", "Link per prenotare o scrivere subito"],
        ["Ultimo post 8 mesi fa", "3 post e reel a settimana, sempre in tema"],
        ["Foto scattate a caso", "Stile riconoscibile in ogni contenuto"],
        ["Messaggi senza risposta", "Risposte a commenti e messaggi in giornata"],
        ["Nessuna pubblicità", "Inserzioni mirate a chi abita in zona"],
      ]
    : [
        ["Empty profile photo and bio", "Logo, hours and what you offer in two lines"],
        ["No link to contact you", "A link to book or message straight away"],
        ["Last post 8 months ago", "3 posts and reels a week, always on topic"],
        ["Random photos", "A recognizable style in every piece"],
        ["Unanswered messages", "Comments and messages answered the same day"],
        ["No advertising", "Ads aimed at people who live nearby"],
      ]

  const tab = (on: boolean) =>
    `flex-1 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${focusRing} ${on ? "bg-ink text-white shadow" : "text-[#334155] hover:text-ink"}`

  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-12">
      <div className="min-w-0">
        <div className="mx-auto mb-4 flex max-w-[340px] rounded-full border border-line bg-white p-1" role="group" aria-label={it ? "Confronta il profilo" : "Compare the profile"}>
          <button type="button" className={tab(!after)} aria-pressed={!after} onClick={() => setAfter(false)}>{it ? "Prima" : "Before"}</button>
          <button type="button" className={tab(after)} aria-pressed={after} onClick={() => setAfter(true)}>{it ? "Con noi" : "With us"}</button>
        </div>

        {/* Profilo di esempio */}
        <div className="mx-auto max-w-[340px] overflow-hidden rounded-[1.6rem] border border-line bg-white shadow-xl shadow-ink/10" aria-hidden>
          <div key={after ? "a" : "b"} className="showcase-in p-4">
            <div className="flex items-center gap-4">
              {after ? (
                <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#f9a03f] via-[#e1306c] to-[#833ab4] p-[3px]">
                  <span className="flex size-full items-center justify-center rounded-full bg-[#3b2417] font-display text-lg font-bold text-[#f3d9b1]">OL</span>
                </span>
              ) : (
                <span className="size-16 shrink-0 rounded-full bg-[#e5e9ee]" />
              )}
              <div className="grid flex-1 grid-cols-3 text-center text-[12px] leading-tight text-[#334155]">
                {(after ? [["212", "post"], ["3.480", "follower"], ["180", it ? "seguiti" : "following"]] : [["14", "post"], ["96", "follower"], ["310", it ? "seguiti" : "following"]]).map(([n, l]) => (
                  <span key={l}><b className="block text-[15px] text-ink">{n}</b>{l}</span>
                ))}
              </div>
            </div>
            <p className="mt-3 text-[13px] font-semibold text-ink">{after ? "Osteria Lume" : "osteria_lume_bs"}</p>
            {after ? (
              <>
                <p className="text-[12.5px] leading-snug text-[#334155]">{it ? "Cucina di stagione a Brescia 🍂 Pranzo e cena, chiuso il lunedì" : "Seasonal food in Brescia 🍂 Lunch and dinner, closed Mondays"}</p>
                <p className="mt-1 flex items-center gap-1 text-[12.5px] font-semibold text-brand"><Link2 className="size-3.5" />{it ? "prenota.osterialume.it" : "book.osterialume.it"}</p>
                <div className="mt-3 flex gap-3">
                  {(it ? ["Menù", "Eventi", "Recensioni"] : ["Menu", "Events", "Reviews"]).map((h, i) => (
                    <span key={h} className="flex flex-col items-center gap-1 text-[11px] text-[#334155]">
                      <span className={`size-12 rounded-full border-2 border-white bg-gradient-to-br ring-1 ring-line ${AFTER_GRID[i * 3]}`} />{h}
                    </span>
                  ))}
                </div>
              </>
            ) : (
              <>
                <p className="text-[12.5px] italic text-[#64748b]">{it ? "Nessuna biografia" : "No bio"}</p>
                <p className="mt-1 text-[12.5px] italic text-[#64748b]">{it ? "Nessun link" : "No link"}</p>
                <div className="mt-3 flex gap-3">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="flex flex-col items-center gap-1 text-[11px] text-transparent">
                      <span className="size-12 rounded-full border-2 border-dashed border-[#cbd5e1]" />–
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
          <div className="grid grid-cols-3 gap-0.5">
            {(after ? AFTER_GRID : BEFORE_GRID).map((c, i) => (
              <div key={`${after}-${i}`} className={`card-pop relative aspect-square ${after ? `bg-gradient-to-br ${c}` : c || "bg-[#f1f4f7]"}`} style={{ animationDelay: `${i * 40}ms` }}>
                {after && i === 0 && <span className="absolute left-1.5 top-1.5 flex items-center gap-1 rounded bg-black/55 px-1.5 py-0.5 text-[10px] font-semibold text-white"><Megaphone className="size-3" />{it ? "Sponsor" : "Ad"}</span>}
                {after && (i === 1 || i === 5) && <Clapperboard className="absolute right-1.5 top-1.5 size-4 text-white drop-shadow" />}
              </div>
            ))}
          </div>
          <div className={`flex items-center gap-2 px-4 py-3 text-[12.5px] font-semibold ${after ? "text-[#0a6b45]" : "text-[#b42318]"}`}>
            <MessageCircle className="size-4" />
            {after ? (it ? "Tutti i messaggi hanno una risposta" : "Every message has a reply") : (it ? "7 messaggi senza risposta" : "7 unanswered messages")}
          </div>
        </div>
        <p className="mt-3 text-center text-[13px] text-[#475569]">{it ? "Profilo di esempio, dati inventati" : "Sample profile, made-up data"}</p>
      </div>

      {/* Cosa cambia */}
      <div className="min-w-0">
        <h3 className="font-display text-xl font-semibold">{after ? (it ? "Cosa facciamo noi" : "What we take care of") : (it ? "Cosa vede oggi un cliente" : "What a customer sees today")}</h3>
        <ul className="mt-5 space-y-3" aria-live="polite">
          {notes.map(([before, done], i) => (
            <li key={`${after}-${i}`} className="card-pop flex gap-3 rounded-xl border border-line bg-white p-3.5" style={{ animationDelay: `${i * 50}ms` }}>
              <span className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full ${after ? "bg-[#e3f6ee] text-[#0a6b45]" : "bg-[#fdecea] text-[#b42318]"}`}>
                {after ? <Check className="size-3.5" aria-hidden /> : <X className="size-3.5" aria-hidden />}
              </span>
              <span className="text-[15.5px] leading-snug text-[#334155]">{after ? done : before}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-[15px] leading-relaxed text-[#334155]">
          {it
            ? "L'AI ci aiuta a preparare idee, testi e varianti delle inserzioni più in fretta. Ogni contenuto lo controlliamo noi e lo approvi tu."
            : "AI helps us prepare ideas, copy and ad variants faster. We check every piece and you approve it."}
        </p>
      </div>
    </div>
  )
}
