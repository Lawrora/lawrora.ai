import type { Metadata } from "next"
import SiteNav from "../components/SiteNav"
import PracticeServices from "../components/PracticeServices"
import FinalCTA from "../components/home/FinalCTA"
import SiteFooter from "../components/home/SiteFooter"

export const metadata: Metadata = {
  title: "Services",
  description: "What Lawrora automates for your practice area, and an estimate of what that is worth to your firm.",
  alternates: { canonical: "https://lawrora.ai/services" },
}

export default function Services() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#fafaf8] text-[#1a1a1a]" style={{ colorScheme: "light" }}>
      <SiteNav />
      <PracticeServices />
      <FinalCTA />
      <SiteFooter />
    </main>
  )
}
