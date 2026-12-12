# Gestionale (al posto di Zoho)

Variabili da aggiungere su Vercel (Settings > Environment Variables):

| Variabile | A cosa serve |
|---|---|
| ADMIN_PASSWORD | Password di /admin (utente: admin). Senza, l'area resta chiusa |
| RESEND_API_KEY | Invio email (account su resend.com, dominio verificato) |
| RESEND_FROM_EMAIL | Mittente, es. `Praxis Futura <info@praxisfutura.com>` |
| NOTIFY_EMAIL | Dove ricevere gli avvisi |

Restano necessarie DATABASE_URL e le chiavi reCAPTCHA. Le variabili ZOHO_* si possono eliminare.
Le tabelle mancanti vengono create al primo utilizzo. Orari: lib/bookings.ts (SLOTS).
