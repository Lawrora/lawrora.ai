import type { Metadata } from "next"
import SiteNav from "../components/SiteNav"
import DemoPageForm from "../components/DemoPageForm"
import SiteFooter from "../components/home/SiteFooter"

export const metadata: Metadata = {
  title: "Request a Demo — See Lawrora Work on Your Real Intake",
  description:
    "30 minutes. No pitch deck. Watch Lawrora capture a lead, qualify a client, and draft a demand letter live on your actual workflow.",
  robots: { index: false, follow: false },
}

// What the visitor will actually see in the call, in the order it happens
const agenda = [
  "A call to your intake line answered and qualified, live",
  "The lead matched to one of your own lawyers",
  "A demand letter drafted from the case file",
]

export default function DemoPage() {
  return (
    <main className="min-h-screen bg-[#fafaf8] text-[#1a1a1a]" style={{ colorScheme: "light" }}>
      <SiteNav />

      <section className="px-6 pb-24 pt-32 md:pb-32 md:pt-40" aria-labelledby="demo-heading">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-20">
          <div className="lg:sticky lg:top-32">
            <h1 id="demo-heading" className="text-[clamp(2.5rem,4.6vw,4.2rem)] font-semibold leading-[1.03] tracking-[-0.04em]">
              See Lawrora answer your intake line.
            </h1>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-[#1a1a1a]/75">
              Thirty minutes on your own workflow, not a slide deck. Bring a real scenario and watch it handled end to end.
            </p>
            <h2 className="mt-12 text-[16px] font-semibold">In 30 minutes you will see</h2>
            <ol className="mt-3 max-w-md">
              {agenda.map((text, i) => (
                <li key={text} className="flex gap-4 border-t border-black/15 py-4 text-[16px] leading-snug last:border-b">
                  <span className="text-[#1a1a1a]/65">{i + 1}</span>
                  {text}
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl border border-black/10 bg-white p-6 md:p-10">
            <h2 className="text-[26px] font-semibold leading-tight tracking-[-0.03em]">Pick a time that suits you.</h2>
            <p className="mt-2 text-[15px] text-[#1a1a1a]/70">You will get a calendar invite straight away.</p>
            <div className="mt-8">
              <DemoPageForm />
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
