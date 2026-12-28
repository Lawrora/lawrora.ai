"use client"

import { useState } from "react"
import { CheckCircle, ArrowRight, CalendarCheck } from "lucide-react"
import DemoCalendar from "./DemoCalendar"

const inputCls =
  "w-full rounded-lg border border-black/20 bg-white px-4 py-3 text-[16px] text-[#1a1a1a] placeholder:text-[#1a1a1a]/45 transition-colors focus:border-[#1a1a1a] focus:outline-none focus:ring-1 focus:ring-[#1a1a1a]"

export default function DemoPageForm() {
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    firm: "", message: "",
  })
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState<string>("")
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [confirmationSent, setConfirmationSent] = useState(true)
  const [errorMessage, setErrorMessage] = useState("")
  const [availabilityKey, setAvailabilityKey] = useState(0)

  function set(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function handleCalendarSelect(date: Date, time: string) {
    setSelectedDate(date)
    setSelectedTime(time)
  }

  const isReady =
    form.firstName && form.lastName && form.email && form.firm && selectedDate && selectedTime

  // Selected slot as an exact instant, read in the visitor's own time zone (the calendar shows local times)
  function slotStart(date: Date, time: string) {
    const [, h, m, ap] = time.match(/^(\d{1,2}):(\d{2}) (AM|PM)$/) ?? []
    const start = new Date(date)
    start.setHours((Number(h) % 12) + (ap === "PM" ? 12 : 0), Number(m), 0, 0)
    return start
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!isReady) return
    setStatus("loading")
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          date: selectedDate!.toLocaleDateString("en-US", {
            weekday: "long", year: "numeric", month: "long", day: "numeric",
          }),
          time: selectedTime,
          start: slotStart(selectedDate!, selectedTime).toISOString(),
          timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok) {
        setConfirmationSent(data.confirmationSent !== false)
        setStatus("success")
        return
      }
      if (data.error === "slot_taken" || data.error === "too_soon") {
        // Clear the slot and re-check the calendar so the visitor can pick another time
        setSelectedTime("")
        setAvailabilityKey((k) => k + 1)
        setErrorMessage(
          data.error === "slot_taken"
            ? "Sorry, that time was just booked. Please pick another slot."
            : "That time is too soon. The earliest booking is 2 hours from now, so please pick a later slot."
        )
      } else {
        setErrorMessage("Something went wrong. Please try again or email us directly.")
      }
      setStatus("error")
    } catch {
      setErrorMessage("Something went wrong. Please try again or email us directly.")
      setStatus("error")
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center min-h-[500px] text-center gap-6 py-16">
        <div className="w-16 h-16 rounded-full bg-[#d5eadb] flex items-center justify-center">
          <CheckCircle size={28} strokeWidth={1.8} className="text-[#17472a]" />
        </div>
        <div>
          <h3 className="text-[26px] font-semibold tracking-[-0.03em] mb-2">You&apos;re booked.</h3>
          <p className="text-[#1a1a1a]/75 text-[16px] max-w-sm mx-auto leading-relaxed">
            {confirmationSent ? (
              <>
                We&apos;ve sent a calendar invite to{" "}
                <span className="font-semibold text-[#1a1a1a]">{form.email}</span>.
              </>
            ) : (
              <>
                We couldn&apos;t email your confirmation to{" "}
                <span className="font-semibold text-[#1a1a1a]">{form.email}</span>, but our team has your booking and will reach out.
              </>
            )}{" "}
            See you on{" "}
            <span className="font-semibold text-[#1a1a1a]">
              {selectedDate?.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
            </span>{" "}at{" "}
            <span className="font-semibold text-[#1a1a1a]">{selectedTime}</span>.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 justify-center text-[14px] text-[#1a1a1a]/65">
          {confirmationSent && <span>Check your inbox for the calendar invite.</span>}
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">

      {/* Section 1: Your information */}
      <div>
        <p className="text-[17px] font-semibold mb-4">
          Your details
        </p>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[14px] font-medium mb-1.5" htmlFor="demo-first">
                First name <span className="text-[#b8321f]">*</span>
              </label>
              <input
                id="demo-first" type="text" autoComplete="given-name" required
                placeholder="Jane"
                value={form.firstName}
                onChange={(e) => set("firstName", e.target.value)}
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-[14px] font-medium mb-1.5" htmlFor="demo-last">
                Last name <span className="text-[#b8321f]">*</span>
              </label>
              <input
                id="demo-last" type="text" autoComplete="family-name" required
                placeholder="Smith"
                value={form.lastName}
                onChange={(e) => set("lastName", e.target.value)}
                className={inputCls}
              />
            </div>
          </div>

          <div>
            <label className="block text-[14px] font-medium mb-1.5" htmlFor="demo-email">
              Work email <span className="text-[#b8321f]">*</span>
            </label>
            <input
              id="demo-email" type="email" autoComplete="email" required
              placeholder="jane@smithlaw.com"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              className={inputCls}
            />
          </div>

          <div>
            <label className="block text-[14px] font-medium mb-1.5" htmlFor="demo-phone">
              Phone <span className="text-[#1a1a1a]/65">(optional)</span>
            </label>
            <input
              id="demo-phone" type="tel" autoComplete="tel"
              placeholder="+1 (555) 000-0000"
              value={form.phone}
              onChange={(e) => set("phone", e.target.value)}
              className={inputCls}
            />
          </div>

          <div>
            <label className="block text-[14px] font-medium mb-1.5" htmlFor="demo-firm">
              Firm name <span className="text-[#b8321f]">*</span>
            </label>
            <input
              id="demo-firm" type="text" autoComplete="organization" required
              placeholder="Smith & Associates LLP"
              value={form.firm}
              onChange={(e) => set("firm", e.target.value)}
              className={inputCls}
            />
          </div>

          <div>
            <label className="block text-[14px] font-medium mb-1.5" htmlFor="demo-msg">
              What&apos;s your biggest intake or admin pain point?{" "}
              <span className="text-[#1a1a1a]/65">(optional)</span>
            </label>
            <textarea
              id="demo-msg" rows={3}
              placeholder="e.g. We miss leads that come in after hours, research takes too long…"
              value={form.message}
              onChange={(e) => set("message", e.target.value)}
              className={`${inputCls} resize-none`}
            />
          </div>
        </div>
      </div>

      {/* Section 2: Calendar */}
      <div>
        <p className="text-[17px] font-semibold mb-4">
          Date and time
        </p>
        <DemoCalendar
          onSelect={handleCalendarSelect}
          selectedDate={selectedDate}
          selectedTime={selectedTime}
          refreshKey={availabilityKey}
        />
      </div>

      {/* Confirmation row */}
      {selectedDate && selectedTime && (
        <div className="flex items-center gap-3 rounded-xl bg-[#d5eadb] px-5 py-4 text-[#17472a] animate-fade-in">
          <CalendarCheck size={16} strokeWidth={2} className="shrink-0" />
          <p className="text-[15px] font-semibold">
            {selectedDate.toLocaleDateString("en-US", {
              weekday: "long", month: "long", day: "numeric", year: "numeric",
            })}{" "}
            at {selectedTime}
          </p>
        </div>
      )}

      {/* Error */}
      {status === "error" && (
        <p role="alert" className="text-[15px] font-medium text-[#b8321f]">
          {errorMessage}
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={!isReady || status === "loading"}
        className={[
          "w-full flex items-center justify-center gap-2.5 rounded-full py-4 text-[16px] font-semibold transition-all duration-200",
          isReady && status !== "loading"
            ? "bg-[#1a1a1a] text-white hover:bg-[#333] cursor-pointer"
            : "bg-black/8 text-[#1a1a1a]/60 cursor-not-allowed",
        ].join(" ")}
      >
        {status === "loading" ? (
          "Confirming…"
        ) : (
          <>
            Confirm my demo
            <ArrowRight size={15} strokeWidth={2.5} />
          </>
        )}
      </button>

      <p className="text-center text-[14px] text-[#1a1a1a]/65">
        No commitment. Just 30 focused minutes with someone who knows law firm intake.
      </p>
    </form>
  )
}
