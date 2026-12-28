import type { SceneName } from "./home/scenes"

export type Product = { name: string; href: string; line: string; title: string; desc: string; scene: SceneName }

// The one list of products: the menu, the products page and the footer all read it.
export const PRODUCTS: Product[] = [
  { name: "Lead AI",     href: "/products/lead-ai",     line: "Answer and qualify every call",      title: "Never miss a client",   desc: "Every call, text and web inquiry answered and qualified, day or night.",    scene: "lead" },
  { name: "Match AI",    href: "/products/match-ai",    line: "Send clients to the right attorney", title: "The right attorney",    desc: "Qualified clients routed by practice area, license and availability.",      scene: "match" },
  { name: "Draft AI",    href: "/products/draft-ai",    line: "Demand letters from case facts",     title: "Drafts in seconds",     desc: "Demand letters and retainers built from case facts, ready for review.",     scene: "draft" },
  { name: "Counsel AI",  href: "/products/counsel-ai",  line: "Research with its sources attached", title: "Answers, not hours",    desc: "Case law and comparable outcomes surfaced, with next steps suggested.",     scene: "counsel" },
  { name: "Schedule AI", href: "/products/schedule-ai", line: "Reminders before every deadline",    title: "Never miss a deadline", desc: "Filing deadlines, reminders and client follow-ups tracked for every case.", scene: "schedule" },
]

export const PRODUCT_GROUPS = [
  { heading: "Capture and qualify", products: PRODUCTS.slice(0, 2) },
  { heading: "Draft and research", products: PRODUCTS.slice(2, 4) },
  { heading: "Manage deadlines", products: PRODUCTS.slice(4) },
]

export const EXPLORE = [
  { name: "All products", href: "/products", line: "See how the pieces fit together" },
  { name: "Services", href: "/services", line: "What Lawrora does for your firm" },
]
