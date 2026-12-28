"use client"

import { useRef, useState } from "react"
import Image from "next/image"
type Lever = { title: string; desc: string }
type Automation = { title: string; desc: string }

type InputField = {
  id: string
  label: string
  value: number
  prefix?: string
  suffix?: string
  max?: number
}

type Values = Record<string, number>

// One line of the estimate, as a monthly dollar value
type Result = { label: string; monthly: number; note: string }

type Practice = {
  name: string
  tagline: string
  image: string
  live: boolean
  levers: [Lever, Lever, Lever]
  automations: Automation[]
  fields: InputField[]
  estimate: (v: Values) => Result[]
}

const pct = (n: number) => n / 100
const perMonth = (weekly: number) => (weekly * 52) / 12
const round1 = (n: number) => n.toFixed(1)

const practices: Practice[] = [
  {
    name: "Personal Injury",
    tagline: "Accidents, injuries, claims",
    image: "/media/free/practices/personal-injury.jpg",
    live: true,
    levers: [
      { title: "Sign the claims you miss today", desc: "Accident victims call the first firm that answers. Every call, text, and form is answered and qualified 24/7, so after-hours claims become signed cases instead of a competitor's." },
      { title: "Bigger settlements, faster", desc: "Demand letters drafted from the intake brief and backed by comparable verdicts mean stronger demands go out in days, not weeks." },
      { title: "More cases per attorney", desc: "Intake triage, records requests, and deadline tracking run on their own, so each attorney carries more matters without more staff." },
    ],
    automations: [
      { title: "After-hours accident intake", desc: "Calls, texts, and web forms answered 24/7, with incident date, injuries, and insurer captured." },
      { title: "Case value scoring", desc: "Liability, injury severity, and policy limits flagged so high-value claims are called first." },
      { title: "Medical records requests", desc: "Requests sent to every treating provider and chased until records arrive." },
      { title: "Demand letter drafting", desc: "Demands generated from intake facts and records, ready for attorney review." },
      { title: "Statute of limitations tracker", desc: "Every claim's filing deadline calendared from the incident date." },
      { title: "Client status updates", desc: "Automatic texts keep clients informed, cutting \"any update?\" calls." },
    ],
    fields: [
      { id: "inquiries", label: "Accident inquiries per month", value: 120 },
      { id: "missed", label: "Unanswered or after hours", value: 30, suffix: "%", max: 100 },
      { id: "sign", label: "Inquiries that sign", value: 15, suffix: "%", max: 100 },
      { id: "fee", label: "Average contingency fee", value: 12000, prefix: "$" },
      { id: "demands", label: "Demand letters per month", value: 10 },
      { id: "demandHours", label: "Hours per demand letter", value: 6 },
      { id: "saved", label: "Drafting time Lawrora saves", value: 60, suffix: "%", max: 100 },
      { id: "rate", label: "Attorney hourly value", value: 300, prefix: "$" },
    ],
    estimate: (v) => {
      const cases = v.inquiries * pct(v.missed) * pct(v.sign)
      const hours = v.demands * v.demandHours * pct(v.saved)
      return [
        { label: "New signed cases", monthly: cases * v.fee, note: `About ${round1(cases)} extra cases a month` },
        { label: "Demand drafting time recovered", monthly: hours * v.rate, note: `${Math.round(hours)} attorney hours a month` },
      ]
    },
  },
  {
    name: "Real Estate",
    tagline: "Closings, title, leasing",
    image: "/media/free/practices/real-estate.jpg",
    live: true,
    levers: [
      { title: "Win the deal on first contact", desc: "Buyers, sellers, and agents get an instant response with transaction details captured, so the work lands with you, not the next firm on the list." },
      { title: "Close more transactions per week", desc: "Purchase agreements, title objections, and closing checklists drafted in seconds let the same team handle more volume." },
      { title: "No missed contingency dates", desc: "Inspection, financing, and closing deadlines are tracked automatically, avoiding costly extensions and write-offs." },
    ],
    automations: [
      { title: "Transaction intake", desc: "Property address, deal type, parties, and closing date captured on first contact." },
      { title: "Agent and lender coordination", desc: "Closing schedules confirmed with agents, lenders, and title companies automatically." },
      { title: "Purchase agreement and lease drafting", desc: "Contracts generated from deal terms with your standard clauses." },
      { title: "Title review checklist", desc: "Title commitments checked against a standard objection list." },
      { title: "Contingency deadline tracker", desc: "Inspection, financing, and appraisal windows calendared from the contract date." },
      { title: "Document collection", desc: "Clients reminded until IDs, payoff letters, and signed forms are in." },
    ],
    fields: [
      { id: "inquiries", label: "Transaction inquiries per month", value: 60 },
      { id: "missed", label: "Inquiries lost to slow response", value: 25, suffix: "%", max: 100 },
      { id: "convert", label: "Inquiries that engage you", value: 35, suffix: "%", max: 100 },
      { id: "fee", label: "Average fee per closing", value: 2500, prefix: "$" },
      { id: "closings", label: "Closings per month", value: 20 },
      { id: "closingHours", label: "Admin hours per closing", value: 5 },
      { id: "saved", label: "Admin time Lawrora saves", value: 60, suffix: "%", max: 100 },
      { id: "rate", label: "Staff hourly cost", value: 150, prefix: "$" },
    ],
    estimate: (v) => {
      const deals = v.inquiries * pct(v.missed) * pct(v.convert)
      const hours = v.closings * v.closingHours * pct(v.saved)
      return [
        { label: "New closings won", monthly: deals * v.fee, note: `About ${round1(deals)} extra closings a month` },
        { label: "Closing admin recovered", monthly: hours * v.rate, note: `${Math.round(hours)} staff hours a month` },
      ]
    },
  },
  {
    name: "Family Law",
    tagline: "Divorce, custody, support",
    image: "/media/free/practices/family-law.jpg",
    live: false,
    levers: [
      { title: "Retain more consultations", desc: "Sensitive divorce and custody inquiries are answered with care at any hour, so more consultations turn into paid retainers." },
      { title: "Less unbilled drafting", desc: "Petitions, disclosures, and parenting plans start from intake facts, cutting the hours that rarely make it onto an invoice." },
      { title: "Fewer costly continuances", desc: "Hearings, disclosure deadlines, and mediation dates are tracked across every case." },
    ],
    automations: [
      { title: "Confidential intake", desc: "Divorce and custody inquiries handled with care, with urgent safety matters flagged immediately." },
      { title: "Conflict check", desc: "The opposing party is checked against your client list before the consultation." },
      { title: "Financial disclosure collection", desc: "Clients guided through income, asset, and debt documents with reminders." },
      { title: "Petition and parenting plan drafting", desc: "First drafts generated from intake and disclosure facts." },
      { title: "Support guideline estimates", desc: "Child and spousal support estimates calculated for consultations." },
      { title: "Hearing and mediation calendar", desc: "Court dates and mediation sessions tracked, with client reminders." },
    ],
    fields: [
      { id: "consults", label: "Consultation requests per month", value: 40 },
      { id: "lost", label: "Requests that never book", value: 30, suffix: "%", max: 100 },
      { id: "retain", label: "Consultations that retain", value: 40, suffix: "%", max: 100 },
      { id: "retainer", label: "Average retainer", value: 5000, prefix: "$" },
      { id: "disclosures", label: "Financial disclosures per month", value: 8 },
      { id: "discHours", label: "Hours per disclosure", value: 6 },
      { id: "saved", label: "Time Lawrora saves", value: 50, suffix: "%", max: 100 },
      { id: "rate", label: "Attorney hourly rate", value: 275, prefix: "$" },
    ],
    estimate: (v) => {
      const clients = v.consults * pct(v.lost) * pct(v.retain)
      const hours = v.disclosures * v.discHours * pct(v.saved)
      return [
        { label: "New retainers", monthly: clients * v.retainer, note: `About ${round1(clients)} extra clients a month` },
        { label: "Disclosure work recovered", monthly: hours * v.rate, note: `${Math.round(hours)} attorney hours a month` },
      ]
    },
  },
  {
    name: "Immigration",
    tagline: "Visas, green cards, asylum",
    image: "/media/free/practices/immigration.jpg",
    live: false,
    levers: [
      { title: "Convert inquiries in every language", desc: "Prospective clients are screened in their own language around the clock, so fewer walk away before you speak to them." },
      { title: "Higher volume per paralegal", desc: "Petition packets, support letters, and RFE responses are drafted from client facts, multiplying the cases each team can file." },
      { title: "Protect your fees", desc: "Priority dates, filing windows, and hearings are tracked, so no case is lost to a missed deadline." },
    ],
    automations: [
      { title: "Multilingual intake", desc: "Inquiries answered in the client's language, with status and entry history captured." },
      { title: "Eligibility screening", desc: "Each inquiry matched to likely visa or relief categories before the consultation." },
      { title: "Document checklist and collection", desc: "Category-specific checklists sent and chased until complete." },
      { title: "Petition packet preparation", desc: "Forms, cover letters, and support letters assembled from client facts." },
      { title: "RFE response drafting", desc: "Draft responses generated from the request and the case file." },
      { title: "Priority date and case status monitoring", desc: "Visa bulletin and case status changes trigger alerts to your team." },
    ],
    fields: [
      { id: "inquiries", label: "Inquiries per month", value: 100 },
      { id: "lost", label: "Lost to language or after hours", value: 35, suffix: "%", max: 100 },
      { id: "retain", label: "Inquiries that retain", value: 20, suffix: "%", max: 100 },
      { id: "fee", label: "Average case fee", value: 4000, prefix: "$" },
      { id: "packets", label: "Petition packets per month", value: 15 },
      { id: "packetHours", label: "Hours per packet", value: 8 },
      { id: "saved", label: "Prep time Lawrora saves", value: 50, suffix: "%", max: 100 },
      { id: "rate", label: "Paralegal hourly cost", value: 120, prefix: "$" },
    ],
    estimate: (v) => {
      const cases = v.inquiries * pct(v.lost) * pct(v.retain)
      const hours = v.packets * v.packetHours * pct(v.saved)
      return [
        { label: "New cases retained", monthly: cases * v.fee, note: `About ${round1(cases)} extra cases a month` },
        { label: "Packet prep recovered", monthly: hours * v.rate, note: `${Math.round(hours)} paralegal hours a month` },
      ]
    },
  },
  {
    name: "Criminal Defense",
    tagline: "Arrests, charges, defense",
    image: "/media/free/practices/criminal-defense.jpg",
    live: false,
    levers: [
      { title: "Be the firm that answers at 2am", desc: "Arrest calls come at all hours. Immediate response with charges and court dates captured means you are retained before morning." },
      { title: "Faster motion work", desc: "Suppression motions and discovery requests drafted from case facts free attorney hours for billable court time." },
      { title: "Never lose a client to a missed date", desc: "Arraignments, hearings, and speedy-trial clocks are tracked automatically." },
    ],
    automations: [
      { title: "24/7 arrest call response", desc: "Family and defendant calls answered at any hour, with charges and custody status captured." },
      { title: "Court date capture", desc: "Arraignment and hearing dates pulled from intake and calendared." },
      { title: "Fee agreement and payment plans", desc: "Engagement letters sent and payment reminders handled automatically." },
      { title: "Discovery and motion drafting", desc: "Discovery requests and suppression motions drafted from case facts." },
      { title: "Speedy-trial clock", desc: "Statutory time limits tracked with alerts before they run." },
      { title: "Family updates", desc: "Approved contacts kept informed without tying up your staff." },
    ],
    fields: [
      { id: "calls", label: "Arrest calls per month", value: 60 },
      { id: "unanswered", label: "Calls missed or after hours", value: 30, suffix: "%", max: 100 },
      { id: "retain", label: "Calls that retain", value: 25, suffix: "%", max: 100 },
      { id: "fee", label: "Average flat fee", value: 5000, prefix: "$" },
      { id: "motions", label: "Motions per month", value: 10 },
      { id: "motionHours", label: "Hours per motion", value: 5 },
      { id: "saved", label: "Drafting time Lawrora saves", value: 50, suffix: "%", max: 100 },
      { id: "rate", label: "Attorney hourly value", value: 250, prefix: "$" },
    ],
    estimate: (v) => {
      const clients = v.calls * pct(v.unanswered) * pct(v.retain)
      const hours = v.motions * v.motionHours * pct(v.saved)
      return [
        { label: "New clients retained", monthly: clients * v.fee, note: `About ${round1(clients)} extra clients a month` },
        { label: "Motion drafting recovered", monthly: hours * v.rate, note: `${Math.round(hours)} attorney hours a month` },
      ]
    },
  },
  {
    name: "Estate Planning",
    tagline: "Wills, trusts, probate",
    image: "/media/free/practices/estate-planning.jpg",
    live: false,
    levers: [
      { title: "Book more planning meetings", desc: "Inquiries are qualified and booked straight onto your calendar, with family and asset details captured before the meeting." },
      { title: "Flat fees, fewer hours", desc: "Wills, trusts, and powers of attorney drafted from questionnaires make every flat-fee plan more profitable." },
      { title: "Steady probate pipeline", desc: "Probate filings and creditor notice periods are tracked so matters close on time and bill sooner." },
    ],
    automations: [
      { title: "Planning questionnaire", desc: "Family, asset, and beneficiary details collected before the first meeting." },
      { title: "Meeting and signing scheduling", desc: "Design and signing meetings booked straight onto your calendar." },
      { title: "Will and trust drafting", desc: "Wills, trusts, and powers of attorney drafted from the questionnaire." },
      { title: "Asset and beneficiary summary", desc: "A one-page summary of the estate prepared for every plan." },
      { title: "Probate deadline tracking", desc: "Filing deadlines and creditor notice periods calendared." },
      { title: "Plan review reminders", desc: "Clients prompted to review their plans, bringing back repeat work." },
    ],
    fields: [
      { id: "inquiries", label: "Planning inquiries per month", value: 40 },
      { id: "unbooked", label: "Inquiries that never book", value: 25, suffix: "%", max: 100 },
      { id: "close", label: "Meetings that buy a plan", value: 50, suffix: "%", max: 100 },
      { id: "planFee", label: "Average plan fee", value: 3000, prefix: "$" },
      { id: "plans", label: "Plans drafted per month", value: 12 },
      { id: "planHours", label: "Drafting hours per plan", value: 4 },
      { id: "saved", label: "Drafting time Lawrora saves", value: 60, suffix: "%", max: 100 },
      { id: "rate", label: "Attorney hourly value", value: 250, prefix: "$" },
    ],
    estimate: (v) => {
      const plans = v.inquiries * pct(v.unbooked) * pct(v.close)
      const hours = v.plans * v.planHours * pct(v.saved)
      return [
        { label: "New plans sold", monthly: plans * v.planFee, note: `About ${round1(plans)} extra plans a month` },
        { label: "Drafting time recovered", monthly: hours * v.rate, note: `${Math.round(hours)} attorney hours a month` },
      ]
    },
  },
  {
    name: "Employment Law",
    tagline: "Wages, discrimination, termination",
    image: "/media/free/practices/employment-law.jpg",
    live: false,
    levers: [
      { title: "Spot the strong claims first", desc: "Every wage, discrimination, and termination inquiry is screened and scored, so attorneys spend time on the cases worth taking." },
      { title: "Faster demands and charges", desc: "Demand letters and agency charges drafted from intake facts move claims toward resolution sooner." },
      { title: "No claims lost to filing windows", desc: "EEOC and right-to-sue deadlines are tracked from day one." },
    ],
    automations: [
      { title: "Claim screening", desc: "Wage, discrimination, and termination inquiries scored for viability before an attorney reads them." },
      { title: "Agency deadline tracker", desc: "EEOC and state agency filing windows calculated from the adverse action date." },
      { title: "Wage loss calculation", desc: "Back pay and overtime estimates calculated from pay records." },
      { title: "Demand letter and charge drafting", desc: "Demand letters and agency charges drafted from intake facts." },
      { title: "Evidence collection", desc: "Clients prompted for pay stubs, emails, and performance reviews." },
      { title: "Right-to-sue alerts", desc: "Notice dates tracked so suits are filed in time." },
    ],
    fields: [
      { id: "inquiries", label: "Claim inquiries per month", value: 80 },
      { id: "viable", label: "Inquiries that are viable", value: 20, suffix: "%", max: 100 },
      { id: "missed", label: "Viable claims lost today", value: 25, suffix: "%", max: 100 },
      { id: "fee", label: "Average fee per matter", value: 15000, prefix: "$" },
      { id: "screenHours", label: "Hours screening per week", value: 10 },
      { id: "saved", label: "Screening time Lawrora saves", value: 70, suffix: "%", max: 100 },
      { id: "rate", label: "Attorney hourly value", value: 300, prefix: "$" },
    ],
    estimate: (v) => {
      const cases = v.inquiries * pct(v.viable) * pct(v.missed)
      const hours = perMonth(v.screenHours) * pct(v.saved)
      return [
        { label: "Viable claims recovered", monthly: cases * v.fee, note: `About ${round1(cases)} extra matters a month` },
        { label: "Screening time recovered", monthly: hours * v.rate, note: `${Math.round(hours)} attorney hours a month` },
      ]
    },
  },
  {
    name: "Corporate / Business",
    tagline: "Formation, contracts, compliance",
    image: "/media/free/practices/corporate.jpg",
    live: false,
    levers: [
      { title: "Respond before the deal moves on", desc: "Founders and executives get an immediate, informed response with deal size and timeline captured." },
      { title: "More profitable fixed-fee work", desc: "NDAs, operating agreements, and contracts drafted from deal terms cut the hours behind every fixed-fee engagement." },
      { title: "Recurring compliance revenue", desc: "Annual filings and contract renewals are tracked, turning one-off clients into recurring work." },
    ],
    automations: [
      { title: "Entity formation intake", desc: "Founders, ownership, and entity type captured and formation documents prepared." },
      { title: "Contract and NDA drafting", desc: "Agreements drafted from term sheets using your clause library." },
      { title: "Board resolution drafting", desc: "Resolutions and consents generated from meeting notes." },
      { title: "Annual filing tracker", desc: "State annual reports and franchise taxes calendared for every client entity." },
      { title: "Contract renewal alerts", desc: "Renewal and termination notice dates flagged before they pass." },
      { title: "Client onboarding", desc: "Engagement letters, KYC, and conflict checks handled automatically." },
    ],
    fields: [
      { id: "contracts", label: "Contracts drafted per month", value: 25 },
      { id: "contractHours", label: "Hours per contract", value: 4 },
      { id: "saved", label: "Drafting time Lawrora saves", value: 50, suffix: "%", max: 100 },
      { id: "rate", label: "Attorney hourly value", value: 350, prefix: "$" },
      { id: "clients", label: "Clients with annual filings", value: 40 },
      { id: "complianceFee", label: "Annual compliance fee per client", value: 1200, prefix: "$" },
      { id: "missedRenewals", label: "Filings or renewals missed today", value: 15, suffix: "%", max: 100 },
    ],
    estimate: (v) => {
      const hours = v.contracts * v.contractHours * pct(v.saved)
      const recovered = v.clients * pct(v.missedRenewals)
      return [
        { label: "Drafting time recovered", monthly: hours * v.rate, note: `${Math.round(hours)} attorney hours a month` },
        { label: "Compliance revenue kept", monthly: (recovered * v.complianceFee) / 12, note: `About ${round1(recovered)} clients a year no longer missed` },
      ]
    },
  },
]

const usd = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })

const HEADING = "text-[clamp(1.7rem,3.5vw,2.8rem)] font-semibold leading-[1.1] tracking-[-0.035em]"

function NumberField({ field, value, onChange }: { field: InputField; value: number; onChange: (v: number) => void }) {
  return (
    <label className="flex flex-col justify-between gap-2">
      <span className="text-[14px] leading-snug text-[#1a1a1a]/75">{field.label}</span>
      <span className="flex items-center rounded-lg border border-black/20 bg-white transition-colors focus-within:border-[#1a1a1a] focus-within:ring-1 focus-within:ring-[#1a1a1a]">
        {field.prefix && <span className="pl-3.5 text-[#1a1a1a]/65">{field.prefix}</span>}
        <input
          type="number"
          min={0}
          max={field.max}
          value={value}
          onChange={(e) => onChange(Math.max(0, Math.min(field.max ?? Infinity, e.target.valueAsNumber || 0)))}
          className="w-full min-w-0 bg-transparent px-3.5 py-2.5 text-[17px] font-semibold tabular-nums focus:outline-none"
        />
        {field.suffix && <span className="pr-3.5 text-[#1a1a1a]/65">{field.suffix}</span>}
      </span>
    </label>
  )
}

function PracticeDetail({ practice }: { practice: Practice }) {
  const [values, setValues] = useState<Values>(() =>
    Object.fromEntries(practice.fields.map((f) => [f.id, f.value]))
  )
  const results = practice.estimate(values)
  const annual = results.reduce((sum, r) => sum + r.monthly, 0) * 12

  return (
    <div className="animate-fade-in">
      {/* What it is worth */}
      <section className="bg-[#f3f3f0] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <h2 className={`${HEADING} max-w-3xl`}>What Lawrora is worth to your {practice.name} firm</h2>
          <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-[#1a1a1a]/75">
            {practice.live
              ? `Lawrora is live for ${practice.name} firms today.`
              : `${practice.name} support is on our roadmap. Request a demo to join early access.`}
          </p>
          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
            {practice.levers.map((l) => (
              <div key={l.title} className="border-t-2 border-[#1a1a1a] pt-5">
                <h3 className="text-[20px] font-semibold leading-snug tracking-tight">{l.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#1a1a1a]/75">{l.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Automations */}
      <section className="px-6 py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className={HEADING}>Automations built for {practice.name}</h2>
            <p className="mt-5 max-w-sm text-[16px] leading-relaxed text-[#1a1a1a]/75">
              The work Lawrora takes off your team&rsquo;s plate, from first contact to close.
            </p>
          </div>
          <ul>
            {practice.automations.map((a) => (
              <li key={a.title} className="grid grid-cols-1 gap-x-8 gap-y-1.5 border-t border-black/15 py-6 last:border-b sm:grid-cols-2">
                <h3 className="text-[17px] font-semibold leading-snug">{a.title}</h3>
                <p className="text-[15px] leading-relaxed text-[#1a1a1a]/75">{a.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Estimator */}
      <section className="bg-[#1a1a1a] px-6 py-24 text-white md:py-32">
        <div className="mx-auto max-w-6xl">
          <h2 className={HEADING}>Estimate your return</h2>
          <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-white/75">
            The starting numbers are only an example. Replace them with your firm&rsquo;s.
          </p>
          <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-2xl text-[#1a1a1a] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
            <div className="grid grid-cols-1 content-start gap-x-6 gap-y-5 bg-[#fafaf8] p-6 sm:grid-cols-2 md:p-10">
              {practice.fields.map((f) => (
                <NumberField key={f.id} field={f} value={values[f.id]} onChange={(v) => setValues((prev) => ({ ...prev, [f.id]: v }))} />
              ))}
            </div>
            <div className="flex flex-col justify-between gap-10 bg-[#ff8a75] p-6 md:p-10">
              <div>
                <p className="text-[16px] font-semibold">Potential added value per year</p>
                <p aria-live="polite" className="mt-3 text-[clamp(2.6rem,5vw,4.2rem)] font-semibold leading-none tracking-[-0.04em] tabular-nums">{usd(annual)}</p>
                <dl className="mt-8">
                  {results.map((r) => (
                    <div key={r.label} className="flex flex-wrap items-baseline justify-between gap-x-4 border-t border-black/25 py-3.5">
                      <dt className="text-[15px] font-semibold">{r.label}</dt>
                      <dd className="text-[15px] font-semibold tabular-nums">{usd(r.monthly)} a month</dd>
                      <dd className="basis-full text-[14px]">{r.note}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <p className="text-[13px] leading-relaxed">This is an estimate from the numbers you enter, not a promise of results.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default function PracticeServices() {
  const [selected, setSelected] = useState(0)
  const details = useRef<HTMLDivElement>(null)

  function choose(i: number) {
    setSelected(i)
    requestAnimationFrame(() => details.current?.scrollIntoView({ block: "start" }))
  }

  return (
    <>
      <section className="px-6 pb-20 pt-32 md:pb-28 md:pt-40" aria-labelledby="services-hero-heading">
        <div className="mx-auto max-w-6xl">
          <h1 id="services-hero-heading" className="text-[clamp(2.5rem,5.2vw,4.9rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
            What law do you practice?
          </h1>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-[#1a1a1a]/75">Pick yours to see what Lawrora automates.</p>

          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-6 lg:grid-cols-4">
            {practices.map((p, i) => {
              const active = selected === i
              return (
                <button key={p.name} type="button" aria-pressed={active} onClick={() => choose(i)} className="group flex cursor-pointer flex-col items-start text-left">
                  <span className={`relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-black/10 outline-2 outline-offset-4 transition-[outline-color] duration-200 ${active ? "outline-[#1a1a1a]" : "outline-transparent"}`}>
                    <Image
                      src={p.image}
                      alt=""
                      fill
                      preload={i < 4}
                      sizes="(min-width: 1024px) 270px, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
                    />
                  </span>
                  <span className="mt-4 block text-[17px] font-semibold leading-snug tracking-tight">{p.name}</span>
                  <span className="mt-0.5 block text-[14px] leading-snug text-[#1a1a1a]/70">{p.tagline}</span>
                  <span className={`mt-2.5 inline-block rounded px-1.5 py-0.5 text-[12px] font-semibold ${p.live ? "bg-[#d5eadb] text-[#17472a]" : "bg-[#f6e3b4] text-[#5a4208]"}`}>
                    {p.live ? "Live" : "Early access"}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* key resets the estimator to this practice's numbers */}
      <div ref={details} className="scroll-mt-[68px]">
        <PracticeDetail key={practices[selected].name} practice={practices[selected]} />
      </div>
    </>
  )
}
