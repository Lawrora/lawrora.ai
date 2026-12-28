"use client"

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react"
import Link from "next/link"
import { ArrowRight, Check, Pause, Play, X } from "lucide-react"
import "./home.css"

/* Small looping animations that show one job each, all from the same case. */

export const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`


const BILLS = [
  { name: "Urgent care", amount: 420 },
  { name: "Neck MRI", amount: 2800 },
  { name: "Physical therapy, 14 visits", amount: 6200 },
]
export const BILLS_TOTAL = usd(BILLS.reduce((sum, b) => sum + b.amount, 0))

/* One color per source, so the finished letter shows where each fact came from. */
export const TINT = { call: "#f6e3b4", facts: "#f1cfdc", bills: "#cddcf3", research: "#cfe6d3" }

export function useSeen(threshold: number) {
  const ref = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return { ref, seen }
}

type Playback = "idle" | "loop" | "once" | "done"
const LOOP_HOLD = 4500
const LOOP_RESET = 700

/* Counts through `times` (ms). Pass a constant array: a new one restarts the scene. */
export function useSteps(play: Playback, times: number[]) {
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (play === "idle") return
    const end = times.length
    let timers: ReturnType<typeof setTimeout>[] = []
    const at = (ms: number, fn: () => void) => { timers.push(setTimeout(fn, ms)) }
    const run = () => {
      timers = []
      at(0, () => setStep(0))
      times.forEach((t, i) => at(t, () => setStep(i + 1)))
      if (play === "loop") {
        const stop = times[end - 1] + LOOP_HOLD
        at(stop, () => setStep(0))
        at(stop + LOOP_RESET, run)
      }
    }
    if (play === "done" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) at(0, () => setStep(end))
    else run()
    return () => timers.forEach(clearTimeout)
  }, [play, times])
  return step
}

export function Mark({ on, delay = 0, color, from, children }: { on: boolean; delay?: number; color: string; from?: string; children: ReactNode }) {
  return (
    <span
      data-from={from}
      className={`t-mark ${on ? "is-on" : ""}`}
      style={{ backgroundImage: `linear-gradient(${color}, ${color})`, transitionDelay: on ? `${delay}ms` : "0ms" }}
    >
      {children}
    </span>
  )
}

/* A value that travels from the element marked data-from={from} to its own place. */
function Fly({ show, from, delay = 0, className = "", children }: { show: boolean; from: string; delay?: number; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    const el = ref.current
    const start = el?.closest("[data-scene]")?.querySelector(`[data-from="${from}"]`)
    if (!show || !el || !start || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const a = start.getBoundingClientRect()
    const b = el.getBoundingClientRect()
    const flight = el.animate(
      [
        { transform: `translate(${a.left - b.left}px, ${a.top - b.top}px)`, opacity: 0 },
        { opacity: 1, offset: 0.15 },
        { transform: "none", opacity: 1 },
      ],
      { duration: 850, delay, easing: "cubic-bezier(0.5, 0, 0.15, 1)", fill: "backwards" },
    )
    return () => flight.cancel()
  }, [show, from, delay])
  return (
    <span ref={ref} className={`relative z-10 inline-block ${show ? "" : "opacity-0 transition-opacity duration-300"} ${className}`}>
      {children}
    </span>
  )
}

/* Text that arrives a word at a time without moving the layout. */
function Words({ text, on, gap = 70 }: { text: string; on: boolean; gap?: number }) {
  return text.split(" ").map((w, i) => (
    <span key={i} className={`transition-opacity duration-200 ${on ? "" : "opacity-0"}`} style={{ transitionDelay: on ? `${i * gap}ms` : "0ms" }}>
      {w + " "}
    </span>
  ))
}

/* What Maria says, in order. `fact` points at the field that phrase fills. */
const SPOKEN: { text: string; after: string; fact?: number }[] = [
  { text: "“I was", after: " " },
  { text: "rear-ended", after: " ", fact: 0 },
  { text: "on", after: " " },
  { text: "I-35", after: " ", fact: 1 },
  { text: "on", after: " " },
  { text: "Tuesday", after: ", ", fact: 2 },
  { text: "and", after: " " },
  { text: "my neck", after: " ", fact: 3 },
  { text: "really hurts.”", after: "" },
]
const SPOKEN_TIMES = [500, 900, 1700, 2000, 2800, 3100, 3900, 4200, 4900]
const HEARD = [
  ["What happened", "Rear-end crash"],
  ["Where", "I-35"],
  ["Date of loss", "Mar 3, 2026"],
  ["Injury", "Neck"],
]

function IntakeScene({ play }: { play: Playback }) {
  const step = useSteps(play, SPOKEN_TIMES)
  const talking = step > 0 && step < SPOKEN.length
  return (
    <div>
      <p className="flex items-center gap-3 text-[13px] font-semibold">
        Maria, on the phone at 2:14 AM
        <span aria-hidden="true" className="flex h-4 items-center gap-[3px]">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className={`t-wave ${talking ? "is-on" : ""} h-full w-[3px] rounded-full bg-[#1a1a1a]`} style={{ animationDelay: `${i * -170}ms` }} />
          ))}
        </span>
      </p>
      <p className="mt-3 text-[clamp(1.35rem,2.4vw,1.8rem)] font-medium leading-[1.4] tracking-[-0.02em]">
        {SPOKEN.map((s, i) => {
          const said = step > i
          return (
            <span key={i} className={`transition-opacity duration-300 ${said ? "" : "opacity-20"}`}>
              {s.fact === undefined ? s.text : <Mark on={said} color="#fff" from={`heard-${s.fact}`}>{s.text}</Mark>}
              {s.after}
            </span>
          )
        })}
      </p>
      <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 rounded-xl bg-white p-5 sm:grid-cols-4">
        {HEARD.map(([label, value], i) => (
          <div key={label}>
            <dt className="text-[12px] text-[#1a1a1a]/65">{label}</dt>
            <dd className="mt-1 text-[14px] font-semibold">
              <Fly show={step > SPOKEN.findIndex((s) => s.fact === i)} from={`heard-${i}`} delay={350}>{value}</Fly>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export const BILL_TIMES = [600, 1700, 2800]

function BillsScene({ play }: { play: Playback }) {
  const count = useSteps(play, BILL_TIMES)
  return (
    <div className="rounded-xl bg-white p-5">
      <BillRows count={count} />
    </div>
  )
}

function useCountUp(target: number) {
  const [value, setValue] = useState(target)
  const shown = useRef(target)
  useEffect(() => {
    const from = shown.current
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const start = performance.now()
    let frame = requestAnimationFrame(function tick(now) {
      const t = instant ? 1 : Math.min(1, Math.max(0, (now - start) / 700))
      shown.current = from + (target - from) * (1 - (1 - t) ** 3)
      setValue(shown.current)
      if (t < 1) frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [target])
  return value
}

export function BillRows({ count }: { count: number }) {
  const total = useCountUp(BILLS.slice(0, count).reduce((sum, b) => sum + b.amount, 0))
  return (
    <>
      <ul>
        {BILLS.map((b, i) => {
          const on = i < count
          return (
            <li key={b.name} className="border-b border-black/10 text-[14px]">
              <div className={`flex items-center gap-3 py-3 transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none ${on ? "" : "-translate-y-4 opacity-0"}`}>
                <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#17472a] text-white transition-transform duration-300 ${on ? "scale-100 delay-[400ms]" : "scale-0"}`}>
                  <Check size={12} strokeWidth={3} />
                </span>
                <span className="flex-1">{b.name}</span>
                <span className="tabular-nums">{usd(b.amount)}</span>
              </div>
            </li>
          )
        })}
      </ul>
      <p className="flex items-baseline justify-between pt-4">
        <span className="text-[14px]">Confirmed so far</span>
        <span className="text-[24px] font-semibold tracking-tight tabular-nums">{usd(total)}</span>
      </p>
    </>
  )
}

/* 1 question, 2 searching, 3 answer, 4 highlight, 5 source */
const RESEARCH_TIMES = [400, 1700, 3200, 4500, 5200]

function ResearchScene({ play }: { play: Playback }) {
  const step = useSteps(play, RESEARCH_TIMES)
  const rise = (on: boolean) => `transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none ${on ? "" : "translate-y-3 opacity-0"}`
  return (
    <div className="space-y-3 text-[14px] leading-relaxed">
      <p className={`ml-6 rounded-xl bg-[#1a1a1a] px-4 py-3 text-white ${rise(step >= 1)}`}>
        <Words text="Can a neck strain claim hold up without a fracture?" on={step >= 1} gap={90} />
      </p>
      <div className={`relative rounded-xl bg-white p-4 ${rise(step >= 2)}`}>
        <span aria-hidden="true" className={`absolute left-4 top-6 flex gap-1.5 transition-opacity duration-200 ${step === 2 ? "" : "opacity-0"}`}>
          {[0, 1, 2].map((i) => <span key={i} className="t-dot h-2 w-2 rounded-full bg-[#1a1a1a]" style={{ animationDelay: `${i * 160}ms` }} />)}
        </span>
        <p>
          <Words text="Courts have allowed recovery where" on={step >= 3} />
          <Mark on={step >= 4} color={TINT.research}>
            <span className={`transition-opacity duration-300 ${step >= 3 ? "delay-[350ms]" : "opacity-0"}`}>treatment began soon after the crash</span>
          </Mark>
          <span className={`transition-opacity duration-300 ${step >= 3 ? "delay-[350ms]" : "opacity-0"}`}>.</span>
        </p>
        <p className={`mt-3 border-t border-black/10 pt-3 text-[13px] ${rise(step >= 5)}`}>
          <span className="font-semibold">Source</span> Sample opinion, Texas appeals court
        </p>
      </div>
      <p className="text-[12px] text-[#1a1a1a]/75">Illustrative example, not legal authority.</p>
    </div>
  )
}

const FILLED = ["Retainer", "Demand letter", "Settlement statement", "Invoice"]
/* 1 name typed, 2 lines drawn, 3 to 6 the name reaches each document */
const RECORD_TIMES = [400, 1300, 1900, 2350, 2800, 3250]

function RecordScene({ play }: { play: Playback }) {
  const step = useSteps(play, RECORD_TIMES)
  const line = step >= 2 ? "is-on" : ""
  return (
    <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-[minmax(0,1fr)_2.5rem_minmax(0,1.25fr)] sm:gap-0">
      <div className="rounded-xl bg-[#1a1a1a] p-5 text-white">
        <p className="text-[12px] text-white/70">Case record</p>
        <p className="mt-2 text-[20px] font-semibold tracking-tight">
          <span data-from="record" className={`t-type ${step >= 1 ? "is-on" : ""}`}>Maria Alvarez</span>
        </p>
        <p className={`mt-5 text-[13px] text-white/75 transition-opacity duration-500 ${step >= 2 ? "" : "opacity-0"}`}>Typed once</p>
      </div>
      <span aria-hidden="true" className="relative hidden h-full sm:block">
        <span className={`t-grow ${line} absolute left-0 top-1/2 h-px w-1/2 bg-[#1a1a1a]`} style={{ animationDuration: "0.25s" }} />
        <span className={`absolute bottom-[12.5%] left-1/2 top-[12.5%] w-px bg-[#1a1a1a] transition-transform duration-300 ${line ? "scale-y-100 delay-200" : "scale-y-0"}`} />
        {FILLED.map((f, i) => (
          <span key={f} className={`t-grow ${step >= i + 3 ? "is-on" : ""} absolute left-1/2 h-px w-1/2 bg-[#1a1a1a]`} style={{ top: `${12.5 + i * 25}%`, animationDuration: "0.3s" }} />
        ))}
      </span>
      <ul className="grid grid-rows-4">
        {FILLED.map((f, i) => (
          <li key={f} className="py-1.5">
            <div className="flex items-center justify-between gap-3 rounded-lg bg-white px-4 py-3 text-[14px]">
              <span className="font-semibold">{f}</span>
              <Fly show={step >= i + 3} from="record" className="text-[13px] text-[#1a1a1a]/75">Maria Alvarez</Fly>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* Attorney, licensed in Texas, free to take it, won cases like it */
const ATTORNEYS: [string, boolean, boolean, boolean][] = [
  ["Priya Sharma", true, true, true],
  ["Daniel Cho", true, false, true],
  ["Elena Russo", false, true, true],
]
const MATCH_CHECKS = ["Texas license", "Available", "Similar cases"]
/* 1 to 3 one check at a time, 4 the match */
const MATCH_TIMES = [600, 1500, 2400, 3400]

function MatchScene({ play }: { play: Playback }) {
  const step = useSteps(play, MATCH_TIMES)
  const picked = step >= 4
  return (
    <div className="rounded-xl bg-white p-4 text-[14px] sm:p-5">
      <div className="grid grid-cols-[minmax(0,1.7fr)_repeat(3,minmax(0,1fr))] items-end gap-x-2 px-3 pb-3 text-[12px] leading-tight text-[#1a1a1a]/70">
        <span>Who should take Maria&rsquo;s case?</span>
        {MATCH_CHECKS.map((c, i) => (
          <span key={c} className={`text-center transition-colors duration-300 ${step === i + 1 ? "font-semibold text-[#1a1a1a]" : ""}`}>{c}</span>
        ))}
      </div>
      <ul className="space-y-1.5">
        {ATTORNEYS.map(([name, ...checks], i) => {
          const best = picked && i === 0
          return (
            <li
              key={name}
              className={`grid grid-cols-[minmax(0,1.7fr)_repeat(3,minmax(0,1fr))] items-center gap-x-2 rounded-lg px-3 py-3 transition-[background-color,color,opacity] duration-500 ${best ? "bg-[#1a1a1a] text-white" : "bg-[#f3f3f0]"} ${picked && !best ? "opacity-50" : ""}`}
            >
              <span className="font-semibold leading-tight">{name}</span>
              {checks.map((ok, j) => (
                <span key={j} className={`flex justify-center transition-[transform,opacity] duration-300 ${step > j ? "" : "scale-50 opacity-0"}`} style={{ transitionDelay: step > j ? `${i * 120}ms` : "0ms" }}>
                  {ok ? <Check size={17} strokeWidth={2.6} aria-label="Yes" /> : <X size={17} strokeWidth={2.2} className="text-[#b8321f]" aria-label="No" />}
                </span>
              ))}
            </li>
          )
        })}
      </ul>
      <p className={`px-3 pt-4 font-medium transition-opacity duration-500 ${picked ? "delay-200" : "opacity-0"}`}>Priya gets a text about the new lead.</p>
    </div>
  )
}

const LETTER_SOURCES = [
  { from: "the call", tint: TINT.call },
  { from: "the case facts", tint: TINT.facts },
  { from: "the bills", tint: TINT.bills },
  { from: "the research", tint: TINT.research },
]

export function LetterText({ on }: { on: boolean }) {
  return (
    <div>
      <p className="font-serif text-[19px] leading-[1.6]">
        On <Mark on={on} delay={300} color={TINT.facts}>March 3, 2026</Mark>, Maria Alvarez was{" "}
        <Mark on={on} delay={700} color={TINT.call}>rear-ended on I-35</Mark>. Her treatment to date totals{" "}
        <Mark on={on} delay={1100} color={TINT.bills}>{BILLS_TOTAL}</Mark>. Texas courts have{" "}
        <Mark on={on} delay={1500} color={TINT.research}>allowed recovery on similar facts</Mark>.
      </p>
      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[12px] text-[#1a1a1a]/75">
        {LETTER_SOURCES.map((s) => (
          <li key={s.from} className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm" style={{ backgroundColor: s.tint }} />From {s.from}
          </li>
        ))}
      </ul>
    </div>
  )
}

/* 1 facts light up, 2 approved */
const DRAFT_TIMES = [600, 3800]

function DraftScene({ play }: { play: Playback }) {
  const step = useSteps(play, DRAFT_TIMES)
  const approved = step >= 2
  return (
    <div className="rounded-xl bg-white p-5 sm:p-6">
      <p className="flex items-center justify-between gap-4 pb-4 text-[14px] font-semibold">
        Demand letter
        <span className={`rounded px-2 py-1 text-[12px] transition-colors duration-500 ${approved ? "bg-[#d5eadb] text-[#17472a]" : "bg-[#f6e3b4] text-[#5a4208]"}`}>
          {approved ? "Approved by Priya" : "Draft for review"}
        </span>
      </p>
      <LetterText on={step >= 1} />
    </div>
  )
}

/* Days before the filing deadline when Lawrora texts the attorney */
const REMINDERS = [180, 90, 60, 30, 14, 7, 1]
const REMINDER_TIMES = [500, 1000, 1500, 2000, 2500, 3000, 3500, 4200]

function ScheduleScene({ play }: { play: Playback }) {
  const step = useSteps(play, REMINDER_TIMES)
  const filed = step > REMINDERS.length
  return (
    <div className="rounded-xl bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p className="text-[14px]">Maria&rsquo;s filing deadline, confirmed by Priya</p>
        <p className="text-[22px] font-semibold tracking-tight">March 3, 2028</p>
      </div>
      <ol className="mt-6 grid grid-cols-4 gap-x-2 gap-y-5 sm:grid-cols-7">
        {REMINDERS.map((d, i) => {
          const sent = step > i
          return (
            <li key={d}>
              <span className="block h-2 overflow-hidden rounded-full bg-black/10">
                <span className={`block h-full origin-left bg-[#1a1a1a] transition-transform duration-500 ${sent ? "" : "scale-x-0"}`} />
              </span>
              <span className={`mt-2.5 block text-[18px] font-semibold tabular-nums transition-opacity duration-300 ${sent ? "" : "opacity-45"}`}>{d}</span>
              <span className="block text-[12px] leading-tight text-[#1a1a1a]/70">{d === 1 ? "day before" : "days before"}</span>
            </li>
          )
        })}
      </ol>
      <p className={`mt-6 text-[14px] font-medium transition-opacity duration-500 ${filed ? "" : "opacity-0"}`}>Seven texts to the attorney. They stop once the suit is filed.</p>
    </div>
  )
}

/* Scenes by name, so server pages can ask for one. */
const SCENES = {
  lead: { Scene: IntakeScene, tint: TINT.call },
  match: { Scene: MatchScene, tint: TINT.facts },
  draft: { Scene: DraftScene, tint: TINT.bills },
  counsel: { Scene: ResearchScene, tint: TINT.research },
  schedule: { Scene: ScheduleScene, tint: "#f5d5bd" },
  bills: { Scene: BillsScene, tint: TINT.bills },
  record: { Scene: RecordScene, tint: TINT.facts },
}
export type SceneName = keyof typeof SCENES

function ScenePanel({ scene, paused, className = "" }: { scene: SceneName; paused: boolean; className?: string }) {
  const { Scene, tint } = SCENES[scene]
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} data-scene className={`flex min-w-0 flex-col justify-center rounded-2xl p-5 sm:p-8 ${className}`} style={{ backgroundColor: tint }}>
      <Scene play={paused ? "done" : inView ? "loop" : "idle"} />
    </div>
  )
}

export function PauseButton({ paused, onToggle }: { paused: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={paused ? "Play animations" : "Pause animations"}
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black/15 transition-colors hover:bg-black/5 motion-reduce:hidden"
    >
      {paused ? <Play size={16} /> : <Pause size={16} />}
    </button>
  )
}

/* A scene with its title and one line underneath. With `href` the whole card is a link. */
export function SceneCard({ scene, paused, title, desc, eyebrow, href, className = "" }: {
  scene: SceneName; paused: boolean; title: string; desc: string; eyebrow?: string; href?: string; className?: string
}) {
  return (
    <div className={`group relative flex min-w-0 flex-col ${className}`}>
      <ScenePanel scene={scene} paused={paused} className="flex-1 lg:min-h-[23rem]" />
      {eyebrow && <p className="mt-6 text-[14px] font-medium text-[#1a1a1a]/70">{eyebrow}</p>}
      <h3 className={`${eyebrow ? "mt-1" : "mt-6"} text-[20px] font-semibold tracking-tight`}>
        {href ? (
          <Link href={href} className="inline-flex items-center gap-1.5 after:absolute after:inset-0">
            {title}
            <ArrowRight size={17} strokeWidth={2.2} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        ) : title}
      </h3>
      <p className="mt-2 max-w-md text-[15px] leading-relaxed text-[#1a1a1a]/70 lg:min-h-[3.1rem]">{desc}</p>
    </div>
  )
}

/* One large scene beside a product page's headline. */
export function HeroScene({ scene }: { scene: SceneName }) {
  const [paused, setPaused] = useState(false)
  return (
    <div className="min-w-0">
      <ScenePanel scene={scene} paused={paused} className="min-h-[24rem] lg:min-h-[30rem]" />
      <div className="mt-3 flex justify-end"><PauseButton paused={paused} onToggle={() => setPaused((p) => !p)} /></div>
    </div>
  )
}
