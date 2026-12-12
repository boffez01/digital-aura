import { ChevronDown } from "lucide-react"
import { focusRing } from "./ui-kit"

export type FaqItem = { q: string; a: string }

/** Domande frequenti con <details>: funziona da tastiera e senza JavaScript. */
export default function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className={`flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-lg font-semibold [&::-webkit-details-marker]:hidden ${focusRing}`}>
            {item.q}
            <ChevronDown className="size-5 shrink-0 text-brand transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <p className="max-w-3xl pb-6 text-[17px] leading-relaxed text-[#334155]">{item.a}</p>
        </details>
      ))}
    </div>
  )
}
