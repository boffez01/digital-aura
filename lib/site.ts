/** Dati dell'attività: un solo punto da aggiornare per tutto il sito. */
export const SITE_URL = "https://www.praxisfutura.com"

export const BUSINESS = {
  name: "Praxis Futura",
  vat: "04799870987",
  street: "Via dei Mille 5",
  city: "Brescia",
  province: "BS",
  email: "info@praxisfutura.com",
  phone: "+39 350 021 6480",
  phoneHref: "+393500216480",
  hours: { it: "Lun–Ven 9:00–18:00", en: "Mon–Fri 9am–6pm (CET)" },
  instagram: "https://www.instagram.com/praxis_futura/",
  tiktok: "https://www.tiktok.com/@praxisfutura",
}

export const ADDRESS = `${BUSINESS.street}, ${BUSINESS.city} (${BUSINESS.province})`

export const SERVICES = [
  { slug: "chatbot", it: "Chatbot e assistenti AI", en: "Chatbots and AI assistants" },
  { slug: "ai-automation", it: "Automazione dei processi", en: "Process automation" },
  { slug: "web-development", it: "Siti web", en: "Websites" },
  { slug: "ai-marketing", it: "Marketing con l'AI", en: "AI-assisted marketing" },
] as const
