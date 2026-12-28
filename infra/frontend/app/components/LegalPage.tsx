import type { ReactNode } from "react"
import SiteNav from "./SiteNav"
import SiteFooter from "./home/SiteFooter"

export const LEGAL_UPDATED = "October 26, 2026"
export const CONTACT_EMAIL = "help@lawrora.com"

export function LegalSection({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="text-[22px] font-semibold tracking-tight mb-4">{title}</h2>
      <div className="space-y-4 text-[16px] leading-relaxed text-[#1a1a1a]/80 [&_strong]:text-[#1a1a1a] [&_a]:text-[#1a1a1a] [&_a]:underline [&_a]:underline-offset-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2">
        {children}
      </div>
    </section>
  )
}

export default function LegalPage({ title, intro, children }: { title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <main className="min-h-screen bg-[#fafaf8] text-[#1a1a1a]" style={{ colorScheme: "light" }}>
      <SiteNav />
      <article className="mx-auto max-w-3xl px-6 pt-36 pb-24">
        <h1 className="text-[clamp(2.3rem,4.4vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.04em] mb-4">{title}</h1>
        <p className="text-[14px] text-[#1a1a1a]/65 mb-10">Last updated {LEGAL_UPDATED}</p>
        <div className="text-[16px] leading-relaxed text-[#1a1a1a]/80 mb-12">{intro}</div>
        <div className="space-y-12">{children}</div>
      </article>
      <SiteFooter />
    </main>
  )
}
