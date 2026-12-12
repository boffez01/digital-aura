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

## Privacy e dati (aggiornato dicembre 2026)

- Le richieste di cancellazione dei dati si gestiscono da `/admin`: contatti con "Elimina contatto", prenotazioni con "Elimina dati della prenotazione".
- Le conversazioni del chatbot vengono cancellate automaticamente dopo 24 ore.
- Il chatbot usa l'API Gemini di Google: tieni la fatturazione attiva sul progetto Google (piano a pagamento), altrimenti Google può usare le conversazioni per migliorare i suoi prodotti e l'informativa privacy andrebbe cambiata.
- Le statistiche (Vercel Web Analytics) partono solo dopo il consenso nel banner cookie. Vanno attivate anche nella scheda Analytics del progetto su Vercel.
- Se aggiungi servizi esterni, cookie o nuovi dati raccolti, aggiorna `/privacy` e `/cookies`.
