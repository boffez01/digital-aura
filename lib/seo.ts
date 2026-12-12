import type { Metadata } from "next"

const OG_IMAGE = { url: "/og-image.png", width: 1200, height: 630, alt: "Praxis Futura: chatbot, automazioni e siti web per PMI" }

/** Metadati di una pagina: titolo, descrizione, indirizzo canonico e anteprima per i social. */
export function pageMeta({ title, description, path, index = true }: { title: string; description: string; path: string; index?: boolean }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: index ? undefined : { index: false, follow: false },
    openGraph: { type: "website", locale: "it_IT", siteName: "Praxis Futura", url: path, title, description, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  }
}
