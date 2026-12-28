import type { CSSProperties, ReactNode } from "react"
import { Check, X, type LucideIcon } from "lucide-react"
import PlayOnView from "./PlayOnView"
import Reveal from "./home/Reveal"

// The sections under every product hero: how it works in three plain steps,
// why it matters (without vs with), and what the firm gains.

export type StoryStep = { icon: LucideIcon; title: string; desc: string; visual: ReactNode }
export type StoryGain = { value: string; title: string; desc: string }

export type Story = {
  name: string
  accent: string
  howTitle: ReactNode
  steps: StoryStep[]
  whyTitle: ReactNode
  without: string[]
  with: string[]
  gainTitle: ReactNode
  gains: StoryGain[]
  ctaTitle: string
}

const HEADING = "text-[clamp(1.7rem,3.5vw,2.8rem)] font-semibold leading-[1.1] tracking-[-0.035em] [&_em]:not-italic"

export default function ProductStory({ story, features }: { story: Story; features: { title: string }[] }) {
  return (
    <div style={{ "--accent": story.accent } as CSSProperties}>
      {/* ── How it works ───────────────────────────────────── */}
      <section className="bg-[#f3f3f0] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className={HEADING}>{story.howTitle}</h2>
          </Reveal>
          <ol className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 lg:grid-cols-3">
            {story.steps.map(({ title, desc, visual }, i) => (
              <li key={title}>
                <div className="flex h-64 items-center justify-center overflow-hidden rounded-2xl bg-[#1a1a1a] p-5 text-white">
                  <PlayOnView>{visual}</PlayOnView>
                </div>
                <h3 className="mt-6 flex gap-2.5 text-[20px] font-semibold leading-snug tracking-tight">
                  <span className="text-[#1a1a1a]/60">{i + 1}</span>
                  {title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#1a1a1a]/70">{desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Why ────────────────────────────────────────────── */}
      <section className="px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className={HEADING}>{story.whyTitle}</h2>
          </Reveal>
          <Reveal delay={80} className="mt-12 grid grid-cols-1 overflow-hidden rounded-2xl border border-black/10 md:grid-cols-2">
            <div className="p-7 md:p-10">
              <p className="text-[17px] font-semibold">Without {story.name}</p>
              <ul className="mt-6 space-y-4">
                {story.without.map((item) => (
                  <li key={item} className="flex gap-3 text-[16px] leading-relaxed text-[#1a1a1a]/75">
                    <X size={18} strokeWidth={2.4} className="mt-1 shrink-0 text-[#b8321f]" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-[#1a1a1a] p-7 text-white md:p-10">
              <p className="text-[17px] font-semibold">With {story.name}</p>
              <ul className="mt-6 space-y-4">
                {story.with.map((item) => (
                  <li key={item} className="flex gap-3 text-[16px] leading-relaxed">
                    <Check size={18} strokeWidth={2.6} className="mt-1 shrink-0 text-[#9fd3ae]" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── What you gain ──────────────────────────────────── */}
      <section className="border-t border-black/10 px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className={HEADING}>{story.gainTitle}</h2>
          </Reveal>
          <Reveal delay={80} className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {story.gains.map((g) => (
              <div key={g.title}>
                <p className="text-[clamp(2.2rem,3.4vw,3rem)] font-semibold leading-none tracking-[-0.04em]">{g.value}</p>
                <h3 className="mt-4 text-[16px] font-semibold">{g.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#1a1a1a]/70">{g.desc}</p>
              </div>
            ))}
          </Reveal>
          <div className="mt-16 grid grid-cols-1 gap-4 border-t border-black/10 pt-8 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
            <h3 className="text-[16px] font-semibold">Also included</h3>
            <ul className="grid grid-cols-1 gap-x-8 gap-y-2.5 text-[15px] text-[#1a1a1a]/75 sm:grid-cols-2">
              {features.map((f) => <li key={f.title}>{f.title}</li>)}
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
