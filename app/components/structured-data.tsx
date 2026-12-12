import { ADDRESS, BUSINESS, SITE_URL } from "@/lib/site"

/** Dati strutturati per Google: solo informazioni vere e verificabili. */
export function OrganizationStructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#organization`,
    name: BUSINESS.name,
    url: SITE_URL,
    logo: `${SITE_URL}/praxis-futura-logo.png`,
    image: `${SITE_URL}/og-image.png`,
    description: "Chatbot, automazioni e siti web per piccole e medie imprese.",
    email: BUSINESS.email,
    telephone: BUSINESS.phoneHref,
    vatID: `IT${BUSINESS.vat}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.street,
      addressLocality: BUSINESS.city,
      addressRegion: BUSINESS.province,
      addressCountry: "IT",
    },
    areaServed: "IT",
    sameAs: [BUSINESS.instagram, BUSINESS.tiktok],
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}

export function WebSiteStructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: BUSINESS.name,
    url: SITE_URL,
    inLanguage: ["it-IT", "en"],
    publisher: { "@id": `${SITE_URL}/#organization` },
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}
