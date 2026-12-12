import { pageMeta } from "@/lib/seo"
import { OrganizationStructuredData, WebSiteStructuredData } from "./components/structured-data"
import HomeClient from "./home-client"

export const metadata = {
  ...pageMeta({
    title: "Praxis Futura | Chatbot, automazioni e siti web per PMI",
    description:
      "Chatbot, automazioni e siti web per piccole e medie imprese. Consulenza gratuita di 30 minuti e preventivo scritto prima di iniziare.",
    path: "/",
  }),
  title: { absolute: "Praxis Futura | Chatbot, automazioni e siti web per PMI" },
}

export default function Home() {
  return (
    <>
      <OrganizationStructuredData />
      <WebSiteStructuredData />
      <HomeClient />
    </>
  )
}
