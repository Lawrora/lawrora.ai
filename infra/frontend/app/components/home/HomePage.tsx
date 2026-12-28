"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Brain, CalendarDays, ChevronRight, FilePen, FolderOpen, Phone, Receipt, Scale, Search } from "lucide-react"
import SiteNav from "../SiteNav"
import FinalCTA from "./FinalCTA"
import Reveal from "./Reveal"
import { BILLS_TOTAL, BILL_TIMES, BillRows, LetterText, PauseButton, SceneCard, TINT, usd, useSeen, useSteps } from "./scenes"
import SiteFooter from "./SiteFooter"
import "./home.css"

/* ═══════════════════════════════════════════════════════════
   Data
   ═══════════════════════════════════════════════════════════ */

const CASE_STEPS = [
  {
    when: "Saturday, 2:14 AM",
    label: "Client conversation",
    detail: "Maria calls after a crash. Lawrora answers, asks what your intake team would ask, and saves every answer. Nobody at your firm has to wake up.",
    tab: "Call", summary: "Transcript saved", tint: TINT.call,
  },
  {
    when: "Seconds later",
    label: "Case information",
    detail: "Her answers become a file. Lawrora checks the time limit for filing, matches her to Priya, and texts Priya right away. Priya accepts the case.",
    tab: "Case facts", summary: "Matched to Priya Sharma", tint: TINT.facts,
  },
  {
    when: "Over the next few weeks",
    label: "Document review",
    detail: "Bills and records go into the same file as Maria gets treatment. Priya confirms each amount, and the total updates itself.",
    tab: "Bills and records", summary: `${BILLS_TOTAL} confirmed`, tint: TINT.bills,
  },
  {
    when: "Already in the file",
    label: "Legal research",
    detail: "Lawrora looks for court opinions that resemble Maria’s crash and saves them with their citations. Priya reads them and decides which ones help.",
    tab: "Research", summary: "3 opinions to review", tint: TINT.research,
  },
  {
    when: "Time to write the demand",
    label: "Attorney review",
    detail: "The letter starts as a draft built from everything above it. Priya edits, approves and sends it. She never retypes a fact.",
    tab: "Demand letter", summary: "Draft ready for Priya", tint: "#1a1a1a",
  },
]

const COMPARISON = [
  { moment: "Someone calls at 2 AM", today: "They reach voicemail and try the next firm.", after: "They get an answer, and their details are saved to a case record." },
  { moment: "A new lead comes in", today: "It waits until someone decides who should take it.", after: "It is matched to an attorney by license, availability and track record." },
  { moment: "It is time to write the demand", today: "An attorney gathers the facts all over again.", after: "An attorney edits a draft built from the case file." },
  { moment: "Your caseload grows", today: "You hire more staff to keep up with admin.", after: "Your team carries more cases with less admin." },
]

const REVIEW_ITEMS = [
  { title: "Filing deadline", tag: "Suggestion", value: "March 3, 2028", action: "Use this date", done: "Date set", log: "set the filing deadline to March 3, 2028" },
  { title: "Settlement value", tag: "Estimate", value: "$38,000 to $55,000", action: "Accept estimate", done: "Accepted", log: "accepted the settlement estimate" },
  { title: "Demand letter", tag: "Draft", value: "Written from the case file, ready to edit", action: "Approve letter", done: "Approved", log: "approved the demand letter" },
]

const ACCESS = [
  { who: "Priya, her attorney", sees: "The whole case file", level: "full" },
  { who: "Your firm's admins", sees: "Every case at your firm", level: "full" },
  { who: "Your finance team", sees: "The money, not the case file", level: "part" },
  { who: "Maria, the client", sees: "Her own case, in the client portal", level: "part" },
  { who: "Lawrora support", sees: "Only after two-factor sign-in, and changes are logged", level: "part" },
  { who: "An attorney not on the case", sees: "Nothing", level: "none" },
  { who: "Any other firm", sees: "Nothing", level: "none" },
]

const QUESTIONS = [
  { q: "What happens when the AI gets something wrong?", a: "A person reviews it before it counts. Suggestions, estimates and drafts wait for a person, who can edit or reject them. Filing deadlines are always set by a lawyer." },
  { q: "Does the AI give callers legal advice?", a: "No. It asks questions and collects the facts. Advice stays with your attorneys." },
  { q: "Do you train AI on our client data?", a: "No. Lawrora does not train AI models. We use outside providers, including OpenAI and Deepgram, to process calls and text, and we will go through their data terms with you." },
  { q: "Can we keep our own retainer and letter templates?", a: "Yes. Lawrora fills in the names, dates and amounts. The wording of your agreement stays yours." },
  { q: "What does Lawrora replace?", a: "Your intake, case management, legal research, demand drafting and case billing tools. You can keep your accounting software." },
  { q: "How do we get started?", a: "We set up your phone line, staff accounts and templates, then run test calls with your team before any client reaches it. You will get a go-live date for your firm at the demo." },
]

/* ═══════════════════════════════════════════════════════════
   Page
   ═══════════════════════════════════════════════════════════ */

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#fafaf8] text-[#1a1a1a] overflow-x-clip" style={{ colorScheme: "light" }}>

      {/* ── Nav ──────────────────────────────────────────── */}
      <SiteNav overlay />

      {/* ── 1. Hero ──────────────────────────────────────── */}
      <HeroSection />

      {/* ── 2. The problem ───────────────────────────────── */}
      <ProblemSection />

      {/* ── 3. The transformation ────────────────────────── */}
      <TransformationSection />

      {/* ── 4. Product capabilities ──────────────────────── */}
      <CapabilitiesSection />

      {/* ── 5. End-to-end workflow ────────────────────────── */}
      <WorkflowSection />

      {/* ── 6. Business outcomes ─────────────────────────── */}
      <OutcomesSection />

      {/* ── 7. Trust ─────────────────────────────────────── */}
      <TrustSection />

      {/* ── 8. Final conversion ──────────────────────────── */}
      <FinalCTA />

      {/* ── Footer ───────────────────────────────────────── */}
      <SiteFooter />
    </main>
  )
}

/* ═══════════════════════════════════════════════════════════
   1. Hero
   ═══════════════════════════════════════════════════════════ */

const CALL_LINES = [
  { who: "Caller", text: "I was rear-ended on I-35, and my neck really hurts." },
  { who: "Lawrora", text: "I'm sorry that happened. Did the police come to the scene?" },
  { who: "Caller", text: "Yes, they filed a report." },
]

/* 0 ringing, 1 answered, 2 to 4 conversation, 5 case opened */
const CALL_TIMES = [2800, 3700, 5300, 6900, 8300]

function HeroSection() {
  const [step, setStep] = useState(0)
  useEffect(() => {
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const timers = CALL_TIMES.map((t, i) => setTimeout(() => setStep(i + 1), instant ? 0 : t))
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <section>
      <div className="relative flex min-h-[100svh] overflow-hidden bg-[#0d0e0d] px-6 pt-28 pb-14 text-white md:items-center md:pt-24">
        <Image src="/home/night-off.webp" alt="" fill preload sizes="max(100vw, 178vh)" className="object-cover object-[76%_100%]" />
        <Image
          src="/home/night-on.webp"
          alt="An empty law office at night. The light on the desk phone shows a call coming in."
          fill
          preload
          sizes="max(100vw, 178vh)"
          className={`object-cover object-[76%_100%] ${step === 0 ? "t-ring" : ""}`}
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(13,14,13,0.94)_0%,rgba(13,14,13,0.8)_48%,rgba(13,14,13,0)_70%)] md:bg-[linear-gradient(90deg,rgba(13,14,13,0.96)_0%,rgba(13,14,13,0.86)_36%,rgba(13,14,13,0.15)_62%,rgba(13,14,13,0)_75%)]" />

        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 content-start gap-10 md:grid-cols-[minmax(0,1fr)_320px] lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="md:self-center">
            <h1 className="font-semibold text-[clamp(2.5rem,5.2vw,4.9rem)] leading-[1.02] tracking-[-0.04em]">
              One platform.<br />Your entire<br />legal workflow.
            </h1>
            <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-white/80">
              Lawrora answers the call, opens the case and carries it through to the final invoice.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href="/demo"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white/90"
              >
                Request a demo
                <ArrowRight size={15} strokeWidth={2.2} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link href="/products" className="hidden items-center gap-1.5 text-[15px] font-medium text-white/85 transition-colors hover:text-white sm:inline-flex">
                Explore the platform <ChevronRight size={15} />
              </Link>
            </div>
          </div>
          <CallCard step={step} />
        </div>
      </div>
    </section>
  )
}

function CallCard({ step }: { step: number }) {
  const answered = step > 0
  return (
    <div className="relative hidden md:block">
      <div className="absolute inset-x-0 -top-16 rounded-2xl bg-[#fafaf8] p-5 text-[#1a1a1a] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
        <div className="flex items-center gap-3">
          <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white transition-colors duration-500 ${answered ? "bg-[#1a1a1a]" : "bg-[#d6432f]"}`}>
            {answered ? <Scale size={18} strokeWidth={1.8} /> : <Phone size={17} strokeWidth={2} />}
          </span>
          <div>
            <p className="text-[15px] font-semibold leading-tight">{answered ? "Lawrora answered" : "Incoming call"}</p>
            <p className="mt-0.5 text-[13px] text-[#1a1a1a]/65">Saturday, 2:14 AM</p>
          </div>
        </div>
        {CALL_LINES.map((l, i) => (
          <Unfold key={l.text} on={step >= i + 2}>
            <p className="pt-3.5 text-[14px] leading-snug">
              <span className="font-semibold">{l.who}</span>{" "}
              <span className="text-[#1a1a1a]/80">{l.text}</span>
            </p>
          </Unfold>
        ))}
        <Unfold on={step >= 5}>
          <p className="mt-4 rounded-lg bg-[#d5eadb] px-3 py-2.5 text-[14px] font-semibold text-[#17472a]">
            Case opened. Attorney notified.
          </p>
        </Unfold>
      </div>
    </div>
  )
}

function Unfold({ on, children }: { on: boolean; children: ReactNode }) {
  return (
    <div
      className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out motion-reduce:transition-none ${on ? "opacity-100" : "opacity-0"}`}
      style={{ gridTemplateRows: on ? "1fr" : "0fr" }}
    >
      <div className="overflow-hidden">{children}</div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   2. The problem
   ═══════════════════════════════════════════════════════════ */

function ProblemSection() {
  return (
    <section className="bg-[#1a1a1a] text-white px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-[12px] uppercase tracking-[0.2em] text-white/60 font-semibold">The problem</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 className="mt-5 font-semibold text-[clamp(1.7rem,3.5vw,2.8rem)] leading-[1.1] tracking-[-0.035em] max-w-3xl">
            Your cases are connected.<br />Why isn&rsquo;t your software?
          </h2>
        </Reveal>

        <div className="mt-16">
          <ProblemRow title="Separate systems" desc="The same client gets typed into three different tools. Each retype is a chance to get it wrong.">
            {(on) => <RetypedVisual on={on} />}
          </ProblemRow>
          <ProblemRow title="Slow hand-offs" desc="The lead waits in a voicemail, then a spreadsheet. The caller signs with the first firm that calls back.">
            {(on) => (
              <>
                <figure className="mb-10">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-lg sm:aspect-[21/9]">
                    <Image src="/home/morning.webp" alt="The same office the next morning. The phone's message light is still on and the chair is empty." fill sizes="(min-width: 768px) 800px, 100vw" className="object-cover object-[50%_72%]" />
                  </div>
                  <figcaption className="mt-3 text-[14px] text-white/75">The next morning. The message is still waiting.</figcaption>
                </figure>
                <HandoffVisual on={on} />
              </>
            )}
          </ProblemRow>
          <ProblemRow title="No shared context" desc="Everything was captured at intake. None of it reaches the attorney writing the demand.">
            {(on) => <LostContextVisual on={on} />}
          </ProblemRow>
        </div>
      </div>
    </section>
  )
}

function ProblemRow({ title, desc, children }: { title: string; desc: string; children: (on: boolean) => ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className="grid grid-cols-1 gap-8 border-t border-white/15 py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] md:gap-12 md:py-16">
      <div>
        <h3 className="text-[20px] font-semibold tracking-tight">{title}</h3>
        <p className="mt-3 text-[14px] leading-relaxed text-white/65">{desc}</p>
      </div>
      <div className="min-w-0">{children(on)}</div>
    </div>
  )
}

const RETYPED = [
  { tool: "Client Intake", name: "Maria Alvarez", date: "Mar 3, 2026", wrong: "" },
  { tool: "Case Administration", name: "Maria Alvarez", date: "Mar 13, 2026", wrong: "date" },
  { tool: "Demand Drafting", name: "Maria Alvares", date: "Mar 3, 2026", wrong: "name" },
]

function RetypedVisual({ on }: { on: boolean }) {
  return (
    <div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {RETYPED.map((w, i) => (
          <div key={w.tool} className="rounded-lg bg-[#fafaf8] p-4 text-[#1a1a1a]">
            <p className="border-b border-black/10 pb-3 text-[12px] font-semibold">{w.tool}</p>
            {[["Client", w.name, "name"], ["Date of loss", w.date, "date"]].map(([label, value, key], j) => {
              const wrong = w.wrong === key
              return (
                <div key={key} className="mt-3">
                  <p className="text-[11px] text-[#1a1a1a]/65">{label}</p>
                  <p className="mt-1 h-6 font-mono text-[13px]">
                    <span
                      className={`t-type ${on ? "is-on" : ""} ${wrong ? "border-b-2 border-[#d6432f] text-[#b8321f]" : ""}`}
                      style={{ animationDelay: `${i * 1300 + j * 600}ms` }}
                    >
                      {value}
                    </span>
                  </p>
                </div>
              )
            })}
          </div>
        ))}
      </div>
      <p className={`t-late ${on ? "is-on" : ""} mt-4 text-[14px] text-white/75`} style={{ animationDelay: "4000ms" }}>
        Typed three times. <span className="font-semibold text-[#ff8a75]">Two of the three records are now wrong.</span>
      </p>
    </div>
  )
}

/* Positions are a percentage of the 2 AM to 4 PM axis. */
function HandoffVisual({ on }: { on: boolean }) {
  const state = on ? "is-on" : ""
  return (
    <div className="relative pt-14">
      <div className={`t-late ${state} absolute inset-y-0 left-[54.8%] z-10 w-0.5 bg-[#ff8a75]`} style={{ animationDelay: "1300ms" }}>
        <p className="absolute top-0 right-3 w-36 text-right text-[13px] font-semibold leading-snug text-[#ff8a75] sm:right-auto sm:left-3 sm:w-52 sm:text-left">
          9:40 AM<br />Maria signs with another firm
        </p>
      </div>

      <div className="space-y-3">
        <div className="relative h-14">
          <div className={`t-grow ${state} absolute inset-y-0 left-[1.7%] w-[48.9%] rounded-md bg-white/20`} />
          <p className="absolute inset-y-0 left-[4%] flex flex-col justify-center text-[13px] leading-snug">
            <span className="font-semibold">Voicemail</span>
            <span className="text-white/75">from 2:14 AM</span>
          </p>
        </div>
        <div className="relative h-14">
          <div className={`t-grow ${state} absolute inset-y-0 left-[50.6%] w-[45.8%] rounded-md bg-white/20`} style={{ animationDelay: "1000ms" }} />
          <p className={`t-late ${state} absolute inset-y-0 left-[58%] flex flex-col justify-center text-[13px] leading-snug`} style={{ animationDelay: "1300ms" }}>
            <span className="font-semibold">Spreadsheet</span>
            <span className="text-white/75">from 9:05 AM</span>
          </p>
        </div>
        <div className="relative h-14">
          <div className={`t-late ${state} absolute inset-y-0 right-[3.6%] flex items-center gap-3 text-right text-[13px] leading-snug`} style={{ animationDelay: "2100ms" }}>
            <p><span className="font-semibold">Attorney sees it</span><br /><span className="text-white/75">3:30 PM</span></p>
            <span className="h-10 w-1 rounded-full bg-white" />
          </div>
        </div>
      </div>

      <div className="mt-3 flex justify-between border-t border-white/25 pt-2 text-[12px] text-white/65">
        <span>2 AM</span><span>9 AM</span><span>4 PM</span>
      </div>
    </div>
  )
}

const LOST = [
  ["Date of loss", "Mar 3, 2026"],
  ["Injury", "Neck strain"],
  ["First treated", "Urgent care"],
  ["Police report", "Yes, filed"],
]

function LostContextVisual({ on }: { on: boolean }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)_minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr)_minmax(0,0.45fr)_minmax(0,1fr)]">
      <p className="rounded-t-lg bg-[#fafaf8] px-4 pt-4 text-[12px] font-semibold text-[#1a1a1a]">Client Intake</p>
      <span />
      <p className="rounded-t-lg bg-[#fafaf8] px-4 pt-4 text-[12px] font-semibold text-[#1a1a1a]">Demand Drafting</p>
      {LOST.map(([label, value], i) => {
        const last = i === LOST.length - 1
        const cell = `bg-[#fafaf8] px-4 pt-3 text-[#1a1a1a] ${last ? "rounded-b-lg pb-5" : ""}`
        return (
          <div key={label} className="contents">
            <div className={cell}>
              <p className="text-[11px] text-[#1a1a1a]/65">{label}</p>
              <p className="mt-1 text-[14px] font-medium">{value}</p>
            </div>
            <div className="relative flex items-center">
              <span className="w-full border-t border-dashed border-white/30" />
              <span
                className={`t-lost ${on ? "is-on" : ""} absolute left-0 whitespace-nowrap rounded bg-white px-1.5 py-0.5 text-[11px] font-medium text-[#1a1a1a]`}
                style={{ animationDelay: `${i * 450}ms` }}
                aria-hidden="true"
              >
                {value}
              </span>
            </div>
            <div className={cell}>
              <p className="text-[11px] text-[#1a1a1a]/65">{label}</p>
              <p className="mt-1 h-[21px] rounded-sm border border-dashed border-[#d6432f]/70 bg-[#d6432f]/8">
                <span className="sr-only">Blank</span>
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   3. The transformation
   ═══════════════════════════════════════════════════════════ */

function TransformationSection() {
  return (
    <section id="solution" className="px-6 py-28 md:py-36">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="text-[12px] uppercase tracking-[0.2em] text-[#1a1a1a]/60 font-semibold">The solution</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 className="mt-5 font-semibold text-[clamp(1.7rem,3.5vw,2.8rem)] leading-[1.1] tracking-[-0.035em] max-w-3xl">
            Everything works better<br />when it works together.
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-[#1a1a1a]/65">
            Lawrora isn&rsquo;t a collection of AI tools bolted together.
            It&rsquo;s one workspace where intake, documents, research and
            case management share the same record.
          </p>
        </Reveal>

        {/* Visual: fragmented → connected */}
        <Reveal delay={200} className="mt-16">
          <FragmentedToConnected />
        </Reveal>
      </div>
    </section>
  )
}

const TOOLS = [
  { name: "Client Intake", vendor: "Company A", icon: Phone, tint: "#f6e3b4", look: "rounded-[22px]", x: -34, y: -26, r: -7 },
  { name: "Legal AI", vendor: "Company B", icon: Brain, tint: "#cfe6d3", look: "rounded-none font-mono", x: 6, y: -48, r: 4 },
  { name: "Demand Drafting", vendor: "Company C", icon: FilePen, tint: "#cddcf3", look: "rounded-lg font-serif", x: 40, y: -20, r: 8 },
  { name: "Evidence Analysis", vendor: "Company D", icon: Search, tint: "#f1cfdc", look: "rounded-[28px]", x: -44, y: 34, r: 6 },
  { name: "Case Administration", vendor: "Company E", icon: FolderOpen, tint: "#c9e5e1", look: "rounded-none font-serif", x: -12, y: 56, r: -5 },
  { name: "Billing Management", vendor: "Company F", icon: Receipt, tint: "#f5d5bd", look: "rounded-xl font-mono", x: 20, y: 30, r: 5 },
  { name: "Scheduling AI", vendor: "Company G", icon: CalendarDays, tint: "#dcdde2", look: "rounded-md", x: 44, y: 52, r: -8 },
]

function FragmentedToConnected() {
  const ref = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let frame = 0
    const update = () => {
      frame = 0
      const top = el.getBoundingClientRect().top
      setProgress(Math.max(0, Math.min(1, (window.innerHeight * 0.72 - top) / (window.innerHeight * 0.38))))
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  const spread = 1 - progress
  const joined = progress > 0.92

  const tile = (i: number) => {
    const t = TOOLS[i]
    const Icon = t.icon
    return (
      <div
        key={t.name}
        className={`relative flex h-36 flex-col justify-between p-4 transition-[border-radius,background-color,box-shadow] duration-500 md:h-40 md:p-5 ${joined ? "rounded-none bg-white shadow-[0_0_0_0.5px_rgba(0,0,0,0.14)]" : `${t.look} shadow-[0_2px_10px_rgba(0,0,0,0.12)]`}`}
        style={{
          transform: `translate(${t.x * spread}px, ${t.y * spread}px) rotate(${t.r * spread}deg) scale(${1 - spread * 0.14})`,
          backgroundColor: joined ? undefined : t.tint,
        }}
      >
        <div className="flex items-start justify-between gap-2">
          <Icon size={20} strokeWidth={1.7} />
          <span className={`text-[11px] text-[#1a1a1a]/75 transition-opacity duration-300 ${joined ? "opacity-0" : ""}`}>{t.vendor}</span>
        </div>
        <span className="text-[15px] font-semibold leading-tight">{t.name}</span>
      </div>
    )
  }

  return (
    <div ref={ref} className="py-10">
      <div className={`grid grid-cols-2 rounded-2xl transition-shadow duration-500 md:grid-cols-4 ${joined ? "overflow-hidden shadow-[0_0_0_1px_rgba(0,0,0,0.14),0_18px_50px_rgba(0,0,0,0.10)]" : ""}`}>
        <div
          className="flex h-36 flex-col justify-between bg-[#1a1a1a] p-4 text-white md:h-40 md:p-5"
          style={{ opacity: Math.max(0, (progress - 0.45) / 0.45) }}
        >
          <Scale size={24} strokeWidth={1.6} />
          <span className="font-serif text-[24px] leading-none tracking-tight">Lawrora</span>
        </div>
        {TOOLS.map((_, i) => tile(i))}
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   4. Capabilities: four looping scenes from Maria's case
   ═══════════════════════════════════════════════════════════ */

function CapabilitiesSection() {
  const [paused, setPaused] = useState(false)
  return (
    <section className="bg-[#f3f3f0] px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-[12px] uppercase tracking-[0.2em] text-[#1a1a1a]/60 font-semibold">Platform</p>
        </Reveal>
        <Reveal delay={60} className="flex items-end justify-between gap-6">
          <h2 className="mt-5 font-semibold text-[clamp(1.7rem,3.5vw,2.8rem)] leading-[1.1] tracking-[-0.035em]">
            Four jobs your team<br />stops doing by hand.
          </h2>
          <PauseButton paused={paused} onToggle={() => setPaused((p) => !p)} />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-14 lg:grid-cols-5">
          <SceneCard paused={paused} scene="lead" className="lg:col-span-3" title="Taking the call" desc="Lawrora answers calls and texts day and night, and turns what people say into case facts." />
          <SceneCard paused={paused} scene="bills" className="lg:col-span-2" title="Adding up the bills" desc="Every bill and record is filed to the case. You confirm the amounts, and the total stays current." />
          <SceneCard paused={paused} scene="counsel" className="lg:col-span-2" title="Finding similar cases" desc="Ask a question about the case and get an answer with its sources, ready for you to check." />
          <SceneCard paused={paused} scene="record" className="lg:col-span-3" title="Retyping client details" desc="Details live in one case record. Every document you create starts from it." />
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   5. End-to-end workflow: one file that fills in as you scroll
   ═══════════════════════════════════════════════════════════ */

function WorkflowSection() {
  const [active, setActive] = useState(0)
  const stages = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.stage)) }),
      { rootMargin: "-50% 0px -50% 0px" },
    )
    stages.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section className="px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-[12px] uppercase tracking-[0.2em] text-[#1a1a1a]/60 font-semibold">End-to-end</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 className="mt-5 font-semibold text-[clamp(1.7rem,3.5vw,2.8rem)] leading-[1.1] tracking-[-0.035em] max-w-2xl">
            Follow the case.<br />Not the applications.
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-[#1a1a1a]/70">
            Maria is a fictional client. This is her one case file, filling in from her first call to the demand letter.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 lg:mt-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-20">
          <ol className="lg:pb-[20vh]">
            {CASE_STEPS.map((s, i) => (
              <li
                key={s.label}
                data-stage={i}
                ref={(el) => { stages.current[i] = el }}
                className="border-t border-black/10 py-10 first:border-t-0 lg:flex lg:min-h-[62vh] lg:flex-col lg:justify-center lg:border-t-0 lg:py-0"
              >
                <div className={`transition-opacity duration-500 ${i === active ? "" : "lg:opacity-40"}`}>
                  <p className="text-[14px] font-medium text-[#1a1a1a]/70">{s.when}</p>
                  <h3 className="mt-2 text-[26px] font-semibold leading-tight tracking-[-0.03em]">{s.label}</h3>
                  <p className="mt-3 max-w-md text-[16px] leading-relaxed text-[#1a1a1a]/75">{s.detail}</p>
                </div>
                <div className="mt-6 rounded-xl border border-black/10 bg-white p-5 lg:hidden">
                  <StageOnView step={i} />
                </div>
              </li>
            ))}
          </ol>

          <div className="hidden lg:block">
            <div className="sticky top-24 flex h-[calc(100vh-7rem)] items-center">
              <CaseFile active={active} />
            </div>
          </div>
        </div>

        <p className="mt-6 max-w-2xl text-[20px] font-medium leading-snug tracking-[-0.02em] lg:mt-0">
          The same file then carries Maria&rsquo;s case through settlement, closing and the final invoice.
        </p>
      </div>
    </section>
  )
}

function CaseFile({ active }: { active: number }) {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_18px_50px_rgba(0,0,0,0.08)]">
      <div className="flex items-baseline justify-between bg-[#1a1a1a] px-6 py-4 text-white">
        <p className="text-[17px] font-semibold tracking-tight">Maria Alvarez</p>
        <p className="text-[13px] text-white/75">Rear-end crash, Texas</p>
      </div>
      {CASE_STEPS.map((s, i) => {
        const reached = i <= active
        return (
          <div key={s.label} className="relative border-t border-black/10 pl-6 pr-6 first:border-t-0">
            <span
              aria-hidden="true"
              className={`absolute inset-y-0 left-0 w-1.5 origin-top transition-transform duration-500 ${reached ? "scale-y-100" : "scale-y-0"}`}
              style={{ backgroundColor: s.tint }}
            />
            <div className="flex items-center justify-between gap-4 py-3 text-[14px]">
              <span className={`font-semibold transition-opacity duration-500 ${reached ? "" : "opacity-45"}`}>{s.tab}</span>
              <span className={`text-right text-[13px] text-[#1a1a1a]/70 transition-opacity duration-500 ${reached ? "" : "opacity-0"}`}>{s.summary}</span>
            </div>
            <Unfold on={i === active}>
              <div className="pb-5 pt-1"><StageDetail step={i} on={i === active} /></div>
            </Unfold>
          </div>
        )
      })}
    </div>
  )
}

function StageOnView({ step }: { step: number }) {
  const { ref, seen } = useSeen(0.5)
  return <div ref={ref}><StageDetail step={step} on={seen} /></div>
}

function StageBills({ on }: { on: boolean }) {
  return <BillRows count={useSteps(on ? "once" : "idle", BILL_TIMES)} />
}

function StageDetail({ step, on }: { step: number; on: boolean }) {
  switch (step) {
    case 0:
      return (
        <div className="space-y-2.5 text-[14px] leading-relaxed">
          <p><span className="font-semibold">Maria</span> I was rear-ended on I-35 on Tuesday.</p>
          <p><span className="font-semibold">Lawrora</span> I&rsquo;m sorry that happened. Were you hurt?</p>
          <p><span className="font-semibold">Maria</span> Yeah, my neck. I went to urgent care the next morning.</p>
        </div>
      )
    case 1:
      return (
        <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
          {[["Date of loss", "Mar 3, 2026"], ["Injury", "Neck strain"], ["First treated", "Urgent care"], ["Attorney", "Priya Sharma"]].map(([label, value]) => (
            <div key={label}>
              <dt className="text-[12px] text-[#1a1a1a]/65">{label}</dt>
              <dd className="mt-0.5 text-[15px] font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      )
    case 2:
      return <StageBills on={on} />
    case 3:
      return (
        <ul className="text-[14px]">
          {[["Sample opinion A", "Rear-end crash, neck strain"], ["Sample opinion B", "Treated within a day"], ["Sample opinion C", "Highway crash, Texas"]].map(([name, why]) => (
            <li key={name} className="flex justify-between gap-4 border-b border-black/10 py-2.5 last:border-b-0">
              <span className="shrink-0 font-semibold">{name}</span>
              <span className="text-right text-[#1a1a1a]/70">{why}</span>
            </li>
          ))}
        </ul>
      )
    default:
      return <LetterText on={on} />
  }
}

/* ═══════════════════════════════════════════════════════════
   6. Business outcomes
   ═══════════════════════════════════════════════════════════ */

function OutcomesSection() {
  return (
    <section className="bg-[#1a1a1a] text-white px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="font-semibold text-[clamp(1.85rem,4vw,3.2rem)] leading-[1.08] tracking-[-0.035em] max-w-3xl">
            Every call you miss is a case another firm could sign.
          </h2>
        </Reveal>
        <Reveal delay={60}>
          <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-white/70">
            Put in your own numbers and see what unanswered calls cost your firm in a year.
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-12">
          <MissedCallCalculator />
        </Reveal>

        <div className="mt-24">
          <div className="hidden pb-4 text-[14px] font-semibold md:grid md:grid-cols-[1fr_1.2fr_1.2fr] md:gap-8">
            <span />
            <span className="text-white/65">Today</span>
            <span>With Lawrora</span>
          </div>
          {COMPARISON.map((row) => (
            <Reveal key={row.moment}>
              <div className="grid grid-cols-1 gap-4 border-t border-white/15 py-7 md:grid-cols-[1fr_1.2fr_1.2fr] md:gap-8">
                <h3 className="text-[17px] font-semibold leading-snug tracking-tight">{row.moment}</h3>
                <p className="text-[15px] leading-relaxed text-white/65">
                  <span className="block text-[13px] font-semibold md:hidden">Today</span>
                  {row.today}
                </p>
                <p className="text-[15px] leading-relaxed text-white">
                  <span className="block text-[13px] font-semibold md:hidden">With Lawrora</span>
                  {row.after}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12">
          <Link
            href="/demo"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-[#1a1a1a] hover:bg-white/90 transition-colors"
          >
            Request a personalized demo
            <ArrowRight size={15} strokeWidth={2.2} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}


function MissedCallCalculator() {
  const [calls, setCalls] = useState(20)
  const [rate, setRate] = useState(10)
  const [fee, setFee] = useState(8000)
  const cases = (calls * 12 * rate) / 100
  const casesLabel = cases.toLocaleString("en-US", { maximumFractionDigits: 1 })

  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-2xl bg-[#fafaf8] text-[#1a1a1a] md:grid-cols-2">
      <div className="space-y-8 p-7 md:p-10">
        <Slider label="Calls you miss each month" value={calls} display={String(calls)} min={1} max={100} step={1} onChange={setCalls} />
        <Slider label="Missed callers who would have signed" value={rate} display={`${rate}%`} min={1} max={50} step={1} onChange={setRate} />
        <Slider label="Your average fee per case" value={fee} display={usd(fee)} min={500} max={50000} step={500} onChange={setFee} />
      </div>
      <div className="flex flex-col justify-between gap-10 bg-[#ff8a75] p-7 md:p-10">
        <p className="text-[16px] font-semibold">Fees you could be losing each year</p>
        <div>
          <output className="block font-semibold text-[clamp(2.7rem,6vw,4.6rem)] leading-none tracking-[-0.035em] tabular-nums">{usd(cases * fee)}</output>
          <p className="mt-4 text-[15px] leading-relaxed">
            That is {casesLabel} {cases === 1 ? "case" : "cases"} a year.
          </p>
        </div>
        <p className="text-[13px] leading-relaxed">
          The starting numbers are only an example. This is an estimate from what you enter, not a promise of results.
        </p>
      </div>
    </div>
  )
}

function Slider({ label, value, display, min, max, step, onChange }: {
  label: string; value: number; display: string; min: number; max: number; step: number; onChange: (n: number) => void
}) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-4">
        <span className="text-[15px]">{label}</span>
        <span className="text-[20px] font-semibold tabular-nums">{display}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 h-6 w-full cursor-pointer accent-[#1a1a1a]"
      />
    </label>
  )
}

/* ═══════════════════════════════════════════════════════════
   7. Trust and credibility
   ═══════════════════════════════════════════════════════════ */

function TrustSection() {
  return (
    <section className="px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="font-semibold text-[clamp(1.85rem,4vw,3.2rem)] leading-[1.08] tracking-[-0.035em]">
            The AI suggests.<br />Your attorneys decide.
          </h2>
        </Reveal>
        <Reveal delay={60}>
          <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-[#1a1a1a]/70">
            Try it. Sign off on Maria&rsquo;s case as her attorney, and watch the log record each decision.
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-12">
          <SignOffDemo />
        </Reveal>

        <div className="mt-28 grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] md:gap-16">
          <Reveal>
            <h3 className="font-semibold text-[clamp(1.5rem,2.5vw,2rem)] leading-[1.12] tracking-[-0.035em]">Who can open Maria&rsquo;s case?</h3>
            <p className="mt-4 text-[15px] leading-relaxed text-[#1a1a1a]/70">
              People see only what their job needs. Case documents stay private, and each download link expires after 60 seconds.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <ul>
              {ACCESS.map((a) => (
                <li key={a.who} className="grid grid-cols-[20px_minmax(0,1fr)] items-baseline gap-x-4 border-b border-black/10 py-4 first:pt-0 sm:grid-cols-[20px_minmax(0,1fr)_minmax(0,1.1fr)]">
                  <span
                    aria-hidden="true"
                    className={`h-3.5 w-3.5 translate-y-0.5 rounded-full border-2 ${
                      a.level === "full" ? "border-[#1a1a1a] bg-[#1a1a1a]"
                        : a.level === "part" ? "border-[#1a1a1a] bg-[linear-gradient(90deg,#1a1a1a_50%,transparent_50%)]"
                          : "border-[#1a1a1a]/35"
                    }`}
                  />
                  <span className="text-[15px] font-semibold">{a.who}</span>
                  <span className={`col-start-2 text-[15px] sm:col-start-3 ${a.level === "none" ? "text-[#b8321f]" : "text-[#1a1a1a]/75"}`}>{a.sees}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-28 grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] md:gap-16">
          <Reveal>
            <h3 className="font-semibold text-[clamp(1.5rem,2.5vw,2rem)] leading-[1.12] tracking-[-0.035em]">Questions attorneys ask us</h3>
          </Reveal>
          <Reveal delay={80}>
            {QUESTIONS.map((item, i) => (
              <details key={item.q} name="trust-faq" open={i === 0} className="group border-b border-black/10">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[16px] font-semibold [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <ChevronRight size={17} strokeWidth={2} className="shrink-0 transition-transform duration-300 group-open:rotate-90" />
                </summary>
                <p className="max-w-lg pb-6 text-[15px] leading-relaxed text-[#1a1a1a]/75">{item.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function SignOffDemo() {
  const [approved, setApproved] = useState<number[]>([])
  const left = REVIEW_ITEMS.length - approved.length

  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-black/10 bg-white lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <div className="p-6 md:p-9">
        <p className="text-[15px] font-semibold">
          {left === 0 ? "All signed off" : `${left} ${left === 1 ? "item needs" : "items need"} an attorney`}
        </p>
        <ul className="mt-3">
          {REVIEW_ITEMS.map((item, i) => {
            const done = approved.includes(i)
            return (
              <li key={item.title} className="flex flex-col gap-4 border-t border-black/10 py-5 first:border-t-0 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[14px] text-[#1a1a1a]/70">
                    {item.title}
                    <span className={`rounded px-1.5 py-0.5 text-[12px] font-semibold ${done ? "bg-[#d5eadb] text-[#17472a]" : "bg-[#f6e3b4] text-[#5a4208]"}`}>
                      {done ? item.done : item.tag}
                    </span>
                  </p>
                  <p className="mt-1.5 text-[17px] font-semibold leading-snug">{item.value}</p>
                </div>
                <button
                  type="button"
                  disabled={done}
                  onClick={() => setApproved((a) => [...a, i])}
                  className="shrink-0 self-start rounded-full bg-[#1a1a1a] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#3a3a3a] disabled:bg-transparent disabled:text-[#17472a] sm:self-auto"
                >
                  {done ? "Signed off" : item.action}
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="flex min-h-72 flex-col bg-[#1a1a1a] p-6 text-white md:p-9">
        <p className="text-[15px] font-semibold">Activity log</p>
        <ol aria-live="polite" className="mt-5 flex-1 space-y-4 text-[14px] leading-relaxed">
          {approved.length === 0 && <li className="text-white/65">No decisions yet. Nothing on the left counts until an attorney signs off.</li>}
          {approved.map((i) => (
            <li key={i} className="animate-[enter_0.4s_ease_both]">
              <span className="font-semibold">Priya Sharma</span> {REVIEW_ITEMS[i].log}
            </li>
          ))}
        </ol>
        <div className="mt-6 flex items-end justify-between gap-4 text-[13px] text-white/65">
          <span>Every change is recorded with a name and time.</span>
          {approved.length > 0 && (
            <button type="button" onClick={() => setApproved([])} className="shrink-0 font-semibold text-white underline underline-offset-4">
              Start over
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
