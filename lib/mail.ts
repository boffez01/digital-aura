const SITE_EMAIL = "info@praxisfutura.com"

/** Invio tramite Resend. Se manca la chiave non blocca nulla: scrive solo un avviso nei log. */
export async function sendMail(to: string, subject: string, text: string, ics?: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY
  if (!key) {
    console.warn(`Email non inviata (RESEND_API_KEY mancante): ${subject}`)
    return false
  }
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || `Praxis Futura <${SITE_EMAIL}>`,
        to: [to],
        reply_to: process.env.NOTIFY_EMAIL || SITE_EMAIL,
        subject,
        text: `${text}\n\n--\nPraxis Futura · Via dei Mille 5, Brescia · P.IVA 04799870987\nhttps://www.praxisfutura.com · Privacy: https://www.praxisfutura.com/privacy`,
        attachments: ics ? [{ filename: "appuntamento.ics", content: Buffer.from(ics).toString("base64") }] : undefined,
      }),
    })
    if (!response.ok) console.error("Errore Resend:", response.status, await response.text())
    return response.ok
  } catch (error) {
    console.error("Errore invio email:", error)
    return false
  }
}

export const notifyOwner = (subject: string, text: string) =>
  sendMail(process.env.NOTIFY_EMAIL || SITE_EMAIL, subject, text)
