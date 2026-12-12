"use client"

import { Fragment, type ReactNode } from "react"
import Link from "next/link"
import Navbar from "./navbar"
import Footer from "./footer"
import { container, linkClass } from "./ui-kit"
import { useLanguage } from "../contexts/language-context"

export type LegalSection = { title: string; body: (string | string[])[] }
export type LegalCopy = { title: string; updated: string; intro?: string; sections: LegalSection[] }

/** Converte [testo](url) in link; il resto resta testo semplice. */
function rich(text: string): ReactNode {
  return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (!match) return <Fragment key={i}>{part}</Fragment>
    const [, label, href] = match
    return href.startsWith("/") || href.startsWith("#") ? (
      <Link key={i} href={href} className={linkClass}>{label}</Link>
    ) : (
      <a key={i} href={href} className={linkClass} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{label}</a>
    )
  })
}

export default function LegalPage({ content, children }: { content: { it: LegalCopy; en: LegalCopy }; children?: ReactNode }) {
  const { language } = useLanguage()
  const c = content[language]
  return (
    <>
      <Navbar />
      <main id="main" className="py-14 md:py-20">
        <article className={`${container} max-w-3xl`}>
          <h1 className="text-balance font-display text-4xl font-bold tracking-tight md:text-5xl">{c.title}</h1>
          <p className="mt-3 text-[#475569]">{c.updated}</p>
          {c.intro && <p className="mt-6 text-lg leading-relaxed text-[#334155]">{rich(c.intro)}</p>}
          {c.sections.map((section) => (
            <section key={section.title} className="mt-10">
              <h2 className="font-display text-2xl font-semibold">{section.title}</h2>
              {section.body.map((block, i) =>
                Array.isArray(block) ? (
                  <ul key={i} className="mt-3 list-disc space-y-2 pl-6 text-[17px] leading-relaxed text-[#334155] marker:text-brand">
                    {block.map((item) => <li key={item}>{rich(item)}</li>)}
                  </ul>
                ) : (
                  <p key={i} className="mt-3 text-[17px] leading-relaxed text-[#334155]">{rich(block)}</p>
                ),
              )}
            </section>
          ))}
          {children}
        </article>
      </main>
      <Footer />
    </>
  )
}
