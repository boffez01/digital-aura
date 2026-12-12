"use client"

import type { ComponentType } from "react"
import Link from "next/link"
import { ArrowRight, Check, Megaphone, MessagesSquare, MonitorSmartphone, Workflow } from "lucide-react"
import SpotlightCard from "./spotlight-card"
import { MiniChat, MiniFlow, MiniSite, MiniSocial } from "./visuals/minis"
import { focusRing } from "./ui-kit"

type Service = { href: string; title: string; text: string; points: string[] }
const ICONS: ComponentType<{ className?: string }>[] = [MessagesSquare, Workflow, MonitorSmartphone, Megaphone]
const MINIS = [MiniChat, MiniFlow, MiniSite, MiniSocial]

/** I 4 servizi, tutti leggibili insieme, ognuno con una piccola animazione in alto. */
export default function ServiceCards({ services, discover }: { services: Service[]; discover: string }) {
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-2">
      {services.map((service, i) => {
        const Icon = ICONS[i]
        const Mini = MINIS[i]
        return (
          <SpotlightCard key={service.href} className="flex flex-col rounded-2xl border border-line bg-white transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] hover:-translate-y-1 hover:shadow-2xl hover:shadow-ink/10">
            <div className="relative h-44 overflow-hidden rounded-t-2xl bg-ink" aria-hidden>
              <div className="absolute inset-0 bg-[radial-gradient(rgba(169,188,208,0.14)_1px,transparent_1px)] [background-size:18px_18px]" />
              <div className="absolute -right-16 -top-16 size-56 rounded-full bg-[radial-gradient(circle,rgba(10,155,216,0.28),transparent_65%)]" />
              <div className="relative h-full"><Mini /></div>
            </div>
            <div className="relative flex flex-1 flex-col p-6 md:p-7">
              <div className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf4fc] text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                  <Icon className="size-5" />
                </span>
                <h3 className="font-display text-2xl font-semibold">{service.title}</h3>
              </div>
              <p className="mt-4 text-[17px] leading-relaxed text-[#334155]">{service.text}</p>
              <ul className="mt-5 space-y-2">
                {service.points.map((point) => (
                  <li key={point} className="flex gap-2.5"><Check className="mt-1 size-4 shrink-0 text-brand" aria-hidden />{point}</li>
                ))}
              </ul>
              <Link href={service.href} className={`mt-6 inline-flex w-fit items-center gap-1.5 rounded font-semibold text-brand hover:text-brand-deep ${focusRing}`}>
                {discover}<span className="sr-only">: {service.title}</span>
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </Link>
            </div>
          </SpotlightCard>
        )
      })}
    </div>
  )
}
