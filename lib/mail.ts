import type { Email } from "@/lib/emails"

const SITE_EMAIL = "info@praxisfutura.com"
export const ownerEmail = () => process.env.NOTIFY_EMAIL || SITE_EMAIL

/** Invio tramite Resend. Se manca la chiave non blocca nulla: scrive solo un avviso nei log. */
export async function sendMail(to: string, email: Email, options: { ics?: string; replyTo?: string } = {}): Promise<boolean> {
  const key = process.env.RESEND_API_KEY
  if (!key) {
    console.warn(`Email non inviata (RESEND_API_KEY mancante): ${email.subject}`)
    return false
  }
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || `Praxis Futura <${SITE_EMAIL}>`,
        to: [to],
        reply_to: options.replyTo || ownerEmail(),
        subject: email.subject,
        html: email.html,
        text: email.text,
        attachments: options.ics ? [{ filename: "appuntamento.ics", content: Buffer.from(options.ics).toString("base64") }] : undefined,
      }),
    })
    if (!response.ok) console.error("Errore Resend:", response.status, await response.text())
    return response.ok
  } catch (error) {
    console.error("Errore invio email:", error)
    return false
  }
}

/** Notifica a te. replyTo = email del cliente, così rispondi direttamente a lui. */
export const notifyOwner = (email: Email, replyTo?: string) => sendMail(ownerEmail(), email, { replyTo })
