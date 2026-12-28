"use client"

import { useEffect, useState } from "react"
import { ChevronLeft, ChevronRight, Clock } from "lucide-react"
import { MIN_LEAD_MINUTES, overlapsBusy, type BusyInterval } from "@/app/lib/demo"

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
]

type Slot = { label: string; start: Date }

// Hourly slots. Weekdays: 9 AM to 7 PM (last start 6 PM), weekends: 9 AM to 5 PM (last start 4 PM)
function generateSlots(date: Date): Slot[] {
  const earliest = Date.now() + MIN_LEAD_MINUTES * 60 * 1000
  const day = date.getDay()
  const isWeekend = day === 0 || day === 6
  const endHour = isWeekend ? 17 : 19

  const slots: Slot[] = []
  for (let h = 9; h < endHour; h++) {
    const start = new Date(date)
    start.setHours(h, 0, 0, 0)
    if (start.getTime() < earliest) continue
    const h12 = h === 12 ? 12 : h % 12
    const ap = h >= 12 ? "PM" : "AM"
    slots.push({ label: `${h12}:00 ${ap}`, start })
  }
  return slots
}

function isDateSelectable(date: Date, today: Date): boolean {
  if (date < today) return false
  if (date.toDateString() === today.toDateString()) {
    // Check if any slots remain today
    return generateSlots(date).length > 0
  }
  return true
}

type Props = {
  onSelect: (date: Date, time: string) => void
  selectedDate: Date | null
  selectedTime: string | null
  // Bump to re-check availability, e.g. after a booking was refused because the slot was taken
  refreshKey?: number
}

export default function DemoCalendar({ onSelect, selectedDate, selectedTime, refreshKey = 0 }: Props) {
  // Busy times on the Lawrora calendar for the selected day; `key` says which day/refresh they belong to
  const [availability, setAvailability] = useState<{ key: string; busy: BusyInterval[] } | null>(null)
  const dayKey = selectedDate ? `${selectedDate.toDateString()}#${refreshKey}` : null

  useEffect(() => {
    if (!selectedDate || !dayKey) return
    let cancelled = false
    const from = new Date(selectedDate)
    from.setHours(0, 0, 0, 0)
    const to = new Date(from)
    to.setDate(to.getDate() + 1)
    fetch(`/api/availability?start=${from.toISOString()}&end=${to.toISOString()}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { busy: [] }))
      .catch(() => ({ busy: [] }))
      .then((data: { busy?: BusyInterval[] }) => {
        if (!cancelled) setAvailability({ key: dayKey, busy: data.busy ?? [] })
      })
    return () => { cancelled = true }
  }, [selectedDate, dayKey])

  const loadingSlots = Boolean(dayKey) && availability?.key !== dayKey
  const isTaken = (start: Date) =>
    availability?.key === dayKey && overlapsBusy(start, availability.busy)

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const [view, setView] = useState(() => ({
    year: today.getFullYear(),
    month: today.getMonth(),
  }))

  const { year, month } = view
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const isCurrentView =
    year === today.getFullYear() && month === today.getMonth()

  function prevMonth() {
    setView(({ year, month }) =>
      month === 0 ? { year: year - 1, month: 11 } : { year, month: month - 1 }
    )
  }
  function nextMonth() {
    setView(({ year, month }) =>
      month === 11 ? { year: year + 1, month: 0 } : { year, month: month + 1 }
    )
  }

  function handleDay(day: number) {
    const date = new Date(year, month, day)
    if (!isDateSelectable(date, today)) return
    // Reset time when date changes
    onSelect(date, "")
  }

  function handleTime(time: string) {
    if (!selectedDate) return
    onSelect(selectedDate, time)
  }

  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]
  while (cells.length % 7 !== 0) cells.push(null)

  const slots = selectedDate ? generateSlots(selectedDate) : []
  const allTaken = !loadingSlots && slots.length > 0 && slots.every((sl) => isTaken(sl.start))

  return (
    <div className="space-y-5">
      {/* Calendar grid */}
      <div className="rounded-xl border border-black/10 bg-[#fafaf8] p-4 sm:p-5">
        <div className="flex items-center justify-between mb-5">
          <button
            type="button"
            onClick={prevMonth}
            disabled={isCurrentView}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#1a1a1a]/8 transition-colors disabled:opacity-25 disabled:cursor-not-allowed"
            aria-label="Previous month"
          >
            <ChevronLeft size={15} strokeWidth={2} />
          </button>
          <span className="text-[16px] font-semibold">
            {MONTHS[month]} {year}
          </span>
          <button
            type="button"
            onClick={nextMonth}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#1a1a1a]/8 transition-colors"
            aria-label="Next month"
          >
            <ChevronRight size={15} strokeWidth={2} />
          </button>
        </div>

        {/* Day headers */}
        <div className="grid grid-cols-7 mb-1.5">
          {DAYS.map((d) => (
            <div
              key={d}
              className="text-center text-[12px] text-[#1a1a1a]/65 py-1"
            >
              {d}
            </div>
          ))}
        </div>

        {/* Day cells */}
        <div className="grid grid-cols-7 gap-y-0.5">
          {cells.map((day, idx) => {
            if (day === null) return <div key={idx} />
            const date = new Date(year, month, day)
            const past = !isDateSelectable(date, today)
            const isToday = date.toDateString() === today.toDateString()
            const isSel = selectedDate?.toDateString() === date.toDateString()
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleDay(day)}
                disabled={past}
                className={[
                  "w-10 h-10 mx-auto rounded-full text-[14px] font-medium transition-all duration-150 flex items-center justify-center",
                  past ? "text-[#1a1a1a]/35 cursor-not-allowed" : "cursor-pointer",
                  isSel ? "bg-[#1a1a1a] text-white" : "",
                  !isSel && isToday ? "ring-1 ring-[#1a1a1a]/25 font-bold text-[#1a1a1a]" : "",
                  !isSel && !past ? "hover:bg-[#1a1a1a]/10 text-[#1a1a1a]/80" : "",
                ].filter(Boolean).join(" ")}
              >
                {day}
              </button>
            )
          })}
        </div>
      </div>

      {/* Time slots */}
      {selectedDate && slots.length > 0 && (
        <div className="animate-fade-in">
          <div className="flex items-center gap-2 mb-3">
            <Clock size={13} strokeWidth={2} className="text-[#1a1a1a]/65" />
            <span className="text-[14px] font-medium text-[#1a1a1a]/75">
              {selectedDate.toLocaleDateString("en-US", {
                weekday: "long", month: "long", day: "numeric",
              })}
              {" · "}
              {[0, 6].includes(selectedDate.getDay())
                ? "Weekend, 9 AM to 5 PM"
                : "Weekday, 9 AM to 7 PM"}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4" aria-busy={loadingSlots}>
            {slots.map(({ label, start }) => {
              const taken = isTaken(start)
              const disabled = loadingSlots || taken
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => handleTime(label)}
                  disabled={disabled}
                  title={taken ? "Already booked" : undefined}
                  aria-label={taken ? `${label}, already booked` : label}
                  className={[
                    "py-2.5 rounded-lg text-[14px] font-medium border transition-all duration-150",
                    taken
                      ? "bg-black/5 border-transparent text-[#1a1a1a]/45 line-through cursor-not-allowed"
                      : selectedTime === label
                        ? "bg-[#1a1a1a] text-white border-[#1a1a1a]"
                        : "bg-white border-black/20 text-[#1a1a1a] hover:border-[#1a1a1a]",
                    loadingSlots ? "opacity-50 cursor-wait" : "",
                  ].join(" ")}
                >
                  {label}
                </button>
              )
            })}
          </div>
          {loadingSlots && (
            <p className="text-[14px] text-[#1a1a1a]/65 mt-2">Checking availability…</p>
          )}
          {allTaken && (
            <p className="text-[14px] text-[#1a1a1a]/75 mt-3">This day is fully booked. Please pick another date.</p>
          )}
        </div>
      )}

      {selectedDate && slots.length === 0 && (
        <p className="text-[14px] text-[#1a1a1a]/75 text-center py-4">
          No slots left today. The earliest booking is 2 hours from now, so please pick another date.
        </p>
      )}
    </div>
  )
}
