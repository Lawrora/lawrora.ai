import SiteNav from "../../components/SiteNav"
import FinalCTA from "../../components/home/FinalCTA"
import SiteFooter from "../../components/home/SiteFooter"
import ProductHero from "../../components/ProductHero"
import ProductStory from "../../components/ProductStory"
import { SCHEDULE_AI } from "../../components/productStories"

const features = [
  { title: "Filing deadline tracking", desc: "Automatically identifies and tracks every deadline associated with a matter, from statutes of limitations to court-ordered dates." },
  { title: "Calendar sync", desc: "Syncs with Google Calendar, Outlook, and major practice management systems so attorney schedules stay in one place." },
  { title: "Conflict detection", desc: "Surfaces scheduling conflicts across the team before they become problems, including double-booked hearings and overlapping deadlines." },
  { title: "Automated time logging", desc: "Tracks time spent on each matter automatically based on activity, reducing the burden of manual time entry." },
  { title: "Client appointment coordination", desc: "Manages client-facing scheduling, sends reminders, and handles rescheduling without staff involvement." },
  { title: "Deadline alerts", desc: "Proactive alerts fire days or weeks before critical deadlines so nothing is missed and nothing is rushed." },
]

export default function ScheduleAI() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#fafaf8] text-[#1a1a1a]" style={{ colorScheme: "light" }}>
      <SiteNav />

      <ProductHero
        name="Schedule AI"
        tagline="Every deadline tracked. Every calendar managed."
        desc="Schedule AI monitors filing deadlines, manages attorney calendars, logs time entries, and alerts the team before anything slips, all without manual input."
        scene="schedule"
      />

      <ProductStory story={SCHEDULE_AI} features={features} />

      <FinalCTA title={SCHEDULE_AI.ctaTitle} />
      <SiteFooter />
    </main>
  )
}
