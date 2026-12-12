import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    ["", 1.0], ["/services/chatbot", 0.9], ["/services/ai-automation", 0.9], ["/services/web-development", 0.9],
    ["/services/ai-marketing", 0.9], ["/appointments", 0.8], ["/privacy", 0.2], ["/cookies", 0.2], ["/terms", 0.2],
  ] as const
  return pages.map(([path, priority]) => ({ url: `${SITE_URL}${path}`, lastModified: new Date("2026-12-12"), priority }))
}
