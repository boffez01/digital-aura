import { neon } from "@neondatabase/serverless"

let client: ReturnType<typeof neon> | null = null
let ready: Promise<void> | null = null

export async function sql(strings: TemplateStringsArray, ...values: unknown[]): Promise<any[]> {
  client ??= neon(process.env.DATABASE_URL!)
  return (await client(strings, ...values)) as any[]
}

async function createSchema() {
  await sql`CREATE TABLE IF NOT EXISTS contacts (
    id SERIAL PRIMARY KEY, name VARCHAR(255) NOT NULL, email VARCHAR(255) NOT NULL,
    message TEXT NOT NULL, created_at TIMESTAMP DEFAULT NOW())`
  await sql`ALTER TABLE contacts ADD COLUMN IF NOT EXISTS message TEXT`
  await sql`ALTER TABLE contacts ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT NOW()`
  await sql`ALTER TABLE contacts ADD COLUMN IF NOT EXISTS phone VARCHAR(50)`
  await sql`ALTER TABLE contacts ADD COLUMN IF NOT EXISTS company VARCHAR(255)`
  await sql`ALTER TABLE contacts ADD COLUMN IF NOT EXISTS service_type VARCHAR(100)`
  await sql`ALTER TABLE contacts ADD COLUMN IF NOT EXISTS status VARCHAR(50) DEFAULT 'pending'`
  await sql`ALTER TABLE contacts ADD COLUMN IF NOT EXISTS notes TEXT`
  await sql`CREATE TABLE IF NOT EXISTS bookings (
    id SERIAL PRIMARY KEY, service VARCHAR(100) NOT NULL, day VARCHAR(10) NOT NULL, slot VARCHAR(5) NOT NULL,
    name VARCHAR(255) NOT NULL, email VARCHAR(255) NOT NULL, phone VARCHAR(50), message TEXT,
    status VARCHAR(20) NOT NULL DEFAULT 'pending', token VARCHAR(64) NOT NULL, created_at TIMESTAMP DEFAULT NOW())`
  // Impedisce due prenotazioni attive sullo stesso orario
  await sql`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS lang VARCHAR(2) DEFAULT 'it'`
  await sql`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS meet_url VARCHAR(300)`
  await sql`CREATE UNIQUE INDEX IF NOT EXISTS bookings_active_slot ON bookings (day, slot) WHERE status IN ('pending','confirmed')`
  await sql`CREATE TABLE IF NOT EXISTS blocked_days (day VARCHAR(10) PRIMARY KEY)`
}

/**
 * Crea le tabelle che mancano. Non modifica né cancella dati esistenti.
 * Due richieste contemporanee possono scontrarsi mentre creano la stessa tabella
 * (Postgres risponde con errore anche con IF NOT EXISTS): in quel caso si riprova.
 */
export function ensureSchema() {
  ready ??= (async () => {
    for (let attempt = 1; ; attempt++) {
      try {
        return await createSchema()
      } catch (error) {
        if (attempt === 4) throw error
        await new Promise((resolve) => setTimeout(resolve, attempt * 250))
      }
    }
  })().catch((error) => {
    ready = null
    throw error
  })
  return ready
}
