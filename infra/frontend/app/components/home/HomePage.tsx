"use client"

import { useEffect, useLayoutEffect, useRef, useState, type ComponentType, type ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  Brain,
  CalendarDays,
  Check,
  ChevronRight,
  FilePen,
  FolderOpen,
  Pause,
  Phone,
  Play,
  Receipt,
  Scale,
  Search,
} from "lucide-react"
import "./home.css"

/* ═══════════════════════════════════════════════════════════
   Utility: reveal on scroll
   ═══════════════════════════════════════════════════════════ */

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect() } }, { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}
    >
      {children}
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   Data
   ═══════════════════════════════════════════════════════════ */

const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`

const BILLS = [
  { name: "Urgent care", amount: 420 },
  { name: "Neck MRI", amount: 2800 },
  { name: "Physical therapy, 14 visits", amount: 6200 },
]
const BILLS_TOTAL = usd(BILLS.reduce((sum, b) => sum + b.amount, 0))

/* One color per source, so the finished letter shows where each fact came from. */
const TINT = { call: "#f6e3b4", facts: "#f1cfdc", bills: "#cddcf3", research: "#cfe6d3" }

const CASE_STEPS = [
  {
    when: "Saturday, 2:14 AM",
    label: "Client conversation",
    detail: "Maria calls after a crash. Lawrora answers, asks what your intake team would ask, and saves every answer. Nobody at your firm has to wake up.",
    tab: "Call", summary: "Transcript saved", source: "the call", tint: TINT.call,
  },
  {
    when: "Seconds later",
    label: "Case information",
    detail: "Her answers become a file. Lawrora checks the time limit for filing, matches her to Priya, and texts Priya right away. Priya accepts the case.",
    tab: "Case facts", summary: "Matched to Priya Sharma", source: "the case facts", tint: TINT.facts,
  },
  {
    when: "Over the next few weeks",
    label: "Document review",
    detail: "Bills and records go into the same file as Maria gets treatment. Priya confirms each amount, and the total updates itself.",
    tab: "Bills and records", summary: `${BILLS_TOTAL} confirmed`, source: "the bills", tint: TINT.bills,
  },
  {
    when: "Already in the file",
    label: "Legal research",
    detail: "Lawrora looks for court opinions that resemble Maria’s crash and saves them with their citations. Priya reads them and decides which ones help.",
    tab: "Research", summary: "3 opinions to review", source: "the research", tint: TINT.research,
  },
  {
    when: "Time to write the demand",
    label: "Attorney review",
    detail: "The letter starts as a draft built from everything above it. Priya edits, approves and sends it. She never retypes a fact.",
    tab: "Demand letter", summary: "Draft ready for Priya", source: "", tint: "#1a1a1a",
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
      <Nav />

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
   Nav
   ═══════════════════════════════════════════════════════════ */

const NAV_LOOK = {
  clear: "border-transparent text-white",
  dark: "border-white/10 bg-[#0d0e0d]/90 text-white backdrop-blur-xl",
  light: "border-black/5 bg-[#fafaf8]/90 backdrop-blur-xl",
}

function Nav() {
  const [look, setLook] = useState<keyof typeof NAV_LOOK>("clear")
  useEffect(() => {
    const update = () => {
      const light = document.getElementById("solution")
      if (light && light.getBoundingClientRect().top < 64) setLook("light")
      else setLook(window.scrollY > 16 ? "dark" : "clear")
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])
  return (
    <header className={`fixed top-0 z-50 w-full border-b px-6 transition-colors duration-300 ${NAV_LOOK[look]}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2">
          <Scale size={22} strokeWidth={1.8} />
          <span className="font-serif text-xl tracking-tight">Lawrora</span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-[14px] font-medium">
          <Link href="/products" className="opacity-80 hover:opacity-100 transition-opacity">Platform</Link>
          <Link href="/services" className="opacity-80 hover:opacity-100 transition-opacity">Services</Link>
        </div>
        <Link
          href="/demo"
          className={`rounded-full px-5 py-2 text-[13px] font-semibold transition-colors ${look === "light" ? "bg-[#1a1a1a] text-white hover:bg-[#333]" : "bg-white text-[#1a1a1a] hover:bg-white/90"}`}
        >
          Request a demo
        </Link>
      </div>
    </header>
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

function useSeen(threshold: number) {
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
function useSteps(play: Playback, times: number[]) {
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
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play animations" : "Pause animations"}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black/15 transition-colors hover:bg-black/5 motion-reduce:hidden"
          >
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-14 lg:grid-cols-5">
          <Capability paused={paused} scene={IntakeScene} className="lg:col-span-3" tint={TINT.call} title="Taking the call" desc="Lawrora answers calls and texts day and night, and turns what people say into case facts." />
          <Capability paused={paused} scene={BillsScene} className="lg:col-span-2" tint={TINT.bills} title="Adding up the bills" desc="Every bill and record is filed to the case. You confirm the amounts, and the total stays current." />
          <Capability paused={paused} scene={ResearchScene} className="lg:col-span-2" tint={TINT.research} title="Finding similar cases" desc="Ask a question about the case and get an answer with its sources, ready for you to check." />
          <Capability paused={paused} scene={RecordScene} className="lg:col-span-3" tint={TINT.facts} title="Retyping client details" desc="Details live in one case record. Every document you create starts from it." />
        </div>
      </div>
    </section>
  )
}

function Capability({ title, desc, tint, className, paused, scene: Scene }: {
  title: string; desc: string; tint: string; className: string; paused: boolean; scene: ComponentType<{ play: Playback }>
}) {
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
    <div className={`flex min-w-0 flex-col ${className}`}>
      <div ref={ref} data-scene className="flex flex-1 flex-col justify-center rounded-2xl p-5 sm:p-8 lg:min-h-[23rem]" style={{ backgroundColor: tint }}>
        <Scene play={paused ? "done" : inView ? "loop" : "idle"} />
      </div>
      <h3 className="mt-6 text-[20px] font-semibold tracking-tight">{title}</h3>
      <p className="mt-2 max-w-md text-[15px] leading-relaxed text-[#1a1a1a]/70">{desc}</p>
    </div>
  )
}

function Mark({ on, delay = 0, color, from, children }: { on: boolean; delay?: number; color: string; from?: string; children: ReactNode }) {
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

const BILL_TIMES = [600, 1700, 2800]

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

function BillRows({ count }: { count: number }) {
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
      return (
        <div>
          <p className="font-serif text-[19px] leading-[1.6]">
            On <Mark on={on} delay={300} color={TINT.facts}>March 3, 2026</Mark>, Maria Alvarez was{" "}
            <Mark on={on} delay={700} color={TINT.call}>rear-ended on I-35</Mark>. Her treatment to date totals{" "}
            <Mark on={on} delay={1100} color={TINT.bills}>{BILLS_TOTAL}</Mark>. Texas courts have{" "}
            <Mark on={on} delay={1500} color={TINT.research}>allowed recovery on similar facts</Mark>.
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[12px] text-[#1a1a1a]/75">
            {CASE_STEPS.slice(0, 4).map((s) => (
              <li key={s.tab} className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-sm" style={{ backgroundColor: s.tint }} />From {s.source}
              </li>
            ))}
          </ul>
        </div>
      )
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

/* ═══════════════════════════════════════════════════════════
   8. Final conversion
   ═══════════════════════════════════════════════════════════ */

function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-[#e9e3d6] md:flex md:min-h-[88svh] md:items-center">
      <div className="relative aspect-[4/3] md:absolute md:inset-0 md:aspect-auto">
        <Image src="/home/day.webp" alt="The same office in daylight. An attorney reads a case folder beside the quiet phone." fill sizes="100vw" className="object-cover object-[82%_60%] md:object-[60%_50%]" />
        <div aria-hidden="true" className="absolute inset-0 hidden md:block md:bg-[linear-gradient(90deg,rgba(240,235,224,0.94)_0%,rgba(240,235,224,0.82)_38%,rgba(240,235,224,0)_62%)]" />
      </div>
      <div className="relative mx-auto w-full max-w-7xl px-6 py-16 md:py-32">
        <Reveal className="max-w-lg">
          <h2 className="font-semibold text-[clamp(1.9rem,4.2vw,3.4rem)] leading-[1.07] tracking-[-0.035em]">
            See your firm&rsquo;s workflow in one place.
          </h2>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-[#1a1a1a]/80">
            Bring your practice areas. We&rsquo;ll show you intake, matching, case management and demand drafting working together.
          </p>
          <Link
            href="/demo"
            className="group mt-9 inline-flex items-center gap-2 rounded-full bg-[#1a1a1a] px-8 py-4 text-[16px] font-semibold text-white transition-colors hover:bg-[#333]"
          >
            Request a demo
            <ArrowRight size={16} strokeWidth={2.2} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   Footer
   ═══════════════════════════════════════════════════════════ */

function SiteFooter() {
  return (
    <footer className="bg-[#fafaf8] border-t border-black/[0.06] px-6 py-12">
      <div className="mx-auto max-w-5xl flex flex-col md:flex-row items-start justify-between gap-8">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <Scale size={18} strokeWidth={1.8} />
            <span className="font-serif text-[16px] tracking-tight">Lawrora</span>
          </Link>
          <p className="mt-2 text-[12px] text-[#1a1a1a]/60 max-w-xs leading-relaxed">
            Law firm automation. Not a law firm. All outputs require attorney review.
          </p>
        </div>
        <div className="flex gap-12 text-[13px]">
          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-[0.15em] text-[#1a1a1a]/60 font-semibold">Platform</p>
            {["Intake", "Research", "Documents", "Case management"].map((l) => (
              <Link key={l} href="/products" className="block text-[#1a1a1a]/65 hover:text-[#1a1a1a] transition-colors">{l}</Link>
            ))}
            <Link href="/services" className="block text-[#1a1a1a]/65 hover:text-[#1a1a1a] transition-colors">Services</Link>
          </div>
          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-[0.15em] text-[#1a1a1a]/60 font-semibold">Legal</p>
            <Link href="/privacy" className="block text-[#1a1a1a]/65 hover:text-[#1a1a1a] transition-colors">Privacy</Link>
            <Link href="/terms" className="block text-[#1a1a1a]/65 hover:text-[#1a1a1a] transition-colors">Terms</Link>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-5xl mt-10 pt-6 border-t border-black/[0.06] text-[11px] text-[#1a1a1a]/60">
        © {new Date().getFullYear()} Lawrora Technologies, Inc.
      </div>
    </footer>
  )
}
