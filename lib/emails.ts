import { BUSINESS, SERVICES } from "@/lib/site"

/* Email con la grafica del sito. Ogni modello restituisce oggetto, HTML e testo semplice.
   Tutto ciò che arriva dai moduli passa da esc(): nessun HTML inserito dagli utenti. */

export type Lang = "it" | "en"
type Tone = "green" | "amber" | "red" | "blue"
type Button = { label: string; href: string; primary?: boolean }

export type Email = { subject: string; html: string; text: string }

export const siteUrl = () => process.env.NEXT_PUBLIC_SITE_URL || "https://www.praxisfutura.com"
export const asLang = (value: unknown): Lang => (value === "en" ? "en" : "it")

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;")

/** Solo il nome di battesimo, solo lettere: nelle email ai clienti non finisce testo libero. */
export function firstName(name: string) {
  return (name.trim().split(/\s+/)[0] || "").replace(/[^\p{L}'-]/gu, "").slice(0, 24)
}

export function serviceLabel(service: string, lang: Lang) {
  const found = SERVICES.find((s) => s.it === service || s.en === service)
  return found ? found[lang] : service
}

/** "lunedì 4 gennaio 2027" / "Monday 4 January 2027" */
export function longDate(day: string, lang: Lang) {
  const date = new Date(`${day}T12:00:00Z`)
  return date.toLocaleDateString(lang === "it" ? "it-IT" : "en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
}

const TONES: Record<Tone, [string, string]> = {
  green: ["#e3f6ee", "#0a6b45"],
  amber: ["#fff4dc", "#8a5a00"],
  red: ["#fdecea", "#b42318"],
  blue: ["#eaf4fc", "#08569c"],
}
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif"

interface Layout {
  lang: Lang
  preheader: string
  badge?: { text: string; tone: Tone }
  title: string
  intro: string[]
  rows?: [string, string][]
  quote?: string
  buttons?: Button[]
  links?: { label: string; href: string }[]
  note?: string
  reason: string
}

function render(l: Layout): { html: string; text: string } {
  const site = siteUrl()
  const it = l.lang === "it"
  const badge = l.badge
    ? `<span style="display:inline-block;padding:5px 12px;border-radius:999px;background:${TONES[l.badge.tone][0]};color:${TONES[l.badge.tone][1]};font-size:13px;font-weight:700;">${esc(l.badge.text)}</span>`
    : ""
  const rows = l.rows?.length
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:24px 0 4px;background:#f4f8fb;border-radius:12px;border-collapse:separate;">
        ${l.rows
          .map(
            ([k, v], i) => `<tr><td style="padding:${i ? "0" : "16px"} 20px 14px;">
              <div style="font-size:13px;color:#64748b;">${esc(k)}</div>
              <div style="margin-top:2px;font-size:16px;font-weight:600;color:#0b1f33;white-space:pre-line;">${esc(v)}</div>
            </td></tr>`,
          )
          .join("")}
      </table>`
    : ""
  const quote = l.quote
    ? `<div style="margin:20px 0 0;padding:14px 18px;border-left:3px solid #0a9bd8;background:#f4f8fb;border-radius:0 10px 10px 0;font-size:15px;line-height:1.6;color:#334155;white-space:pre-line;">${esc(l.quote)}</div>`
    : ""
  const buttons = l.buttons?.length
    ? `<div style="margin:26px 0 0;">${l.buttons
        .map(
          (b) => `<a href="${esc(b.href)}" style="display:inline-block;margin:0 8px 10px 0;padding:13px 22px;border-radius:10px;font-size:15px;font-weight:700;line-height:1.2;text-decoration:none;${
            b.primary ? "background:#08569c;color:#ffffff;border:1px solid #08569c;" : "background:#ffffff;color:#08569c;border:1px solid #c9d8e6;"
          }">${esc(b.label)}</a>`,
        )
        .join("")}</div>`
    : ""
  const links = l.links?.length
    ? `<p style="margin:6px 0 0;font-size:14px;color:#64748b;">${l.links.map((x) => `<a href="${esc(x.href)}" style="color:#08569c;">${esc(x.label)}</a>`).join(" &nbsp;·&nbsp; ")}</p>`
    : ""
  const note = l.note ? `<p style="margin:24px 0 0;padding-top:20px;border-top:1px solid #e6edf3;font-size:14px;line-height:1.6;color:#64748b;">${esc(l.note)}</p>` : ""

  const html = `<!DOCTYPE html>
<html lang="${l.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(l.title)}</title></head>
<body style="margin:0;padding:0;background:#eef2f6;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(l.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef2f6;font-family:${FONT};">
<tr><td align="center" style="padding:32px 12px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;">
    <tr><td style="padding:0 4px 20px;"><a href="${site}"><img src="${site}/praxis-futura-logo.png" width="200" height="18" alt="Praxis Futura" style="display:block;border:0;width:200px;height:auto;"></a></td></tr>
    <tr><td style="background:#ffffff;border:1px solid #dce4ec;border-radius:16px;overflow:hidden;">
      <div style="height:4px;background:#08569c;background-image:linear-gradient(90deg,#08569c,#0a9bd8);"></div>
      <div style="padding:32px 32px 30px;">
        ${badge}
        <h1 style="margin:${badge ? "16px" : "0"} 0 0;font-size:24px;line-height:1.3;color:#0b1f33;">${esc(l.title)}</h1>
        ${l.intro.map((p) => `<p style="margin:12px 0 0;font-size:16px;line-height:1.6;color:#334155;">${esc(p)}</p>`).join("")}
        ${rows}${quote}${buttons}${links}${note}
      </div>
    </td></tr>
    <tr><td style="padding:22px 8px 0;text-align:center;font-size:13px;line-height:1.6;color:#64748b;">
      <strong style="color:#334155;">Praxis Futura</strong> · ${esc(BUSINESS.street)}, ${esc(BUSINESS.city)} · P.IVA ${BUSINESS.vat}<br>
      <a href="${site}" style="color:#64748b;">praxisfutura.com</a> · <a href="mailto:${BUSINESS.email}" style="color:#64748b;">${BUSINESS.email}</a> · <a href="${site}/privacy" style="color:#64748b;">${it ? "Privacy" : "Privacy policy"}</a><br>
      <span style="color:#94a3b8;">${esc(l.reason)}</span>
    </td></tr>
  </table>
</td></tr></table>
</body></html>`

  const text = [
    l.title,
    "",
    ...l.intro,
    ...(l.rows?.length ? ["", ...l.rows.map(([k, v]) => `${k}: ${v}`)] : []),
    ...(l.quote ? ["", l.quote] : []),
    ...(l.buttons?.length ? ["", ...l.buttons.map((b) => `${b.label}: ${b.href}`)] : []),
    ...(l.links?.length ? l.links.map((x) => `${x.label}: ${x.href}`) : []),
    ...(l.note ? ["", l.note] : []),
    "",
    "--",
    `Praxis Futura · ${BUSINESS.street}, ${BUSINESS.city} · P.IVA ${BUSINESS.vat}`,
    `${site} · Privacy: ${site}/privacy`,
  ].join("\n")
  return { html, text }
}

const mail = (subject: string, layout: Layout): Email => ({ subject, ...render(layout) })

export type BookingInfo = { service: string; day: string; slot: string; name: string; email: string; phone?: string | null; message?: string | null }

const when = (b: BookingInfo, lang: Lang) => `${longDate(b.day, lang)}, ${lang === "it" ? "ore" : "at"} ${b.slot}`
const bookingRows = (b: BookingInfo, lang: Lang, where?: string): [string, string][] =>
  lang === "it"
    ? [["Servizio", serviceLabel(b.service, lang)], ["Quando", `${when(b, lang)} (ora italiana)`], ["Dove", where || "Videochiamata su Google Meet"], ["Durata", "30 minuti, gratuita"]]
    : [["Service", serviceLabel(b.service, lang)], ["When", `${when(b, lang)} (Italy time)`], ["Where", where || "Video call on Google Meet"], ["Length", "30 minutes, free"]]
const hello = (name: string, lang: Lang) => {
  const first = firstName(name)
  return lang === "it" ? (first ? `Ciao ${first},` : "Ciao,") : first ? `Hi ${first},` : "Hi,"
}

/* ---------- Email ai clienti ---------- */

export function bookingReceived(b: BookingInfo, lang: Lang, cancelUrl: string): Email {
  const it = lang === "it"
  return mail(it ? "Abbiamo ricevuto la tua richiesta di consulenza" : "We received your consultation request", {
    lang,
    preheader: it ? `Richiesta per ${when(b, lang)}: ti scriviamo per confermarla.` : `Request for ${when(b, lang)}: we will email you to confirm.`,
    badge: { text: it ? "In attesa di conferma" : "Awaiting confirmation", tone: "amber" },
    title: it ? "Richiesta ricevuta" : "Request received",
    intro: [hello(b.name, lang), it ? "grazie per aver prenotato una consulenza. Controlliamo l'agenda e ti scriviamo per confermare l'orario." : "thanks for booking a consultation. We will check the calendar and email you to confirm the time."],
    rows: bookingRows(b, lang, it ? "Google Meet: il link arriva con la conferma" : "Google Meet: the link comes with the confirmation"),
    buttons: [{ label: it ? "Annulla la richiesta" : "Cancel the request", href: cancelUrl }],
    note: it ? "Vuoi aggiungere dettagli o cambiare orario? Rispondi a questa email." : "Want to add details or change the time? Just reply to this email.",
    reason: it ? "Ricevi questa email perché hai prenotato su praxisfutura.com." : "You are receiving this email because you booked on praxisfutura.com.",
  })
}

export function bookingConfirmed(b: BookingInfo, lang: Lang, urls: { meet?: string | null; calendar: string; google: string; cancel: string }): Email {
  const it = lang === "it"
  const meet = urls.meet
  const where = meet
    ? `Google Meet\n${meet}`
    : it ? "Google Meet: ti mandiamo il link prima dell'appuntamento" : "Google Meet: we'll send you the link before the appointment"
  const calendarButtons: Button[] = [{ label: it ? "Aggiungi al calendario" : "Add to calendar", href: urls.calendar, primary: !meet }, { label: "Google Calendar", href: urls.google }]
  return mail(it ? `Consulenza confermata: ${when(b, lang)}` : `Consultation confirmed: ${when(b, lang)}`, {
    lang,
    preheader: meet
      ? it ? "Ti aspettiamo su Google Meet. Dentro trovi il link per entrare." : "See you on Google Meet. The link to join is inside."
      : it ? "Ti aspettiamo. Aggiungi l'appuntamento al calendario." : "See you then. Add the appointment to your calendar.",
    badge: { text: it ? "Confermato" : "Confirmed", tone: "green" },
    title: it ? "La tua consulenza è confermata" : "Your consultation is confirmed",
    intro: [
      hello(b.name, lang),
      it
        ? "ti aspettiamo in videochiamata su Google Meet. In 30 minuti ci racconti come lavori oggi e vediamo insieme cosa si può migliorare."
        : "see you on a Google Meet video call. In 30 minutes you tell us how you work today and we look together at what can be improved.",
    ],
    rows: bookingRows(b, lang, where),
    buttons: meet ? [{ label: it ? "Entra su Google Meet" : "Join on Google Meet", href: meet, primary: true }, ...calendarButtons] : calendarButtons,
    links: [{ label: it ? "Non puoi più? Annulla l'appuntamento" : "Can't make it? Cancel the appointment", href: urls.cancel }],
    note: it
      ? "Basta aprire il link all'orario indicato: dal computer funziona nel browser, dal telefono con l'app Google Meet. Trovi l'appuntamento anche in allegato (appuntamento.ics). Per spostarlo o fare domande, rispondi a questa email."
      : "Just open the link at the scheduled time: on a computer it works in the browser, on a phone with the Google Meet app. The appointment is also attached (appuntamento.ics). To move it or ask anything, just reply to this email.",
    reason: it ? "Ricevi questa email perché hai prenotato su praxisfutura.com." : "You are receiving this email because you booked on praxisfutura.com.",
  })
}

export function bookingCancelled(b: BookingInfo, lang: Lang, bookUrl: string): Email {
  const it = lang === "it"
  return mail(it ? "Il tuo appuntamento è stato annullato" : "Your appointment has been cancelled", {
    lang,
    preheader: it ? "Scegli un nuovo orario quando vuoi." : "Pick a new time whenever you like.",
    badge: { text: it ? "Annullato" : "Cancelled", tone: "red" },
    title: it ? "Appuntamento annullato" : "Appointment cancelled",
    intro: [hello(b.name, lang), it ? "purtroppo l'appuntamento qui sotto è stato annullato. Ci scusiamo per il cambio: puoi scegliere subito un altro orario." : "unfortunately the appointment below has been cancelled. Sorry for the change: you can pick another time right away."],
    rows: bookingRows(b, lang).slice(0, 2),
    buttons: [{ label: it ? "Prenota un nuovo orario" : "Book a new time", href: bookUrl, primary: true }],
    note: it ? "Per qualsiasi domanda rispondi a questa email." : "For any question, just reply to this email.",
    reason: it ? "Ricevi questa email perché hai prenotato su praxisfutura.com." : "You are receiving this email because you booked on praxisfutura.com.",
  })
}

export function contactReceived(name: string, lang: Lang, bookUrl: string): Email {
  const it = lang === "it"
  return mail(it ? "Abbiamo ricevuto il tuo messaggio" : "We received your message", {
    lang,
    preheader: it ? "Ti rispondiamo il prima possibile." : "We will get back to you as soon as possible.",
    badge: { text: it ? "Messaggio ricevuto" : "Message received", tone: "blue" },
    title: it ? "Grazie, ti rispondiamo presto" : "Thanks, we'll be in touch soon",
    intro: [
      hello(name, lang),
      it ? "abbiamo ricevuto il tuo messaggio. Lo legge direttamente chi segue i progetti e ti rispondiamo il prima possibile." : "we received your message. It is read directly by the person who runs the projects, and we will reply as soon as possible.",
    ],
    rows: [[it ? "Orari" : "Hours", BUSINESS.hours[lang]], [it ? "Telefono" : "Phone", BUSINESS.phone]],
    buttons: [{ label: it ? "Prenota una consulenza gratuita" : "Book a free consultation", href: bookUrl, primary: true }],
    note: it ? "Se ti viene in mente altro, rispondi pure a questa email." : "If anything else comes to mind, just reply to this email.",
    reason: it ? "Ricevi questa email perché ci hai scritto da praxisfutura.com." : "You are receiving this email because you wrote to us on praxisfutura.com.",
  })
}

/* ---------- Email a te (sempre in italiano) ---------- */

const OWNER_REASON = "Notifica automatica del sito praxisfutura.com."

export function ownerNewBooking(b: BookingInfo, lang: Lang, adminUrl: string): Email {
  return mail(`Nuova richiesta: ${b.name}, ${longDate(b.day, "it")} ore ${b.slot}`, {
    lang: "it",
    preheader: `${serviceLabel(b.service, "it")} · ${b.email}`,
    badge: { text: "Da confermare", tone: "amber" },
    title: "Nuova richiesta di consulenza",
    intro: ["Qualcuno ha prenotato dal sito. Dall'agenda incolla il link Google Meet e conferma: il cliente riceve in automatico l'email con il link."],
    rows: [
      ["Quando", `${longDate(b.day, "it")}, ore ${b.slot}`],
      ["Servizio", serviceLabel(b.service, "it")],
      ["Nome", b.name],
      ["Email", b.email],
      ["Telefono", b.phone || "-"],
      ["Lingua del sito", lang === "it" ? "Italiano" : "Inglese"],
    ],
    quote: b.message || undefined,
    buttons: [{ label: "Apri l'agenda", href: adminUrl, primary: true }, { label: `Rispondi a ${firstName(b.name) || "cliente"}`, href: `mailto:${b.email}` }],
    reason: OWNER_REASON,
  })
}

export function ownerBookingCancelled(b: BookingInfo, adminUrl: string): Email {
  return mail(`Annullata: ${b.name}, ${longDate(b.day, "it")} ore ${b.slot}`, {
    lang: "it",
    preheader: "Il cliente ha annullato dal link nell'email.",
    badge: { text: "Annullata dal cliente", tone: "red" },
    title: "Un cliente ha annullato",
    intro: [`${b.name} ha annullato l'appuntamento dal link nell'email. L'orario è di nuovo libero.`],
    rows: [["Quando", `${longDate(b.day, "it")}, ore ${b.slot}`], ["Servizio", serviceLabel(b.service, "it")], ["Email", b.email]],
    buttons: [{ label: "Apri l'agenda", href: adminUrl, primary: true }],
    reason: OWNER_REASON,
  })
}

export type ContactInfo = { name: string; email: string; phone?: string; company?: string; service?: string; message: string }

export function ownerNewContact(c: ContactInfo, lang: Lang): Email {
  return mail(`Nuovo contatto: ${c.name}${c.company ? ` (${c.company})` : ""}`, {
    lang: "it",
    preheader: c.message.slice(0, 90),
    badge: { text: "Nuovo messaggio", tone: "blue" },
    title: `${c.name} ti ha scritto`,
    intro: ["Messaggio arrivato dal modulo contatti del sito. Rispondendo a questa email scrivi direttamente al cliente."],
    rows: [
      ["Email", c.email],
      ["Telefono", c.phone || "-"],
      ["Azienda", c.company || "-"],
      ["Servizio", c.service || "-"],
      ["Lingua del sito", lang === "it" ? "Italiano" : "Inglese"],
    ],
    quote: c.message,
    buttons: [{ label: `Rispondi a ${firstName(c.name) || "cliente"}`, href: `mailto:${c.email}`, primary: true }],
    reason: OWNER_REASON,
  })
}
