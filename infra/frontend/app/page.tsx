import type { Metadata } from "next"
import HomePage from "./components/home/HomePage"

export const metadata: Metadata = {
  title: "Lawrora",
  description:
    "Law firm automation for personal injury firms. Lawrora answers the call, opens the case and carries it through to the final invoice, all in one case record.",
  alternates: { canonical: "https://lawrora.ai" },
}

export default function Page() {
  return <HomePage />
}
